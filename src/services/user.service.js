import http from './http.service';

const userService = {
    getAll: (params) => 
        http.get('/admin/users', { params }),
    
    getById: (id) => 
        http.get(`/admin/users/${id}`),
    
    update: (id, data) => 
        http.put(`/admin/users/${id}`, data),
    
    delete: (id) => 
        http.delete(`/admin/users/${id}`),
    
    toggleStatus: (id, status) => 
        http.put(`/admin/users/${id}/status`, { status }),
};

export default userService;
