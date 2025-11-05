/* eslint-disable @typescript-eslint/ban-ts-comment */
import React, { useState, useEffect } from 'react'
import { Menu, Space, Layout } from 'antd'
import type { GetProp, MenuProps } from 'antd';
import logo from '@/assets/img/logo.png'
import MenuConfig from '@/config/router.config.jsx'
const { Sider } = Layout;
import * as Icon from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';

type MenuItem = GetProp<MenuProps, 'items'>[number];



// @ts-ignore
const iconElement = (name) => React.createElement(Icon[name])

const items: MenuItem[] = MenuConfig.map((item) => {
    const child = {
        key: item.path,
        icon: iconElement(item.icon),
        label: item.label
    }

    if (item.children) {
        // @ts-ignore
        child.children = item.children.map((item1 => {
            return {
                key: item.path + item1.path,
                label: item1.label,
                // icon: iconElement(item1.icon)
            }
        }))
    }
    return child
})

interface LevelKeysProps {
    key?: string;
    children?: LevelKeysProps[];
}

const getLevelKeys = (items1: LevelKeysProps[]) => {
    const key: Record<string, number> = {};
    const func = (items2: LevelKeysProps[], level = 1) => {
        items2.forEach((item) => {
            if (item.key) {
                key[item.key] = level;
            }
            if (item.children) {
                func(item.children, level + 1);
            }
        });
    };
    func(items1);
    return key;
};

const levelKeys = getLevelKeys(items as LevelKeysProps[]);

interface Props {
    collapsed: boolean;
}

const App: React.FC<Props> = ({ collapsed }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
    const [stateOpenKeys, setStateOpenKeys] = useState<string[]>([]);
    
    // 根据当前路径设置选中的菜单项和展开的菜单项
    useEffect(() => {
        const pathname = location.pathname;
        
        // 查找匹配的菜单项
        let selectedKey = '';
        let openKey = '';
        
        // 遍历菜单配置，查找匹配的路径
        MenuConfig.forEach(item => {
            if (item.children) {
                item.children.forEach(child => {
                    if (pathname === item.path + child.path) {
                        selectedKey = item.path + child.path;
                        openKey = item.path;
                    }
                });
            }
        });
        
        if (selectedKey) {
            setSelectedKeys([selectedKey]);
        }
        
        if (openKey) {
            setStateOpenKeys([openKey]);
        }
    }, [location.pathname]);

    const onOpenChange: MenuProps['onOpenChange'] = (openKeys) => {
        const currentOpenKey = openKeys.find((key) => stateOpenKeys.indexOf(key) === -1);
        // open
        if (currentOpenKey !== undefined) {
            const repeatIndex = openKeys
                .filter((key) => key !== currentOpenKey)
                .findIndex((key) => levelKeys[key] === levelKeys[currentOpenKey]);

            setStateOpenKeys(
                openKeys
                    // remove repeat key
                    .filter((_, index) => index !== repeatIndex)
                    // remove current level all child
                    .filter((key) => levelKeys[key] <= levelKeys[currentOpenKey]),
            );
        } else {
            // close
            setStateOpenKeys(openKeys);
        }
    };
    return (
        <Sider trigger={null} collapsible collapsed={collapsed} width={256}>
            <Space className="demo-logo-vertical" align="center">
                <img src={logo} height={32} width={32} />
                <div style={{ display: collapsed ? "none" : "", marginTop: "-5px" }}>
                    项目成本管理系统
                </div>
            </Space>
            <Menu
                theme="dark"
                mode="inline"
                selectedKeys={selectedKeys}
                openKeys={stateOpenKeys}
                onOpenChange={onOpenChange}
                items={items}
                onClick={({ key }) => { navigate(key) }}
            />
        </Sider>
    )
}

export default App;