import React, { useState, useEffect } from 'react';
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
  Select,
  Tag
} from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import type { TableProps } from 'antd';

const { RangePicker } = DatePicker;

// 上表格数据类型 - 周计划查询
interface WeekPlanQueryDataType {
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

// 下表格数据类型 - 项目成本工时详情
interface ProjectCostDataType {
  key: React.Key;
  project: string;
  name: string;
  projectCostDescription: string;
  costItem: string;
  workHours: number;
  workLocation: string;
  workDate: string;
  audit: string;
  entryDate: string;
}

type WeekPlanQueryColumnTypes = NonNullable<TableProps<WeekPlanQueryDataType>['columns']>[number];
type ProjectCostColumnTypes = NonNullable<TableProps<ProjectCostDataType>['columns']>[number];

const WeekPlanQuery: React.FC = () => {
  const [form] = Form.useForm();
  
  // 上表格数据 - 周计划查询
  const [weekPlanQueryDataSource] = useState<WeekPlanQueryDataType[]>([
    {
      key: '1',
      project: '电商平台升级项目',
      weekPlan: '完成用户模块开发',
      coordinationMatters: '需要UI设计师配合完成界面设计',
      completionDescription: '已完成100%，按时完成所有功能',
      attachments: '设计稿.psd, 需求文档.docx, 测试报告.pdf',
      status: '已完成',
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
      completionDescription: '已完成95%，剩余少量优化工作',
      attachments: 'API文档.pdf, 接口测试报告.xlsx',
      status: '进行中',
      month: 3,
      week: 12,
      plannedCompletionDate: '2024-03-25',
      estimatedHours: 32,
      creator: '李四',
      createDate: '2024-03-18'
    },
    {
      key: '3',
      project: '数据分析系统',
      weekPlan: '完成数据可视化模块',
      coordinationMatters: '需要产品经理确认图表样式',
      completionDescription: '已完成80%，正在进行最后调试',
      attachments: '原型图.sketch, 开发文档.md',
      status: '进行中',
      month: 3,
      week: 11,
      plannedCompletionDate: '2024-03-20',
      estimatedHours: 28,
      creator: '王五',
      createDate: '2024-03-15'
    }
  ]);

  // 下表格数据 - 项目成本工时详情
  const [projectCostDataSource] = useState<ProjectCostDataType[]>([
    {
      key: '1',
      project: '电商平台升级项目',
      name: '张三',
      projectCostDescription: '前端开发工时',
      costItem: '人力成本',
      workHours: 8,
      workLocation: '公司办公室',
      workDate: '2024-03-20',
      audit: '已审核',
      entryDate: '2024-03-21'
    },
    {
      key: '2',
      project: '电商平台升级项目',
      name: '李四',
      projectCostDescription: 'UI设计工时',
      costItem: '设计成本',
      workHours: 6,
      workLocation: '远程办公',
      workDate: '2024-03-20',
      audit: '已审核',
      entryDate: '2024-03-21'
    },
    {
      key: '3',
      project: '移动应用开发',
      name: '王五',
      projectCostDescription: '后端开发工时',
      costItem: '人力成本',
      workHours: 7.5,
      workLocation: '公司办公室',
      workDate: '2024-03-19',
      audit: '待审核',
      entryDate: '2024-03-20'
    },
    {
      key: '4',
      project: '数据分析系统',
      name: '赵六',
      projectCostDescription: '数据分析工时',
      costItem: '人力成本',
      workHours: 8,
      workLocation: '客户现场',
      workDate: '2024-03-18',
      audit: '已审核',
      entryDate: '2024-03-19'
    }
  ]);

  const [filteredWeekPlanData, setFilteredWeekPlanData] = useState<WeekPlanQueryDataType[]>(weekPlanQueryDataSource);
  const [filteredProjectCostData, setFilteredProjectCostData] = useState<ProjectCostDataType[]>(projectCostDataSource);

  useEffect(() => {
    setFilteredWeekPlanData(weekPlanQueryDataSource);
  }, [weekPlanQueryDataSource]);

  useEffect(() => {
    setFilteredProjectCostData(projectCostDataSource);
  }, [projectCostDataSource]);

  const handleSearch = () => {
    const values = form.getFieldsValue();
    
    // 过滤周计划数据
    const filteredWeekPlan = weekPlanQueryDataSource.filter(item => {
      return (
        (!values.project || item.project.includes(values.project)) &&
        (!values.status || item.status === values.status) &&
        (!values.month || item.month === values.month) &&
        (!values.creator || item.creator.includes(values.creator))
      );
    });
    setFilteredWeekPlanData(filteredWeekPlan);

    // 过滤项目成本数据
    const filteredProjectCost = projectCostDataSource.filter(item => {
      return (
        (!values.project || item.project.includes(values.project)) &&
        (!values.name || item.name.includes(values.name)) &&
        (!values.audit || item.audit === values.audit)
      );
    });
    setFilteredProjectCostData(filteredProjectCost);
  };

  const handleReset = () => {
    form.resetFields();
    setFilteredWeekPlanData(weekPlanQueryDataSource);
    setFilteredProjectCostData(projectCostDataSource);
  };

  // 周计划查询表列定义
  const weekPlanQueryColumns: WeekPlanQueryColumnTypes[] = [
    {
      title: '项目',
      dataIndex: 'project',
      width: 150,
      fixed: 'left'
    },
    {
      title: '周计划',
      dataIndex: 'weekPlan',
      width: 200
    },
    {
      title: '待协调事项',
      dataIndex: 'coordinationMatters',
      width: 200
    },
    {
      title: '完成情况说明',
      dataIndex: 'completionDescription',
      width: 250
    },
    {
      title: '附件',
      dataIndex: 'attachments',
      width: 200
    },
    {
      title: '状态',
      dataIndex: 'status',
      width: 100,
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
      width: 80
    },
    {
      title: '周',
      dataIndex: 'week',
      width: 80
    },
    {
      title: '计划完成日期',
      dataIndex: 'plannedCompletionDate',
      width: 120
    },
    {
      title: '预计工时（小时）',
      dataIndex: 'estimatedHours',
      width: 120
    },
    {
      title: '制单人',
      dataIndex: 'creator',
      width: 100
    },
    {
      title: '制单日期',
      dataIndex: 'createDate',
      width: 120
    }
  ];

  // 项目成本工时详情表列定义
  const projectCostColumns: ProjectCostColumnTypes[] = [
    {
      title: '项目',
      dataIndex: 'project',
      width: 150,
      fixed: 'left'
    },
    {
      title: '姓名',
      dataIndex: 'name',
      width: 100
    },
    {
      title: '项目费用说明',
      dataIndex: 'projectCostDescription',
      width: 200
    },
    {
      title: '成本项',
      dataIndex: 'costItem',
      width: 120
    },
    {
      title: '工时',
      dataIndex: 'workHours',
      width: 100,
      render: (hours: number) => `${hours}小时`
    },
    {
      title: '工作地点',
      dataIndex: 'workLocation',
      width: 120
    },
    {
      title: '工作日期',
      dataIndex: 'workDate',
      width: 120
    },
    {
      title: '审核',
      dataIndex: 'audit',
      width: 100,
      render: (audit: string) => {
        let color = 'default';
        if (audit === '已审核') color = 'success';
        else if (audit === '待审核') color = 'warning';
        else if (audit === '审核中') color = 'processing';
        return <Tag color={color}>{audit}</Tag>;
      }
    },
    {
      title: '录入日期',
      dataIndex: 'entryDate',
      width: 120
    }
  ];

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
                <Select placeholder="请选择状态" allowClear>
                  <Select.Option value="计划中">计划中</Select.Option>
                  <Select.Option value="进行中">进行中</Select.Option>
                  <Select.Option value="已完成">已完成</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="month" label="月份">
                <InputNumber placeholder="请输入月份" min={1} max={12} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="creator" label="制单人">
                <Input placeholder="请输入制单人" />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={6}>
              <Form.Item name="name" label="姓名">
                <Input placeholder="请输入姓名" />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="audit" label="审核状态">
                <Select placeholder="请选择审核状态" allowClear>
                  <Select.Option value="待审核">待审核</Select.Option>
                  <Select.Option value="审核中">审核中</Select.Option>
                  <Select.Option value="已审核">已审核</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item name="dateRange" label="日期范围">
                <RangePicker style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item>
                <Space>
                  <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>
                    查询
                  </Button>
                  <Button icon={<ReloadOutlined />} onClick={handleReset}>
                    重置
                  </Button>
                </Space>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>

      {/* 周计划完成情况表 */}
      <Card title="周计划完成情况" style={{ marginBottom: '20px' }}>
        <Table
          bordered
          dataSource={filteredWeekPlanData}
          columns={weekPlanQueryColumns}
          scroll={{ x: 1800, y: 300 }}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条/共 ${total} 条`
          }}
        />
      </Card>

      {/* 项目成本工时详情表 */}
      <Card title="项目成本工时详情">
        <Table
          bordered
          dataSource={filteredProjectCostData}
          columns={projectCostColumns}
          scroll={{ x: 1200, y: 300 }}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => `第 ${range[0]}-${range[1]} 条/共 ${total} 条`
          }}
        />
      </Card>
    </div>
  );
};

export default WeekPlanQuery;