import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Form, Input, Button } from 'antd';
import { LockOutlined, MailOutlined } from '@ant-design/icons';
import { useAuth } from '../context/AuthContext';
import { notify } from '../utils/toast.utils';

export default function LoginPage() {
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();
    const [form] = Form.useForm();

    const handleSubmit = async (values) => {
        setLoading(true);
        try {
            await login(values.email, values.password);
            notify.success('Login successful!');
            navigate('/dashboard');
        } catch (error) {
            notify.error(error?.response?.data?.meta?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
            <Card className="w-full max-w-md shadow-lg">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
                    <p className="text-gray-600 mt-2">Sign in to your account</p>
                </div>

                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleSubmit}
                    disabled={loading}
                >
                    <Form.Item
                        name="email"
                        label="Email Address"
                        rules={[
                            { required: true, message: 'Please enter your email' },
                            { type: 'email', message: 'Please enter a valid email' },
                        ]}
                    >
                        <Input
                            placeholder="admin@example.com"
                            prefix={<MailOutlined />}
                            size="large"
                        />
                    </Form.Item>

                    <Form.Item
                        name="password"
                        label="Password"
                        rules={[{ required: true, message: 'Please enter your password' }]}
                    >
                        <Input.Password
                            placeholder="Enter your password"
                            prefix={<LockOutlined />}
                            size="large"
                        />
                    </Form.Item>

                    <Button
                        type="primary"
                        htmlType="submit"
                        size="large"
                        block
                        loading={loading}
                        className="mt-6"
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </Button>
                </Form>

                <div className="text-center mt-4 text-sm text-gray-600">
                    © 2026 Admin Panel. All rights reserved.
                </div>
            </Card>
        </div>
    );
}
