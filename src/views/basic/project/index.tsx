import React, { useContext, useEffect, useRef, useState } from 'react';
import type { GetRef, InputRef, TableProps } from 'antd';
import {
  Button,
  Form,
  Input,
  Table,
  Row,
  Col,
  Card,
  Space,
  DatePicker,
  InputNumber,
  Checkbox,
  Select
} from 'antd';

type FormInstance<T = DataType> = GetRef<typeof Form<T>>;
// 定义表格列的类型
type ColumnType<T = DataType> = NonNullable<TableProps<T>['columns']>[number];

const EditableContext = React.createContext<FormInstance<DataType> | null>(null);

interface EditableRowProps {
  index: number;
}

const EditableRow: React.FC<EditableRowProps> = ({ ...props }) => {
  const [form] = Form.useForm();
  return (
    <Form form={form} component={false}>
      <EditableContext.Provider value={form}>
        <tr {...(props as React.HTMLAttributes<HTMLTableRowElement>)} />
      </EditableContext.Provider>
    </Form>
  );
};

interface EditableCellProps {
  title: React.ReactNode;
  editable: boolean;
  dataIndex: keyof DataType;
  record: DataType;
  handleSave: (record: DataType) => void;
}

const EditableCell: React.FC<React.PropsWithChildren<EditableCellProps>> = ({
  title,
  editable,
  children,
  dataIndex,
  record,
  handleSave,
  ...restProps
}) => {
  const [editing, setEditing] = useState(false);
  const inputRef = useRef<InputRef>(null);
  const form = useContext(EditableContext)!;

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
    }
  }, [editing]);

  const toggleEdit = () => {
    setEditing(!editing);
    form.setFieldsValue({ [dataIndex]: record[dataIndex] });
  };

  const save = async () => {
    try {
      const values = await form.validateFields() as Partial<DataType>;
      toggleEdit();
      handleSave({ ...record, ...values });
    } catch (errInfo) {
      console.log('Save failed:', errInfo);
    }
  };

  let childNode = children;

  if (editable) {
    childNode = editing ? (
      <Form.Item
        style={{ margin: 0 }}
        name={dataIndex}
        rules={[
          {
            required: true,
            message: `${title} is required.`,
          },
        ]}
      >
        {dataIndex === 'projectAmount' || dataIndex === 'receivedAmount' || dataIndex === 'unpaidAmount' ? (
          <InputNumber
            onPressEnter={save}
            onBlur={save}
            style={{ width: '100%' }}
            formatter={(value) => `¥ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
            parser={(value) => Number(value?.replace(/¥\s?|(,*)/g, '')) || 0}
          />
        ) : dataIndex === 'signDate' || dataIndex === 'contractRequiredDate' ? (
          <DatePicker
            onBlur={save}
            style={{ width: '100%' }}
            format="YYYY-MM-DD"
          />
        ) : dataIndex === 'isValid' ? (
          <Checkbox
            onBlur={save}
          />
        ) : dataIndex === 'progressStatus' || dataIndex === 'costStatus' || dataIndex === 'projectStatus' ? (
          <Select
            onBlur={save}
            style={{ width: '100%' }}
            options={[
              { value: '进行中', label: '进行中' },
              { value: '已完成', label: '已完成' },
              { value: '暂停', label: '暂停' },
              { value: '延期', label: '延期' }
            ]}
          />
        ) : (
          <Input ref={inputRef} onPressEnter={save} onBlur={save} />
        )}
      </Form.Item>
    ) : (
      <div
        className="editable-cell-value-wrap"
        style={{ paddingRight: 24 }}
        onClick={toggleEdit}
      >
        {children}
      </div>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};

interface DataType {
  key: React.Key;
  customer: string;
  projectNumber: string;
  projectName: string;
  projectManager: string;
  projectAmount: number;
  receivedAmount: number;
  unpaidAmount: number;
  signDate: string;
  teamMembers: string;
  isValid: boolean;
  contractRequiredDate: string;
  progressRequirement: string;
  costRequirement: string;
  progressStatus: string;
  costStatus: string;
  projectStatus: string;
  technicalDocuments: string;
}

type ColumnTypes = Exclude<ColumnType<DataType>, undefined>;

const App: React.FC = () => {
  const [form] = Form.useForm();
  const [dataSource, setDataSource] = useState<DataType[]>([
    {
      key: '1',
      customer: '阿里巴巴集团',
      projectNumber: 'PRJ001',
      projectName: '电商平台升级项目',
      projectManager: '张三',
      projectAmount: 1000000,
      receivedAmount: 600000,
      unpaidAmount: 400000,
      signDate: '2024-01-15',
      teamMembers: '张三,李四,王五',
      isValid: true,
      contractRequiredDate: '2024-06-30',
      progressRequirement: '按时完成各阶段里程碑',
      costRequirement: '控制在预算范围内',
      progressStatus: '进行中',
      costStatus: '正常',
      projectStatus: '进行中',
      technicalDocuments: '技术方案书.pdf, 接口文档.docx'
    },
    {
      key: '2',
      customer: '腾讯科技',
      projectNumber: 'PRJ002',
      projectName: '移动应用开发',
      projectManager: '李四',
      projectAmount: 800000,
      receivedAmount: 800000,
      unpaidAmount: 0,
      signDate: '2023-12-01',
      teamMembers: '李四,赵六,钱七',
      isValid: true,
      contractRequiredDate: '2024-05-31',
      progressRequirement: '每月提交进度报告',
      costRequirement: '严格控制人力成本',
      progressStatus: '已完成',
      costStatus: '正常',
      projectStatus: '已完成',
      technicalDocuments: 'APP设计稿.sketch, 开发文档.md'
    }
  ]);

  const [filteredData, setFilteredData] = useState<DataType[]>(dataSource);
  const [count, setCount] = useState(3);

  useEffect(() => {
    setFilteredData(dataSource);
  }, [dataSource]);

  const handleDelete = (key: React.Key) => {
    const newData = dataSource.filter((item) => item.key !== key);
    setDataSource(newData);
  };

  const handleSearch = () => {
    const values = form.getFieldsValue();
    const filtered = dataSource.filter(item => {
      return (
        (!values.customer || item.customer.includes(values.customer)) &&
        (!values.projectNumber || item.projectNumber.includes(values.projectNumber)) &&
        (!values.projectName || item.projectName.includes(values.projectName)) &&
        (!values.projectManager || item.projectManager.includes(values.projectManager))
      );
    });
    setFilteredData(filtered);
  };

  const handleReset = () => {
    form.resetFields();
    setFilteredData(dataSource);
  };

  const defaultColumns: (ColumnTypes & { editable?: boolean; dataIndex: string })[] = [
    {
      title: '客户',
      dataIndex: 'customer',
      width: 120,
      editable: true,
      fixed: 'left'
    },
    {
      title: '项目号',
      dataIndex: 'projectNumber',
      width: 100,
      editable: true,
      fixed: 'left'
    },
    {
      title: '项目名称',
      dataIndex: 'projectName',
      width: 150,
      editable: true,
      fixed: 'left'
    },
    {
      title: '项目经理',
      dataIndex: 'projectManager',
      width: 100,
      editable: true
    },
    {
      title: '项目金额',
      dataIndex: 'projectAmount',
      width: 120,
      editable: true,
      render: (value: number) => `¥${value?.toLocaleString()}`
    },
    {
      title: '已收金额',
      dataIndex: 'receivedAmount',
      width: 120,
      editable: true,
      render: (value: number) => `¥${value?.toLocaleString()}`
    },
    {
      title: '未收金额',
      dataIndex: 'unpaidAmount',
      width: 120,
      editable: true,
      render: (value: number) => `¥${value?.toLocaleString()}`
    },
    {
      title: '签订日期',
      dataIndex: 'signDate',
      width: 120,
      editable: true
    },
    {
      title: '项目组成员',
      dataIndex: 'teamMembers',
      width: 150,
      editable: true
    },
    {
      title: '有效',
      dataIndex: 'isValid',
      width: 80,
      editable: true,
      render: (value: boolean) => <Checkbox checked={value} disabled />
    },
    {
      title: '合同要求日期',
      dataIndex: 'contractRequiredDate',
      width: 130,
      editable: true
    },
    {
      title: '项目进度要求',
      dataIndex: 'progressRequirement',
      width: 150,
      editable: true
    },
    {
      title: '项目成本要求',
      dataIndex: 'costRequirement',
      width: 150,
      editable: true
    },
    {
      title: '进度状态',
      dataIndex: 'progressStatus',
      width: 100,
      editable: true
    },
    {
      title: '成本状态',
      dataIndex: 'costStatus',
      width: 100,
      editable: true
    },
    {
      title: '项目状态',
      dataIndex: 'projectStatus',
      width: 100,
      editable: true
    },
    {
      title: '技术协议及相关文档',
      dataIndex: 'technicalDocuments',
      width: 200,
      editable: true
    },
    {
      title: '操作',
      dataIndex: 'operation',
      width: 100,
      fixed: 'right',
      render: (_, record: DataType) =>
        dataSource.length >= 1 ? (
          <Button
            type="link"
            danger
            onClick={() => handleDelete(record.key)}
          >
            删除
          </Button>
        ) : null,
    },
  ];

  const handleAdd = () => {
    const newData: DataType = {
      key: count,
      customer: '',
      projectNumber: '',
      projectName: '',
      projectManager: '',
      projectAmount: 0,
      receivedAmount: 0,
      unpaidAmount: 0,
      signDate: '',
      teamMembers: '',
      isValid: true,
      contractRequiredDate: '',
      progressRequirement: '',
      costRequirement: '',
      progressStatus: '进行中',
      costStatus: '正常',
      projectStatus: '进行中',
      technicalDocuments: ''
    };
    setDataSource([...dataSource, newData]);
    setCount(count + 1);
  };

  const handleSave = (row: DataType) => {
    const newData = [...dataSource];
    const index = newData.findIndex((item) => row.key === item.key);
    if (index > -1) {
      const item = newData[index];
      newData.splice(index, 1, {
        ...item,
        ...row,
      });
      setDataSource(newData);
    } else {
      newData.push(row);
      setDataSource(newData);
    }
  };

  const components = {
    body: {
      row: EditableRow,
      cell: EditableCell,
    },
  };

  const columns = defaultColumns.map((col) => {
    if (!col.editable) {
      return col;
    }
    return {
      ...col,
      onCell: (record: DataType) => ({
        record,
        editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave,
      }),
    };
  });

  return (
    <div style={{ padding: '20px' }}>
      {/* 查询表单 */}
      <Card title="查询条件" style={{ marginBottom: '20px' }}>
        <Form form={form} layout="horizontal">
          <Row gutter={16}>
            <Col span={6}>
              <Form.Item name="customer" label="客户">
                <Input placeholder="请输入客户名称" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="projectNumber" label="项目号">
                <Input placeholder="请输入项目号" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="projectName" label="项目名称">
                <Input placeholder="请输入项目名称" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="projectManager" label="项目经理">
                <Input placeholder="请输入项目经理" />
              </Form.Item>
            </Col>
          </Row>
          <Row>
            <Col span={24} style={{ textAlign: 'right' }}>
              <Space>
                <Button type="primary" onClick={handleSearch}>
                  查询
                </Button>
                <Button onClick={handleReset}>
                  重置
                </Button>
              </Space>
            </Col>
          </Row>
        </Form>
      </Card>

      {/* 操作按钮 */}
      <div style={{ marginBottom: '20px' }}>
        <Button onClick={handleAdd} type="primary">
          添加项目
        </Button>
      </div>

      {/* 项目表格 */}
      <Table
        components={components}
        rowClassName={() => 'editable-row'}
        bordered
        dataSource={filteredData}
        columns={columns as ColumnTypes[]}
        scroll={{ x: 2500, y: 600 }}
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条/共 ${total} 条`
        }}
      />
    </div>
  );
};

export default App;