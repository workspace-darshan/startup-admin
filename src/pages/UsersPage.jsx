import { useState, useEffect } from 'react';
import { Card, Table, Button, Space, Input, Tag, Modal, Popconfirm } from 'antd';
import { SearchOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import { userService } from '../services';
import { notify } from '../utils/toast.utils';

export default function UsersPage() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });
    const [searchText, setSearchText] = useState('');

    useEffect(() => {
        fetchUsers();
    }, [pagination.current, pagination.pageSize]);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const response = await userService.getAll({
                page: pagination.current,
                limit: pagination.pageSize,
                search: searchText,
            });
            const data = response.result || response;
            setUsers(data.users || []);
            setPagination({
                ...pagination,
                total: data.total || 0,
            });
        } catch (error) {
            notify.error('Failed to fetch users');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (userId) => {
        try {
            await userService.delete(userId);
            notify.success('User deleted successfully');
            fetchUsers();
        } catch (error) {
            notify.error('Failed to delete user');
        }
    };

    const columns = [
        {
            title: 'Name',
            dataIndex: 'firstName',
            key: 'firstName',
            render: (text, record) => `${record.firstName} ${record.lastName}`,
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'Phone',
            dataIndex: 'phone',
            key: 'phone',
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => (
                <Tag color={status === 'active' ? 'green' : 'red'}>
                    {status?.toUpperCase()}
                </Tag>
            ),
        },
        {
            title: 'Joined',
            dataIndex: 'createdAt',
            key: 'createdAt',
            render: (date) => new Date(date).toLocaleDateString(),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    <Button
                        type="primary"
                        size="small"
                        icon={<EyeOutlined />}
                        onClick={() => {
                            // View user details
                        }}
                    >
                        View
                    </Button>
                    <Popconfirm
                        title="Delete User"
                        description="Are you sure you want to delete this user?"
                        onConfirm={() => handleDelete(record._id)}
                    >
                        <Button
                            danger
                            size="small"
                            icon={<DeleteOutlined />}
                        >
                            Delete
                        </Button>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Users Management</h1>
                <p className="text-gray-600 mt-2">Manage all system users</p>
            </div>

            <Card className="shadow">
                <div className="flex gap-4 mb-4">
                    <Input
                        placeholder="Search by name or email..."
                        prefix={<SearchOutlined />}
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        onPressEnter={fetchUsers}
                        className="w-64"
                    />
                    <Button type="primary" onClick={fetchUsers} loading={loading}>
                        Search
                    </Button>
                </div>

                <Table
                    columns={columns}
                    dataSource={users}
                    loading={loading}
                    pagination={pagination}
                    onChange={(pag) => setPagination(pag)}
                    rowKey="_id"
                />
            </Card>
        </div>
    );
}
