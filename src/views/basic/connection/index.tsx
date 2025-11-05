import React, { useEffect, useState } from 'react';
import { Button, Card, Col, Form, Input, Popconfirm, Row, Space, Table } from 'antd';

interface Item {
  key: string;
  code: string;
  name: string;
  fullName: string;
}

interface EditableCellProps extends React.HTMLAttributes<HTMLElement> {
  editing: boolean;
  dataIndex: string;
  title: string;
  children: React.ReactNode;
}

const EditableCell: React.FC<EditableCellProps> = ({
  editing,
  dataIndex,
  title,
  children,
  ...restProps
}) => {
  return (
    <td {...restProps}>
      {editing ? (
        <Form.Item
          name={dataIndex}
          style={{ margin: 0 }}
          rules={[{ required: true, message: `请输入${title}!` }]}
        >
          <Input />
        </Form.Item>
      ) : (
        children
      )}
    </td>
  );
};

// 定义ColumnTypes类型
type ColumnTypes = {
  title: string;
  dataIndex: string;
  width?: string;
  editable?: boolean;
  render?: (text: React.ReactNode, record: Item) => React.ReactNode;
}[];

const EditableRow: React.FC = (props) => {
  const [form] = Form.useForm();
  return (
    <Form form={form} component={false}>
      <tr {...props} />
    </Form>
  );
};

interface DataType {
  key: string;
  code: string;
  name: string;
  fullName: string;
}

const App: React.FC = () => {
  const [form] = Form.useForm();
  const [dataSource, setDataSource] = useState<DataType[]>([
    {
      key: '1',
      code: 'C001',
      name: '阿里巴巴',
      fullName: '阿里巴巴集团控股有限公司',
    },
    {
      key: '2',
      code: 'C002',
      name: '腾讯',
      fullName: '腾讯科技（深圳）有限公司',
    },
    {
      key: '3',
      code: 'C003',
      name: '百度',
      fullName: '百度在线网络技术（北京）有限公司',
    },
  ]);
  const [filteredData, setFilteredData] = useState<DataType[]>([]);
  const [count, setCount] = useState(3);
  const [editingKey, setEditingKey] = useState('');

  useEffect(() => {
    setFilteredData(dataSource);
  }, [dataSource]);

  const isEditing = (record: Item) => record.key === editingKey;

  const edit = (record: Partial<Item> & { key: string }) => {
    form.setFieldsValue({ ...record });
    setEditingKey(record.key);
  };

  const cancel = () => {
    setEditingKey('');
  };

  const save = async (key: string) => {
    try {
      const row = (await form.validateFields()) as Item;

      const newData = [...dataSource];
      const index = newData.findIndex((item) => key === item.key);
      if (index > -1) {
        const item = newData[index];
        newData.splice(index, 1, {
          ...item,
          ...row,
        });
        setDataSource(newData);
        setEditingKey('');
      } else {
        newData.push(row);
        setDataSource(newData);
        setEditingKey('');
      }
    } catch (errInfo) {
      console.log('Validate Failed:', errInfo);
    }
  };

  const handleDelete = (key: string) => {
    const newData = dataSource.filter((item) => item.key !== key);
    setDataSource(newData);
  };

  const handleAdd = () => {
    const newData: DataType = {
      key: count.toString(),
      code: `C${(count + 1).toString().padStart(3, '0')}`,
      name: `客户${count + 1}`,
      fullName: `客户${count + 1}全称`,
    };
    setDataSource([...dataSource, newData]);
    setCount(count + 1);
  };

  const handleSearch = () => {
    const values = form.getFieldsValue();
    const filtered = dataSource.filter((item) => {
      const codeMatch = !values.code || item.code.toLowerCase().includes(values.code.toLowerCase());
      const nameMatch = !values.name || item.name.toLowerCase().includes(values.name.toLowerCase());
      const fullNameMatch = !values.fullName || item.fullName.toLowerCase().includes(values.fullName.toLowerCase());
      return codeMatch && nameMatch && fullNameMatch;
    });
    setFilteredData(filtered);
  };

  const handleReset = () => {
    form.resetFields();
    setFilteredData(dataSource);
  };

  const defaultColumns = [
    {
      title: '客户编码',
      dataIndex: 'code',
      width: '15%',
      editable: true,
    },
    {
      title: '客户名称',
      dataIndex: 'name',
      width: '20%',
      editable: true,
    },
    {
      title: '全称',
      dataIndex: 'fullName',
      width: '40%',
      editable: true,
    },
    {
      title: '操作',
      dataIndex: 'operation',
      render: (_: React.ReactNode, record: Item) => {
        const editable = isEditing(record);
        return editable ? (
          <span>
            <Button
              onClick={() => save(record.key)}
              style={{ marginRight: 8 }}
              type="link"
            >
              保存
            </Button>
            <Popconfirm title="确定取消?" onConfirm={cancel}>
              <Button type="link">取消</Button>
            </Popconfirm>
          </span>
        ) : (
          <Space>
            <Button disabled={editingKey !== ''} onClick={() => edit(record)} type="link">
              编辑
            </Button>
            <Popconfirm title="确定删除?" onConfirm={() => handleDelete(record.key)}>
              <Button type="link" danger>
                删除
              </Button>
            </Popconfirm>
          </Space>
        );
      },
    },
  ];

  const columns = defaultColumns.map((col) => {
    if (!col.editable) {
      return col;
    }
    return {
      ...col,
      onCell: (record: DataType) => ({
        record,
        inputType: 'text',
        dataIndex: col.dataIndex,
        title: col.title,
        editing: isEditing(record),
      }),
    };
  });

  const components = {
    body: {
      row: EditableRow,
      cell: EditableCell,
    },
  };

  return (
    <div>
      <Card title="客户查询" style={{ marginBottom: 16 }}>
        <Form form={form} layout="horizontal">
          <Row gutter={16}>
            <Col span={6}>
              <Form.Item label="客户代码" name="customerCode">
                <Input placeholder="请输入客户代码" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="客户名称" name="customerName">
                <Input placeholder="请输入客户名称" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="客户全称" name="fullName">
                <Input placeholder="请输入客户全称" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item>
                <Space>
                  <Button type="primary" onClick={handleSearch}>
                    查询
                  </Button>
                  <Button onClick={handleReset}>
                    重置
                  </Button>
                </Space>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>
      
      <Button onClick={handleAdd} type="primary" style={{ marginBottom: 16 }}>
        添加客户
      </Button>
      <Table
        components={components}
        bordered
        dataSource={filteredData}
        columns={columns as ColumnTypes}
        rowClassName="editable-row"
        scroll={{ x: 1200, y: 600 }}
        pagination={{
          onChange: cancel,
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