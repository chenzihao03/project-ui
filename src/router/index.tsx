import { createBrowserRouter, RouteObject, Navigate } from 'react-router-dom'
import BasicLayout from '@/layouts/BasicLayout'
import Home from '@/views/sys/homepage'
import Login from '@/views/sys/login'
import User from '@/views/basic/user'
import Connection from '@/views/basic/connection'
import Project from '@/views/basic/project'
import WeekPlan from '@/views/basic/weekplan'
import WeekPlanQuery from '@/views/basic/weekplanquery'
import CustomerOrganization from '@/views/basic/customerorganization'

const routers: RouteObject[] = [
    {
        path: '/',
        Component: BasicLayout,
        children: [
            {
                path: '/',
                element: <Navigate to="home" replace />
            },
            {
                path: 'home',
                Component: Home
            },
            {
                path: '/basic/user',
                Component: User
            },
            {
                path: '/basic/connection',
                Component: Connection
            },
            {
                path: '/basic/project',
                Component: Project
            },
            {
                path: '/weekPlan/weekly',
                Component: WeekPlan
            },
            {
                path: '/weekPlan/weeklyQuery',
                Component: WeekPlanQuery
            },
            {
                path: '/basic/customerorganization',
                Component: CustomerOrganization
            }
        ]
    },
    {
        path: '/login',
        Component: Login
    }
]

// eslint-disable-next-line
export default createBrowserRouter(routers)