import { Card, Row, Col, Statistic } from 'antd';
import { FiUsers, FiAward, FiMail } from 'react-icons/fi';

export default function DashboardPage() {
    const stats = [
        {
            title: 'Total Users',
            value: '1,234',
            icon: <FiUsers className="text-2xl text-blue-500" />,
        },
        {
            title: 'Total Providers',
            value: '456',
            icon: <FiAward className="text-2xl text-green-500" />,
        },
        {
            title: 'Pending Contacts',
            value: '89',
            icon: <FiMail className="text-2xl text-orange-500" />,
        },
        {
            title: 'Active Sessions',
            value: '42',
            icon: <FiUsers className="text-2xl text-purple-500" />,
        },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600 mt-2">Welcome to your admin dashboard</p>
            </div>

            <Row gutter={[16, 16]}>
                {stats.map((stat, index) => (
                    <Col xs={24} sm={12} lg={6} key={index}>
                        <Card className="shadow">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="text-gray-600 text-sm">{stat.title}</p>
                                    <p className="text-2xl font-bold mt-2">{stat.value}</p>
                                </div>
                                {stat.icon}
                            </div>
                        </Card>
                    </Col>
                ))}
            </Row>

            <Card className="shadow">
                <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
                <div className="text-center py-8 text-gray-600">
                    No recent activity yet
                </div>
            </Card>
        </div>
    );
}
