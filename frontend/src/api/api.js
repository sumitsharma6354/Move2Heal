import axios from 'axios'

const BASE = '/api'

export const api = {
    // Patients
    createPatient: (data) => axios.post(`${BASE}/patients/`, data),
    getPatient: (id) => axios.get(`${BASE}/patients/${id}`),
    getAllPatients: () => axios.get(`${BASE}/patients/`),
    login: (credentials) => axios.post(`${BASE}/patients/login`, credentials),

    // Check-in
    submitCheckin: (data) => axios.post(`${BASE}/checkin/submit`, data),

    // Plans
    getCurrentPlan: (id) => axios.get(`${BASE}/plans/${id}/current`),
    getPlanByWeek: (id, week) => axios.get(`${BASE}/plans/${id}/week/${week}`),
    getAllPlans: (id) => axios.get(`${BASE}/plans/${id}/all`),
    generateInitialPlan: (id) => axios.post(`${BASE}/plans/${id}/generate-initial`),

    // Progress
    getProgress: (id) => axios.get(`${BASE}/progress/${id}`),

    // Reports
    downloadReport: (id) => axios.get(`${BASE}/reports/${id}/download`, { responseType: 'blob' }),

    // Provider
    getProviderSummary: () => axios.get(`${BASE}/patients/provider/summary`),

    // Chat
    askAIChat: (data) => axios.post(`${BASE}/chat/ask`, data),
    sendMessageToDoctor: (data) => axios.post(`${BASE}/chat/doctor/send`, data),
    getDoctorMessages: (patientId) => axios.get(`${BASE}/chat/doctor/messages/${patientId}`),

    // Doctors
    registerDoctor: (data) => axios.post(`${BASE}/doctors/register`, data),
    loginDoctor: (data) => axios.post(`${BASE}/doctors/login`, data),
    getDoctorPatients: (name) => axios.get(`${BASE}/doctors/patients/summary`, { params: { doctor_name: name } }),
    getPatientClinicalDetail: (id) => axios.get(`${BASE}/doctors/patients/${id}/detail`),
    overridePatientPlan: (id, week, data) => axios.post(`${BASE}/doctors/patients/${id}/override-plan`, data, { params: { week_number: week } }),
}
