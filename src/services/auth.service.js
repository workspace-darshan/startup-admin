import http from './http.service';

const authService = {
    login: (email, password) => 
        http.post('/admin/login', { email, password }),
    
    logout: () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
    },

    getProfile: () => 
        http.get('/admin/profile'),
    
    updateProfile: (data) => 
        http.put('/admin/profile', data),
};

export default authService;
