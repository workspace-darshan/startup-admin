import { useState, useEffect } from 'react';
import { Card, Table, Button, Space, Input, Tag, Select, Popconfirm } from 'antd';
import { SearchOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import { contactService } from '../services';
import { notify } from '../utils/toast.utils';

export default function ContactsPage() {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });
    const [searchText, setSearchText] = useState('');
    const [statusFilter, setStatusFilter] = useState('');

    useEffect(() => {
        fetchContacts();
    }, [pagination.current, pagination.pageSize, statusFilter]);

    const fetchContacts = async () => {
        setLoading(true);
        try {
            const response = await contactService.getAll({
                page: pagination.current,
                limit: pagination.pageSize,
                search: searchText,
                status: statusFilter,
            });
            const data = response.result || response;
            setContacts(data.contacts || []);
            setPagination({
                ...pagination,
                total: data.total || 0,
            });
        } catch (error) {
            notify.error('Failed to fetch contacts');
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (contactId, newStatus) => {
        try {
            await contactService.updateStatus(contactId, newStatus);
            notify.success('Status updated successfully');
            fetchContacts();
        } catch (error) {
            notify.error('Failed to update status');
        }
    };

    const handleDelete = async (contactId) => {
        try {
            await contactService.delete(contactId);
            notify.success('Contact deleted successfully');
            fetchContacts();
        } catch (error) {
            notify.error('Failed to delete contact');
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
            title: 'Subject',
            dataIndex: 'subject',
            key: 'subject',
            ellipsis: true,
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status, record) => (
                <Select
                    value={status}
                    onChange={(value) => handleStatusUpdate(record._id, value)}
                    options={[
                        { label: 'New', value: 'new' },
                        { label: 'In Progress', value: 'in_progress' },
                        { label: 'Resolved', value: 'resolved' },
                    ]}
                    style={{ width: 120 }}
                />
            ),
        },
        {
            title: 'Date',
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
                            // View contact details
                        }}
                    >
                        View
                    </Button>
                    <Popconfirm
                        title="Delete Contact"
                        description="Are you sure you want to delete this contact?"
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
                <h1 className="text-3xl font-bold text-gray-900">Contacts Management</h1>
                <p className="text-gray-600 mt-2">Manage all customer inquiries</p>
            </div>

            <Card className="shadow">
                <div className="flex gap-4 mb-4 flex-wrap">
                    <Input
                        placeholder="Search by name or email..."
                        prefix={<SearchOutlined />}
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        onPressEnter={fetchContacts}
                        className="w-64"
                    />
                    <Select
                        placeholder="Filter by status"
                        allowClear
                        value={statusFilter || undefined}
                        onChange={(value) => setStatusFilter(value || '')}
                        style={{ width: 150 }}
                        options={[
                            { label: 'New', value: 'new' },
                            { label: 'In Progress', value: 'in_progress' },
                            { label: 'Resolved', value: 'resolved' },
                        ]}
                    />
                    <Button type="primary" onClick={fetchContacts} loading={loading}>
                        Search
                    </Button>
                </div>

                <Table
                    columns={columns}
                    dataSource={contacts}
                    loading={loading}
                    pagination={pagination}
                    onChange={(pag) => setPagination(pag)}
                    rowKey="_id"
                />
            </Card>
        </div>
    );
}
