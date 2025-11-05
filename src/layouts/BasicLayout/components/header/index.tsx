import React from 'react';
import { Button, Layout, Avatar, theme, Dropdown, MenuProps, Space } from 'antd';
const { Header } = Layout;
import {
    MenuUnfoldOutlined,
    MenuFoldOutlined,
    UserOutlined,
    PoweroffOutlined,
    SettingOutlined
} from '@ant-design/icons';

interface Props {
    collapsed: boolean;
    onMessage: (collapsed: boolean) => void;
}

const App: React.FC<Props> = ({ collapsed, onMessage }) => {
    const {
        token: { colorBgContainer },
    } = theme.useToken();
    const url = 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg';
    const items: MenuProps['items'] = [
        {
            key: '0',
            label: (
                <a target="_blank">
                    个人中心
                </a>
            ),
            icon: <UserOutlined />
        },
        {
            key: '1',
            label: (
                <a target="_blank">
                    个人设置
                </a>
            ),
            icon: <SettingOutlined />
        }, {
            type: 'divider',
        }, {
            key: '2',
            label: (
                <a target="_blank">
                    退出登录
                </a>
            ),
            icon: <PoweroffOutlined />
        }
    ];


    return (
        <Header style={{ padding: '0 20px 0 0', background: colorBgContainer, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Button
                type="text"
                icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                onClick={() => onMessage(collapsed)}
                style={{
                    fontSize: '16px',
                    width: 64,
                    height: 64,
                }}
            />
            <Dropdown menu={{ items }}>
                <Space>
                    <Avatar size={26} src={url} />
                    <span>陈梓豪</span>
                </Space>
            </Dropdown>
        </Header>
    )
}

export default App;