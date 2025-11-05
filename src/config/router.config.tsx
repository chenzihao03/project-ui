export default [
    {
        path: '/basic',
        name: 'basic',
        label: '基础数据',
        icon: 'ProductOutlined',
        children: [
            {
                path: '/user',
                name: 'user',
                label: '用户',
                icon: 'UserOutlined',
                url: '/basic/user'
            },
            {
                path: '/connection',
                name: 'connection',
                label: '客户',
                icon: 'PartitionOutlined',
                url: '/basic/connection'
            },
            {
                path: '/project',
                name: 'project',
                label: '项目维护',
                icon: 'ProjectOutlined',
                url: '/basic/project'
            }
        ]
    },
    {
        path: '/weekPlan',
        name: 'weekPlan',
        label: '周计划',
        icon: 'ScheduleOutlined',
        children: [
            {
                path: '/weekly',
                name: 'weekly',
                label: '周计划维护',
                icon: 'UserOutlined',
                url: '/weekPlan/weekly'
            },
            {
                path: '/weeklyQuery',
                name: 'weeklyQuery',
                label: '周计划完成情况查询',
                icon: 'PartitionOutlined',
                url: '/weekPlan/weeklyQuery'
            },
            {
                path: '/analysis',
                name: 'analysis',
                label: '周计划查询',
                icon: 'SolutionOutlined',
                url: '/weekPlan/analysis'
            }
        ]
    },
    {
        path: '/projectManagement',
        name: 'projectManagement',
        label: '项目管理',
        icon: 'ClusterOutlined',
        children: [
            {
                path: '/profile',
                name: 'profile',
                label: '项目一览表',
                icon: 'UserOutlined',
                url: '/projectManagement/profile'
            },
            {
                path: '/customerorganization',
                name: 'customerorganization',
                label: '客户组织',
                icon: 'PartitionOutlined',
                url: '/basic/customerorganization'
            },
            {
                path: '/projectRequiewments',
                name: 'projectRequiewments',
                label: '项目需求',
                icon: 'SolutionOutlined',
                url: '/projectManagement/projectRequiewments'
            },
            {
                path: '/documentManagement',
                name: 'documentManagement',
                label: '项目交付文档清单',
                icon: 'SolutionOutlined',
                url: '/projectManagement/documentManagement'
            },
            {
                path: '/projectDeliveryList',
                name: 'projectDeliveryList',
                label: '项目软件交付清单',
                icon: 'SolutionOutlined',
                url: '/projectManagement/projectDeliveryList'
            },
            {
                path: '/projectsInput',
                name: 'projectsInput',
                label: '项目投入',
                icon: 'SolutionOutlined',
                url: '/projectManagement/projectsInput'
            },
            {
                path: '/projectRiskRegister',
                name: 'projectRiskRegister',
                label: '项目风险登记',
                icon: 'SolutionOutlined',
                url: '/projectManagement/projectRiskRegister'
            },
            {
                path: '/meetingRecords',
                name: 'meetingRecords',
                label: '会议记录',
                icon: 'SolutionOutlined',
                url: '/projectManagement/meetingRecords'
            },
            {
                path: '/weeklyProject',
                name: 'weeklyProject',
                label: '周报',
                icon: 'SolutionOutlined',
                url: '/projectManagement/weeklyProject'
            },
            {
                path: '/projectTracking',
                name: 'projectTracking',
                label: '项目跟踪查询',
                icon: 'SolutionOutlined',
                url: '/projectManagement/projectTracking'
            }
        ]
    },
    {
        path: '/itemCost',
        name: 'itemCost',
        label: '项目成本',
        icon: 'MoneyCollectOutlined',
        children: [
            {
                path: '/recording',
                name: 'recording',
                label: '项目成本录入',
                icon: 'UserOutlined',
                url: '/itemCost/recording'
            },
            {
                path: '/process',
                name: 'process',
                label: '项目成本审核',
                icon: 'PartitionOutlined',
                url: '/itemCost/process'
            },
            {
                path: '/projectcoststatistics',
                name: 'projectcoststatistics',
                label: '项目成本统计',
                icon: 'SolutionOutlined',
                url: '/itemCost/projectcoststatistics'
            },
            {
                path: '/projectcoststatisticsde',
                name: 'projectcoststatisticsde',
                label: '项目成本统计明细',
                icon: 'SolutionOutlined',
                url: '/itemCost/projectcoststatisticsde'
            },
            {
                path: '/monthprojectcost',
                name: 'monthprojectcost',
                label: '项目月成本统计',
                icon: 'SolutionOutlined',
                url: '/itemCost/monthprojectcost'
            },
            {
                path: '/dayworktime',
                name: 'dayworktime',
                label: '项目月成本统计',
                icon: 'SolutionOutlined',
                url: '/itemCost/dayworktime'
            }
        ]
    },
]