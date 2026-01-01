import axios from 'axios';

const API = axios.create({ 
    //baseURL: 'https://5000-firebase-deneme-1767168747798.cluster-6vyo4gb53jczovun3dxslzjahs.cloudworkstations.dev/' 
    baseURL:"https://python-hbys-backend-1.onrender.com"
    ,withCredentials: true
});

// Her istekte güncel token'ı ekle
API.interceptors.request.use((req) => {
    const token = localStorage.getItem('token');
    if (token) {
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

export const signIn = (formData) => API.post('/api/login', formData);
export const signUp = (formData) => API.post('/api/register', formData);
export const fetchPatients = () => API.get('/api/patients');
export const createPatient = (patientData) => API.post('/api/patients', patientData);
export const deletePatient = (id) => API.delete(`/api/patients/${id}`);