import http from './http.service';

const providerService = {
    getAll: (params) => 
        http.get('/admin/providers', { params }),
    
    getById: (id) => 
        http.get(`/admin/providers/${id}`),
    
    update: (id, data) => 
        http.put(`/admin/providers/${id}`, data),
    
    delete: (id) => 
        http.delete(`/admin/providers/${id}`),
    
    toggleStatus: (id, status) => 
        http.put(`/admin/providers/${id}/status`, { status }),
    
    toggleVerification: (id, isVerified) => 
        http.put(`/admin/providers/${id}/verify`, { isVerified }),
    
    getReviews: (providerId, params) => 
        http.get(`/admin/providers/${providerId}/reviews`, { params }),
};

export default providerService;
