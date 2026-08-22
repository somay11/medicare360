import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "/api";

const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Add token to requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Handle response errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error?.response?.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.href = "/";
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    register: (data) => api.post("/auth/register", data),
    login: (data) => api.post("/auth/login", data),
    getMe: () => api.get("/auth/me"),
    updateProfile: (data) => api.put("/auth/profile", data),
    changePassword: (data) => api.put("/auth/change-password", data),
};

// Doctors API
export const doctorAPI = {
    getAll: (params) => api.get("/doctors", { params }),
    getById: (id) => api.get(`/doctors/${id}`),
    getSpecializations: () => api.get("/doctors/specializations"),
    getAppointments: (id, params) =>
        api.get(`/doctors/${id}/appointments`, { params }),
    getPatients: (id) => api.get(`/doctors/${id}/patients`),
    getStats: (id) => api.get(`/doctors/${id}/stats`),
    update: (id, data) => api.put(`/doctors/${id}`, data),
};

// Appointments API
export const appointmentAPI = {
    create: (data) => api.post("/appointments", data),
    getAll: (params) => api.get("/appointments", { params }),
    getMy: (params) => api.get("/appointments/my", { params }),
    getById: (id) => api.get(`/appointments/${id}`),
    updateStatus: (id, data) => api.put(`/appointments/${id}/status`, data),
    cancel: (id) => api.put(`/appointments/${id}/cancel`),
    updatePayment: (id, data) => api.put(`/appointments/${id}/payment`, data),
};

// Patients API
export const patientAPI = {
    getAll: (params) => api.get("/patients", { params }),
    getById: (id) => api.get(`/patients/${id}`),
    getAppointments: (id) => api.get(`/patients/${id}/appointments`),
    getRecords: (id) => api.get(`/patients/${id}/records`),
    getLabs: (id) => api.get(`/patients/${id}/labs`),
    getStats: (id) => api.get(`/patients/${id}/stats`),
    update: (id, data) => api.put(`/patients/${id}`, data),
};

// Medical Records API
export const recordAPI = {
    create: (data) => api.post("/records", data),
    getAll: () => api.get("/records"),
    getMy: () => api.get("/records/my"),
    getById: (id) => api.get(`/records/${id}`),
    update: (id, data) => api.put(`/records/${id}`, data),
    delete: (id) => api.delete(`/records/${id}`),
};

// Lab Reports API
export const labAPI = {
    create: (data) => api.post("/labs", data),
    getAll: (params) => api.get("/labs", { params }),
    getMy: () => api.get("/labs/my"),
    getById: (id) => api.get(`/labs/${id}`),
    update: (id, data) => api.put(`/labs/${id}`, data),
    delete: (id) => api.delete(`/labs/${id}`),
};

// Users API (Admin)
export const userAPI = {
    getAll: (params) => api.get("/users", { params }),
    getById: (id) => api.get(`/users/${id}`),
    update: (id, data) => api.put(`/users/${id}`, data),
    delete: (id) => api.delete(`/users/${id}`),
    getDashboardStats: () => api.get("/users/stats/dashboard"),
};

// Pharmacy & Medicines API
export const pharmacyAPI = {
    getMedicines: (params) => api.get("/pharmacy/medicines", { params }),
    getMedicineById: (id) => api.get(`/pharmacy/medicines/${id}`),
    createMedicine: (data) => api.post("/pharmacy/medicines", data),
    createOrder: (data) => api.post("/pharmacy/orders", data),
    createPaymentIntent: (data) => api.post("/pharmacy/payments/create-intent", data),
    getMyOrders: () => api.get("/pharmacy/orders/my"),
};

// Billing & Invoices API
export const invoiceAPI = {
    getInvoices: () => api.get("/invoices"),
    getInvoiceById: (id) => api.get(`/invoices/${id}`),
    createPaymentIntent: (id, data) => api.post(`/invoices/${id}/create-payment-intent`, data),
    payInvoice: (id, data) => api.post(`/invoices/${id}/pay`, data),
    createInvoice: (data) => api.post("/invoices", data),
};

// AI Diagnostic Triage API
export const aiAPI = {
    checkSymptoms: (data) => api.post("/ai/symptom-check", data),
};

// File Upload API
export const uploadAPI = {
    uploadFile: (file) => {
        const formData = new FormData();
        formData.append("file", file);
        return api.post("/upload", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
    },
    uploadMultiple: (files) => {
        const formData = new FormData();
        files.forEach((file) => formData.append("files", file));
        return api.post("/upload/multiple", formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
    },
};

// Notifications API
export const notificationAPI = {
    getMy: (params) => api.get("/notifications", { params }),
    getUnreadCount: () => api.get("/notifications/unread-count"),
    markAsRead: (id) => api.put(`/notifications/${id}/read`),
    markAllAsRead: () => api.put("/notifications/read-all"),
    delete: (id) => api.delete(`/notifications/${id}`),
};

// Payments API
export const paymentAPI = {
    createIntent: (data) => api.post("/payments/create-intent", data),
    confirm: (data) => api.post("/payments/confirm", data),
    getStatus: (paymentIntentId) => api.get(`/payments/status/${paymentIntentId}`),
};

export default api;