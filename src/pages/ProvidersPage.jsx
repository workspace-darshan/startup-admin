import { useState, useEffect } from 'react';
import { Card, Table, Button, Space, Input, Tag, Switch, Popconfirm } from 'antd';
import { SearchOutlined, DeleteOutlined, EyeOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { providerService } from '../services';
import { notify } from '../utils/toast.utils';

export default function ProvidersPage() {
    const [providers, setProviders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });
    const [searchText, setSearchText] = useState('');

    useEffect(() => {
        fetchProviders();
    }, [pagination.current, pagination.pageSize]);

    const fetchProviders = async () => {
        setLoading(true);
        try {
            const response = await providerService.getAll({
                page: pagination.current,
                limit: pagination.pageSize,
                search: searchText,
            });
            const data = response.result || response;
            setProviders(data.providers || []);
            setPagination({
                ...pagination,
                total: data.total || 0,
            });
        } catch (error) {
            notify.error('Failed to fetch providers');
        } finally {
            setLoading(false);
        }
    };

    const handleVerification = async (providerId, isVerified) => {
        try {
            await providerService.toggleVerification(providerId, !isVerified);
            notify.success('Verification status updated');
            fetchProviders();
        } catch (error) {
            notify.error('Failed to update verification status');
        }
    };

    const handleDelete = async (providerId) => {
        try {
            await providerService.delete(providerId);
            notify.success('Provider deleted successfully');
            fetchProviders();
        } catch (error) {
            notify.error('Failed to delete provider');
        }
    };

    const columns = [
        {
            title: 'Business Name',
            dataIndex: 'businessName',
            key: 'businessName',
        },
        {
            title: 'Owner',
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
            title: 'Verified',
            dataIndex: 'isProviderVerified',
            key: 'isProviderVerified',
            render: (verified, record) => (
                <Switch
                    checked={verified}
                    onChange={() => handleVerification(record._id, verified)}
                />
            ),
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
            title: 'Rating',
            dataIndex: 'averageRating',
            key: 'averageRating',
            render: (rating) => `${rating?.toFixed(1) || 0}⭐`,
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
                            // View provider details
                        }}
                    >
                        View
                    </Button>
                    <Popconfirm
                        title="Delete Provider"
                        description="Are you sure you want to delete this provider?"
                        onConfirm={() => handleDelete(record._id)}
                    >
                        <Button danger size="small" icon={<DeleteOutlined />}>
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
                <h1 className="text-3xl font-bold text-gray-900">Providers Management</h1>
                <p className="text-gray-600 mt-2">Manage all service providers</p>
            </div>

            <Card className="shadow">
                <div className="flex gap-4 mb-4">
                    <Input
                        placeholder="Search by name or email..."
                        prefix={<SearchOutlined />}
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        onPressEnter={fetchProviders}
                        className="w-64"
                    />
                    <Button type="primary" onClick={fetchProviders} loading={loading}>
                        Search
                    </Button>
                </div>

                <Table
                    columns={columns}
                    dataSource={providers}
                    loading={loading}
                    pagination={pagination}
                    onChange={(pag) => setPagination(pag)}
                    rowKey="_id"
                />
            </Card>
        </div>
    );
}
