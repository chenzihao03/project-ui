import React, { useContext, useEffect, useRef, useState } from 'react';
import type { GetRef, InputRef, TableProps } from 'antd';
import { Button, Form, Input, Popconfirm, Table, Row, Col, Card, Space } from 'antd';

type FormInstance<T> = GetRef<typeof Form<T>>;

const EditableContext = React.createContext<FormInstance<unknown> | null>(null);



const EditableRow: React.FC = ({ ...props }) => {
    const [form] = Form.useForm();
    return (
        <Form form={form} component={false}>
            <EditableContext.Provider value={form}>
                <tr {...props} />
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
                rules={[{ required: true, message: `${title} is required.` }]}
            >
                <Input ref={inputRef} onPressEnter={save} onBlur={save} />
            </Form.Item>
        ) : (
            <div
                className="editable-cell-value-wrap"
                style={{ paddingInlineEnd: 24 }}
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
    userId: string;
    name: string;
    department: string;
    position: string;
    phone: string;
    address: string;
    hourlyCost: string;
    idCard: string;
    status: string;
    permission: string;
}

type ColumnTypes = Exclude<TableProps<DataType>['columns'], undefined>;

const App: React.FC = () => {
    const [form] = Form.useForm();
    const [dataSource, setDataSource] = useState<DataType[]>([
        {
            key: '0',
            userId: 'U001',
            name: '张三',
            department: '技术部',
            position: '前端开发',
            phone: '13800138000',
            address: '北京市朝阳区',
            hourlyCost: '100',
            idCard: '110101199001011234',
            status: '在职',
            permission: '普通用户',
        },
        {
            key: '1',
            userId: 'U002',
            name: '李四',
            department: '市场部',
            position: '市场经理',
            phone: '13900139000',
            address: '上海市浦东新区',
            hourlyCost: '150',
            idCard: '310101199101011234',
            status: '在职',
            permission: '管理员',
        },
    ]);
    
    const [filteredData, setFilteredData] = useState<DataType[]>([]);
    const [count, setCount] = useState(2);
    
    useEffect(() => {
        setFilteredData(dataSource);
    }, [dataSource]);

    const handleDelete = (key: React.Key) => {
        const newData = dataSource.filter((item) => item.key !== key);
        setDataSource(newData);
    };

    const defaultColumns: (ColumnTypes[number] & { editable?: boolean; dataIndex: string })[] = [
        {
            title: '用户ID',
            dataIndex: 'userId',
            width: '10%',
            editable: true,
        },
        {
            title: '姓名',
            dataIndex: 'name',
            width: '10%',
            editable: true,
        },
        {
            title: '部门',
            dataIndex: 'department',
            width: '10%',
            editable: true,
        },
        {
            title: '岗位',
            dataIndex: 'position',
            width: '10%',
            editable: true,
        },
        {
            title: '手机号',
            dataIndex: 'phone',
            width: '12%',
            editable: true,
        },
        {
            title: '地址',
            dataIndex: 'address',
            width: '15%',
            editable: true,
        },
        {
            title: '小时成本',
            dataIndex: 'hourlyCost',
            width: '10%',
            editable: true,
        },
        {
            title: '身份证号',
            dataIndex: 'idCard',
            width: '15%',
            editable: true,
        },
        {
            title: '在职状态',
            dataIndex: 'status',
            width: '10%',
            editable: true,
        },
        {
            title: '权限',
            dataIndex: 'permission',
            width: '10%',
            editable: true,
        },
        {
            title: '操作',
            dataIndex: 'operation',
            render: (_, record) =>
                dataSource.length >= 1 ? (
                    <Popconfirm title="确定删除?" onConfirm={() => handleDelete(record.key)}>
                        <a>删除</a>
                    </Popconfirm>
                ) : null,
        },
    ];

    const handleAdd = () => {
        const newData: DataType = {
            key: count,
            userId: `U00${count}`,
            name: `新用户 ${count}`,
            department: '未分配',
            position: '未分配',
            phone: '',
            address: '',
            hourlyCost: '0',
            idCard: '',
            status: '在职',
            permission: '普通用户',
        };
        setDataSource([...dataSource, newData]);
        setCount(count + 1);
    };

    const handleSave = (row: DataType) => {
        const newData = [...dataSource];
        const index = newData.findIndex((item) => row.key === item.key);
        const item = newData[index];
        newData.splice(index, 1, {
            ...item,
            ...row,
        });
        setDataSource(newData);
    };

    const handleSearch = () => {
        const values = form.getFieldsValue();
        const { userId, name, department } = values;
        
        const filtered = dataSource.filter(item => {
            const userIdMatch = !userId || item.userId.toLowerCase().includes(userId.toLowerCase());
            const nameMatch = !name || item.name.toLowerCase().includes(name.toLowerCase());
            const departmentMatch = !department || item.department.toLowerCase().includes(department.toLowerCase());
            
            return userIdMatch && nameMatch && departmentMatch;
        });
        
        setFilteredData(filtered);
    };

    const handleReset = () => {
        form.resetFields();
        setFilteredData(dataSource);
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
        <div>
            <Card title="查询条件" style={{ marginBottom: 16 }}>
                <Form form={form} layout="horizontal">
                    <Row gutter={16}>
                        <Col span={6}>
                            <Form.Item label="用户ID" name="userId">
                                <Input placeholder="请输入用户ID" />
                            </Form.Item>
                        </Col>
                        <Col span={6}>
                            <Form.Item label="姓名" name="name">
                                <Input placeholder="请输入姓名" />
                            </Form.Item>
                        </Col>
                        <Col span={6}>
                            <Form.Item label="部门" name="department">
                                <Input placeholder="请输入部门" />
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
                添加用户
            </Button>
            <Table<DataType>
                components={components}
                rowClassName={() => 'editable-row'}
                bordered
                dataSource={filteredData}
                columns={columns as ColumnTypes}
                scroll={{ x: 1500, y: 600 }}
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