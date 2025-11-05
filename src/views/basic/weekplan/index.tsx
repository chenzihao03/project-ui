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
  InputNumber,
  Select,
  Tag
} from 'antd';
import { EyeOutlined } from '@ant-design/icons';

type FormInstance<T = WeekPlanDataType | TaskDetailDataType> = GetRef<typeof Form<T>>;
type ColumnType<T = WeekPlanDataType | TaskDetailDataType> = NonNullable<TableProps<T>['columns']>[number];

const EditableContext = React.createContext<FormInstance | null>(null);

// 上表格数据类型 - 周计划主表
interface WeekPlanDataType {
  key: React.Key;
  project: string;
  weekPlan: string;
  coordinationMatters: string;
  completionDescription: string;
  attachments: string;
  status: string;
  month: number;
  week: number;
  plannedCompletionDate: string;
  estimatedHours: number;
  creator: string;
  createDate: string;
}

// 下表格数据类型 - 任务详情表
interface TaskDetailDataType {
  key: React.Key;
  personnel: string;
  taskContent: string;
  startTime: string;
  endTime: string;
  relatedProjectRequirement: string;
  estimatedHours: number;
  status: string;
  completionDescription: string;
  creator: string;
  createDate: string;
  view: string;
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
  dataIndex: string;
  record: WeekPlanDataType | TaskDetailDataType;
  handleSave: (record: WeekPlanDataType | TaskDetailDataType) => void;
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
    form.setFieldsValue({ [dataIndex]: record[dataIndex as keyof typeof record] });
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

type WeekPlanColumnTypes = Exclude<ColumnType<WeekPlanDataType>, undefined>;
type TaskDetailColumnTypes = Exclude<ColumnType<TaskDetailDataType>, undefined>;

const WeekPlanMaintenance: React.FC = () => {
  const [form] = Form.useForm();
  
  // 上表格数据 - 周计划主表
  const [weekPlanDataSource, setWeekPlanDataSource] = useState<WeekPlanDataType[]>([
    {
      key: '1',
      project: '电商平台升级项目',
      weekPlan: '完成用户模块开发',
      coordinationMatters: '需要UI设计师配合完成界面设计',
      completionDescription: '已完成80%，预计本周完成',
      attachments: '设计稿.psd, 需求文档.docx',
      status: '进行中',
      month: 3,
      week: 12,
      plannedCompletionDate: '2024-03-22',
      estimatedHours: 40,
      creator: '张三',
      createDate: '2024-03-18'
    },
    {
      key: '2',
      project: '移动应用开发',
      weekPlan: '完成API接口开发',
      coordinationMatters: '需要后端团队提供数据库设计',
      completionDescription: '已完成接口设计，正在编码实现',
      attachments: 'API文档.pdf',
      status: '进行中',
      month: 3,
      week: 12,
      plannedCompletionDate: '2024-03-25',
      estimatedHours: 32,
      creator: '李四',
      createDate: '2024-03-18'
    }
  ]);

  // 下表格数据 - 任务详情表
  const [taskDetailDataSource, setTaskDetailDataSource] = useState<TaskDetailDataType[]>([
    {
      key: '1',
      personnel: '张三',
      taskContent: '用户登录模块开发',
      startTime: '2024-03-18 09:00',
      endTime: '2024-03-20 18:00',
      relatedProjectRequirement: '用户管理系统需求',
      estimatedHours: 20,
      status: '进行中',
      completionDescription: '已完成登录界面，正在开发验证逻辑',
      creator: '张三',
      createDate: '2024-03-18',
      view: '查看详情'
    },
    {
      key: '2',
      personnel: '李四',
      taskContent: 'API接口设计',
      startTime: '2024-03-19 09:00',
      endTime: '2024-03-21 18:00',
      relatedProjectRequirement: '数据接口需求',
      estimatedHours: 16,
      status: '已完成',
      completionDescription: '已完成所有接口设计和文档编写',
      creator: '李四',
      createDate: '2024-03-18',
      view: '查看详情'
    }
  ]);

  const [filteredWeekPlanData, setFilteredWeekPlanData] = useState<WeekPlanDataType[]>(weekPlanDataSource);
  const [filteredTaskDetailData, setFilteredTaskDetailData] = useState<TaskDetailDataType[]>(taskDetailDataSource);
  const [weekPlanCount, setWeekPlanCount] = useState(3);
  const [taskDetailCount, setTaskDetailCount] = useState(3);

  useEffect(() => {
    setFilteredWeekPlanData(weekPlanDataSource);
  }, [weekPlanDataSource]);

  useEffect(() => {
    setFilteredTaskDetailData(taskDetailDataSource);
  }, [taskDetailDataSource]);

  // 周计划主表操作
  const handleWeekPlanDelete = (key: React.Key) => {
    const newData = weekPlanDataSource.filter((item) => item.key !== key);
    setWeekPlanDataSource(newData);
  };

  const handleWeekPlanAdd = () => {
    const newData: WeekPlanDataType = {
      key: weekPlanCount.toString(),
      project: '新项目',
      weekPlan: '新周计划',
      coordinationMatters: '',
      completionDescription: '',
      attachments: '',
      status: '计划中',
      month: new Date().getMonth() + 1,
      week: Math.ceil(new Date().getDate() / 7),
      plannedCompletionDate: new Date().toISOString().split('T')[0],
      estimatedHours: 0,
      creator: '当前用户',
      createDate: new Date().toISOString().split('T')[0]
    };
    setWeekPlanDataSource([...weekPlanDataSource, newData]);
    setWeekPlanCount(weekPlanCount + 1);
  };

  const handleWeekPlanSave = (row: WeekPlanDataType) => {
    const newData = [...weekPlanDataSource];
    const index = newData.findIndex((item) => row.key === item.key);
    if (index > -1) {
      const item = newData[index];
      newData.splice(index, 1, {
        ...item,
        ...row,
      });
      setWeekPlanDataSource(newData);
    } else {
      newData.push(row);
      setWeekPlanDataSource(newData);
    }
  };

  // 任务详情表操作
  const handleTaskDetailDelete = (key: React.Key) => {
    const newData = taskDetailDataSource.filter((item) => item.key !== key);
    setTaskDetailDataSource(newData);
  };

  const handleTaskDetailAdd = () => {
    const newData: TaskDetailDataType = {
      key: taskDetailCount.toString(),
      personnel: '新人员',
      taskContent: '新任务',
      startTime: new Date().toISOString().slice(0, 16),
      endTime: new Date().toISOString().slice(0, 16),
      relatedProjectRequirement: '',
      estimatedHours: 0,
      status: '计划中',
      completionDescription: '',
      creator: '当前用户',
      createDate: new Date().toISOString().split('T')[0],
      view: '查看详情'
    };
    setTaskDetailDataSource([...taskDetailDataSource, newData]);
    setTaskDetailCount(taskDetailCount + 1);
  };

  const handleTaskDetailSave = (row: TaskDetailDataType) => {
    const newData = [...taskDetailDataSource];
    const index = newData.findIndex((item) => row.key === item.key);
    if (index > -1) {
      const item = newData[index];
      newData.splice(index, 1, {
        ...item,
        ...row,
      });
      setTaskDetailDataSource(newData);
    } else {
      newData.push(row);
      setTaskDetailDataSource(newData);
    }
  };

  const handleSearch = () => {
    const values = form.getFieldsValue();
    const filteredWeekPlan = weekPlanDataSource.filter(item => {
      return (
        (!values.project || item.project.includes(values.project)) &&
        (!values.status || item.status === values.status) &&
        (!values.month || item.month === values.month)
      );
    });
    setFilteredWeekPlanData(filteredWeekPlan);

    const filteredTaskDetail = taskDetailDataSource.filter(item => {
      return (
        (!values.personnel || item.personnel.includes(values.personnel)) &&
        (!values.taskStatus || item.status === values.taskStatus)
      );
    });
    setFilteredTaskDetailData(filteredTaskDetail);
  };

  const handleReset = () => {
    form.resetFields();
    setFilteredWeekPlanData(weekPlanDataSource);
    setFilteredTaskDetailData(taskDetailDataSource);
  };

  // 周计划主表列定义
  const weekPlanColumns: (WeekPlanColumnTypes & { editable?: boolean; dataIndex: string })[] = [
    {
      title: '项目',
      dataIndex: 'project',
      width: 150,
      editable: true,
      fixed: 'left'
    },
    {
      title: '周计划',
      dataIndex: 'weekPlan',
      width: 200,
      editable: true
    },
    {
      title: '待协调事项',
      dataIndex: 'coordinationMatters',
      width: 200,
      editable: true
    },
    {
      title: '完成情况说明',
      dataIndex: 'completionDescription',
      width: 200,
      editable: true
    },
    {
      title: '附件',
      dataIndex: 'attachments',
      width: 150,
      editable: true
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      editable: true,
      render: (status: string) => {
        let color = 'default';
        if (status === '进行中') color = 'processing';
        else if (status === '已完成') color = 'success';
        else if (status === '计划中') color = 'default';
        return <Tag color={color}>{status}</Tag>;
      }
    },
    {
      title: '月',
      dataIndex: 'month',
      width: 80,
      editable: true
    },
    {
      title: '周',
      dataIndex: 'week',
      width: 80,
      editable: true
    },
    {
      title: '计划完成日期',
      dataIndex: 'plannedCompletionDate',
      width: 120,
      editable: true
    },
    {
      title: '预计工时（小时）',
      dataIndex: 'estimatedHours',
      width: 120,
      editable: true
    },
    {
      title: '制单人',
      dataIndex: 'creator',
      width: 100,
      editable: true
    },
    {
      title: '制单日期',
      dataIndex: 'createDate',
      width: 120,
      editable: true
    },
    {
      title: '操作',
      dataIndex: 'operation',
      width: 100,
      fixed: 'right',
      render: (_, record) => (
        <Space>
          <Button 
            type="link" 
            danger 
            onClick={() => handleWeekPlanDelete(record.key)}
          >
            删除
          </Button>
        </Space>
      )
    }
  ];

  // 任务详情表列定义
  const taskDetailColumns: (TaskDetailColumnTypes & { editable?: boolean; dataIndex: string })[] = [
    {
      title: '人员',
      dataIndex: 'personnel',
      width: 100,
      editable: true,
      fixed: 'left'
    },
    {
      title: '任务内容',
      dataIndex: 'taskContent',
      width: 200,
      editable: true
    },
    {
      title: '开始时间',
      dataIndex: 'startTime',
      width: 150,
      editable: true
    },
    {
      title: '结束时间',
      dataIndex: 'endTime',
      width: 150,
      editable: true
    },
    {
      title: '关联项目需求',
      dataIndex: 'relatedProjectRequirement',
      width: 200,
      editable: true
    },
    {
      title: '预计工时',
      dataIndex: 'estimatedHours',
      width: 100,
      editable: true
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
      editable: true,
      render: (status: string) => {
        let color = 'default';
        if (status === '进行中') color = 'processing';
        else if (status === '已完成') color = 'success';
        else if (status === '计划中') color = 'default';
        return <Tag color={color}>{status}</Tag>;
      }
    },
    {
      title: '完成情况说明',
      dataIndex: 'completionDescription',
      width: 200,
      editable: true
    },
    {
      title: '制单人',
      dataIndex: 'creator',
      width: 100,
      editable: true
    },
    {
      title: '制单日期',
      dataIndex: 'createDate',
      width: 120,
      editable: true
    },
    {
      title: '查看',
      dataIndex: 'view',
      width: 100,
      render: (_, record) => (
        <Button 
          type="link" 
          icon={<EyeOutlined />}
          onClick={() => console.log('查看详情', record)}
        >
          查看
        </Button>
      )
    },
    {
      title: '操作',
      dataIndex: 'operation',
      width: 100,
      fixed: 'right',
      render: (_, record) => (
        <Space>
          <Button 
            type="link" 
            danger 
            onClick={() => handleTaskDetailDelete(record.key)}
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

  const weekPlanTableColumns = weekPlanColumns.map((col) => {
    if (!col.editable) {
      return col;
    }
    return {
      ...col,
      onCell: (record: WeekPlanDataType) => ({
        record,
        editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave: handleWeekPlanSave,
      }),
    };
  });

  const taskDetailTableColumns = taskDetailColumns.map((col) => {
    if (!col.editable) {
      return col;
    }
    return {
      ...col,
      onCell: (record: TaskDetailDataType) => ({
        record,
        editable: col.editable,
        dataIndex: col.dataIndex,
        title: col.title,
        handleSave: handleTaskDetailSave,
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
              <Form.Item name="project" label="项目">
                <Input placeholder="请输入项目名称" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="status" label="状态">
                <Select placeholder="请选择状态">
                  <Select.Option value="计划中">计划中</Select.Option>
                  <Select.Option value="进行中">进行中</Select.Option>
                  <Select.Option value="已完成">已完成</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="month" label="月份">
                <InputNumber placeholder="请输入月份" min={1} max={12} />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="personnel" label="人员">
                <Input placeholder="请输入人员姓名" />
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

      {/* 周计划主表 */}
      <Card title="周计划维护" style={{ marginBottom: '20px' }}>
        <div style={{ marginBottom: '16px' }}>
          <Button onClick={handleWeekPlanAdd} type="primary">
            添加周计划
          </Button>
        </div>
        <Table
          components={components}
          rowClassName={() => 'editable-row'}
          bordered
          dataSource={filteredWeekPlanData}
          columns={weekPlanTableColumns as WeekPlanColumnTypes[]}
          scroll={{ x: 1800, y: 300 }}
          pagination={{
            pageSize: 5,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条/共 ${total} 条`
          }}
        />
      </Card>

      {/* 任务详情表 */}
      <Card title="任务详情">
        <div style={{ marginBottom: '16px' }}>
          <Button onClick={handleTaskDetailAdd} type="primary">
            添加任务
          </Button>
        </div>
        <Table
          components={components}
          rowClassName={() => 'editable-row'}
          bordered
          dataSource={filteredTaskDetailData}
          columns={taskDetailTableColumns as TaskDetailColumnTypes[]}
          scroll={{ x: 1600, y: 300 }}
          pagination={{
            pageSize: 5,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条/共 ${total} 条`
          }}
        />
      </Card>
    </div>
  );
};

export default WeekPlanMaintenance;