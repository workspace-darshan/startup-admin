import http from './http.service';

const contactService = {
    getAll: (params) => 
        http.get('/admin/contacts', { params }),
    
    getById: (id) => 
        http.get(`/admin/contacts/${id}`),
    
    updateStatus: (id, status) => 
        http.put(`/admin/contacts/${id}/status`, { status }),
    
    delete: (id) => 
        http.delete(`/admin/contacts/${id}`),
};

export default contactService;
