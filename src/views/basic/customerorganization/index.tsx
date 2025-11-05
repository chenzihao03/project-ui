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
  Select,
  message
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

type FormInstance<T = CustomerOrgDataType> = GetRef<typeof Form<T>>;
type ColumnType<T = CustomerOrgDataType> = NonNullable<TableProps<T>['columns']>[number];

const EditableContext = React.createContext<FormInstance | null>(null);

// 客户组织数据类型
interface CustomerOrgDataType {
  key: React.Key;
  projectName: string;
  department: string;
  personnelName: string;
  contactInfo: string;
  projectRole: string;
  projectResponsibility: string;
  remark: string;
  createTime: string;
  creator: string;
}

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
  dataIndex: keyof CustomerOrgDataType;
  record: CustomerOrgDataType;
  handleSave: (record: CustomerOrgDataType) => void;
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
      const values = await form.validateFields();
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
        <Input ref={inputRef} onPressEnter={save} onBlur={save} />
      </Form.Item>
    ) : (
      <div className="editable-cell-value-wrap" style={{ paddingRight: 24 }} onClick={toggleEdit}>
        {children}
      </div>
    );
  }

  return <td {...restProps}>{childNode}</td>;
};

type ColumnTypes = Exclude<ColumnType<CustomerOrgDataType>, undefined>;

const CustomerOrganization: React.FC = () => {
  const [form] = Form.useForm();
  const [dataSource, setDataSource] = useState<CustomerOrgDataType[]>([
    {
      key: '1',
      projectName: '电商平台升级项目',
      department: '技术部',
      personnelName: '张三',
      contactInfo: '13800138001',
      projectRole: '项目经理',
      projectResponsibility: '负责项目整体规划和进度管控',
      remark: '具有5年项目管理经验',
      createTime: '2024-03-18 09:00:00',
      creator: '管理员'
    },
    {
      key: '2',
      projectName: '电商平台升级项目',
      department: '技术部',
      personnelName: '李四',
      contactInfo: '13800138002',
      projectRole: '前端开发',
      projectResponsibility: '负责前端页面开发和用户体验优化',
      remark: '精通React和Vue框架',
      createTime: '2024-03-18 09:30:00',
      creator: '张三'
    },
    {
      key: '3',
      projectName: '移动应用开发',
      department: '产品部',
      personnelName: '王五',
      contactInfo: '13800138003',
      projectRole: '产品经理',
      projectResponsibility: '负责产品需求分析和原型设计',
      remark: '有丰富的移动端产品经验',
      createTime: '2024-03-19 10:00:00',
      creator: '管理员'
    },
    {
      key: '4',
      projectName: '数据分析系统',
      department: '技术部',
      personnelName: '赵六',
      contactInfo: '13800138004',
      projectRole: '后端开发',
      projectResponsibility: '负责后端API开发和数据库设计',
      remark: '擅长Java和Python开发',
      createTime: '2024-03-20 14:00:00',
      creator: '王五'
    }
  ]);

  const [filteredData, setFilteredData] = useState<CustomerOrgDataType[]>(dataSource);
  const [count, setCount] = useState(5);

  useEffect(() => {
    setFilteredData(dataSource);
  }, [dataSource]);

  const handleDelete = (key: React.Key) => {
    const newData = dataSource.filter((item) => item.key !== key);
    setDataSource(newData);
    message.success('删除成功');
  };

  const handleAdd = () => {
    const newData: CustomerOrgDataType = {
      key: count.toString(),
      projectName: '新项目',
      department: '新部门',
      personnelName: '新人员',
      contactInfo: '',
      projectRole: '新角色',
      projectResponsibility: '',
      remark: '',
      createTime: new Date().toLocaleString(),
      creator: '当前用户'
    };
    setDataSource([...dataSource, newData]);
    setCount(count + 1);
    message.success('添加成功');
  };

  const handleSave = (row: CustomerOrgDataType) => {
    const newData = [...dataSource];
    const index = newData.findIndex((item) => row.key === item.key);
    if (index > -1) {
      const item = newData[index];
      newData.splice(index, 1, {
        ...item,
        ...row,
      });
      setDataSource(newData);
      message.success('保存成功');
    } else {
      newData.push(row);
      setDataSource(newData);
    }
  };

  const handleSearch = () => {
    const values = form.getFieldsValue();
    const filtered = dataSource.filter(item => {
      return (
        (!values.projectName || item.projectName.includes(values.projectName)) &&
        (!values.department || item.department.includes(values.department)) &&
        (!values.personnelName || item.personnelName.includes(values.personnelName)) &&
        (!values.projectRole || item.projectRole.includes(values.projectRole))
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
      title: '项目名称',
      dataIndex: 'projectName',
      width: 150,
      editable: true,
      fixed: 'left'
    },
    {
      title: '所属部门',
      dataIndex: 'department',
      width: 120,
      editable: true
    },
    {
      title: '人员名称',
      dataIndex: 'personnelName',
      width: 100,
      editable: true
    },
    {
      title: '联系方式',
      dataIndex: 'contactInfo',
      width: 130,
      editable: true
    },
    {
      title: '项目角色',
      dataIndex: 'projectRole',
      width: 120,
      editable: true
    },
    {
      title: '项目职责',
      dataIndex: 'projectResponsibility',
      width: 200,
      editable: true
    },
    {
      title: '备注',
      dataIndex: 'remark',
      width: 150,
      editable: true
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      width: 150,
      editable: false
    },
    {
      title: '创建人',
      dataIndex: 'creator',
      width: 100,
      editable: true
    },
    {
      title: '操作',
      dataIndex: 'operation',
      width: 120,
      fixed: 'right',
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            size="small"
          >
            编辑
          </Button>
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            size="small"
            onClick={() => handleDelete(record.key)}
          >
            删除
          </Button>
        </Space>
      )
    }
  ];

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
      onCell: (record: CustomerOrgDataType) => ({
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
              <Form.Item name="projectName" label="项目名称">
                <Input placeholder="请输入项目名称" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="department" label="所属部门">
                <Select placeholder="请选择部门" allowClear>
                  <Select.Option value="技术部">技术部</Select.Option>
                  <Select.Option value="产品部">产品部</Select.Option>
                  <Select.Option value="运营部">运营部</Select.Option>
                  <Select.Option value="市场部">市场部</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="personnelName" label="人员名称">
                <Input placeholder="请输入人员名称" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="projectRole" label="项目角色">
                <Select placeholder="请选择项目角色" allowClear>
                  <Select.Option value="项目经理">项目经理</Select.Option>
                  <Select.Option value="产品经理">产品经理</Select.Option>
                  <Select.Option value="前端开发">前端开发</Select.Option>
                  <Select.Option value="后端开发">后端开发</Select.Option>
                  <Select.Option value="测试工程师">测试工程师</Select.Option>
                  <Select.Option value="UI设计师">UI设计师</Select.Option>
                </Select>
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
        <Button onClick={handleAdd} type="primary" icon={<PlusOutlined />}>
          添加客户组织
        </Button>
      </div>

      {/* 客户组织表格 */}
      <Table
        components={components}
        rowClassName={() => 'editable-row'}
        bordered
        dataSource={filteredData}
        columns={columns as ColumnTypes[]}
        scroll={{ x: 1400, y: 600 }}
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

export default CustomerOrganization;