import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PrivateLayout from '../layout/PrivateLayout';
import PublicLayout from '../layout/PublicLayout';

// Pages
import LoginPage from '../pages/LoginPage';
import DashboardPage from '../pages/DashboardPage';
import UsersPage from '../pages/UsersPage';
import ProvidersPage from '../pages/ProvidersPage';
import ContactsPage from '../pages/ContactsPage';

const PrivateRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return <div className="flex items-center justify-center h-screen">Loading...</div>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export const routes = [
    {
        path: '/',
        element: <Navigate to="/dashboard" replace />,
    },
    {
        path: '/login',
        element: <PublicLayout />,
        children: [
            {
                path: '',
                element: <LoginPage />,
            },
        ],
    },
    {
        path: '/',
        element: (
            // <PrivateRoute>
            <PrivateLayout />
            // </PrivateRoute>
        ),
        children: [
            {
                path: 'dashboard',
                element: <DashboardPage />,
            },
            {
                path: 'users',
                element: <UsersPage />,
            },
            {
                path: 'providers',
                element: <ProvidersPage />,
            },
            {
                path: 'contacts',
                element: <ContactsPage />,
            },
        ],
    },
];
