import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Layout, Menu, Button, Avatar, Dropdown } from 'antd';
import { MenuFoldOutlined, MenuUnfoldOutlined, LogoutOutlined, UserOutlined } from '@ant-design/icons';
import { useAuth } from '../context/AuthContext';
import { notify } from '../utils/toast.utils';
import {
    FiHome,
    FiUsers,
    FiAward,
    FiMail,
    FiLogOut,
    FiSettings,
} from 'react-icons/fi';

const { Sider, Content, Header } = Layout;

export default function PrivateLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        notify.success('Logged out successfully');
        navigate('/login');
    };

    const menuItems = [
        {
            key: '/dashboard',
            icon: <FiHome className="text-lg" />,
            label: 'Dashboard',
            onClick: () => navigate('/dashboard'),
        },
        {
            key: '/users',
            icon: <FiUsers className="text-lg" />,
            label: 'Users',
            onClick: () => navigate('/users'),
        },
        {
            key: '/providers',
            icon: <FiAward className="text-lg" />,
            label: 'Providers',
            onClick: () => navigate('/providers'),
        },
        {
            key: '/contacts',
            icon: <FiMail className="text-lg" />,
            label: 'Contacts',
            onClick: () => navigate('/contacts'),
        },
    ];

    const userMenuItems = [
        {
            key: 'profile',
            icon: <UserOutlined />,
            label: 'Profile',
            onClick: () => navigate('/profile'),
        },
        {
            key: 'settings',
            icon: <FiSettings />,
            label: 'Settings',
            onClick: () => navigate('/settings'),
        },
        {
            type: 'divider',
        },
        {
            key: 'logout',
            icon: <LogoutOutlined />,
            label: 'Logout',
            onClick: handleLogout,
            danger: true,
        },
    ];

    return (
        <Layout className="min-h-screen">
            <Sider trigger={null} collapsible collapsed={collapsed} theme="light" className="shadow">
                <div className="p-4 text-center border-b">
                    <h1 className={`text-xl font-bold ${collapsed ? 'hidden' : ''}`}>Admin</h1>
                </div>
                <Menu
                    mode="inline"
                    items={menuItems}
                    defaultSelectedKeys={['/dashboard']}
                    className="border-r-0"
                />
            </Sider>

            <Layout>
                <Header className="bg-white border-b px-6 flex justify-between items-center shadow-sm">
                    <Button
                        type="text"
                        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                        onClick={() => setCollapsed(!collapsed)}
                        className="text-lg"
                    />

                    <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
                        <div className="flex items-center gap-3 cursor-pointer">
                            <Avatar icon={<UserOutlined />} />
                            <span className="text-sm font-medium">{user?.firstName || 'Admin'}</span>
                        </div>
                    </Dropdown>
                </Header>

                <Content className="p-6 bg-gray-50">
                    <Outlet />
                </Content>
            </Layout>
        </Layout>
    );
}
