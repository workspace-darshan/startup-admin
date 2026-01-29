import { BrowserRouter as Router, useRoutes } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { routes } from './routes';

function AppRoutes() {
    const element = useRoutes(routes);
    return element;
}

function App() {
    return (
        <ConfigProvider
            theme={{
                token: {
                    colorPrimary: '#1890ff',
                    borderRadius: 8,
                },
            }}
        >
            <Router>
                <AuthProvider>
                    <AppRoutes />
                    <Toaster />
                </AuthProvider>
            </Router>
        </ConfigProvider>
    );
}

export default App;
