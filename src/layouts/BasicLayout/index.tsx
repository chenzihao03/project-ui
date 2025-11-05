import React, { useState } from 'react';
import './index.css';
import { Layout, theme } from 'antd';
import { Outlet } from 'react-router-dom'
import Sider from './components/sider';
import Header from './components/header';

const { Content } = Layout;

const App: React.FC = () => {
    const [collapsed, setCollapsed] = useState(false);
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    const changeCollapsed = (childCollapsed: boolean) => {
        setCollapsed(!childCollapsed);
    };

    return (
        <Layout style={{ padding: 0, margin: 0 }}>
            <Sider collapsed={collapsed} />
            <Layout>
                <Header collapsed={collapsed} onMessage={changeCollapsed} />
                <Content
                    style={{
                        margin: '24px 16px',
                        padding: 24,
                        minHeight: 'calc(100vh - 64px - 48px)',
                        background: colorBgContainer,
                        borderRadius: borderRadiusLG,
                    }}
                >
                    <Outlet />
                </Content>
            </Layout>
        </Layout>
    );
};

export default App;