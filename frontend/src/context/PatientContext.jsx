import React, { createContext, useState, useEffect, useContext } from 'react';
import { api } from '../api/api';
import toast from 'react-hot-toast';

const PatientContext = createContext();

export const PatientProvider = ({ children }) => {
    const [selectedPatientId, setSelectedPatientId] = useState(null);
    const [patientData, setPatientData] = useState(null);
    const [currentWeek, setCurrentWeek] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [dataVersion, setDataVersion] = useState(0);

    // Load from local storage
    useEffect(() => {
        const savedId = localStorage.getItem('rehab_patient_id');
        if (savedId) {
            setSelectedPatientId(parseInt(savedId));
        } else {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        if (selectedPatientId) {
            localStorage.setItem('rehab_patient_id', selectedPatientId);
            loadPatientDetails(selectedPatientId);
        } else {
            setPatientData(null);
            localStorage.removeItem('rehab_patient_id');
            setIsLoading(false);
        }
    }, [selectedPatientId]);

    const loadPatientDetails = async (id) => {
        setIsLoading(true);
        try {
            const { data } = await api.getPatient(id);
            setPatientData(data);

            // Determine current week by looking at their history/plans
            // (This could be simpler if the API just returned a 'current_week' field)
            try {
                const planObj = await api.getCurrentPlan(id);
                if (planObj.data) {
                    setCurrentWeek(planObj.data.week_number);
                }
            } catch (e) {
                // Assume week 1 if no plan exists yet
                setCurrentWeek(1);
            }

        } catch (e) {
            console.error(e);
            toast.error('Could not load patient details');
            setSelectedPatientId(null);
        } finally {
            setIsLoading(false);
            setDataVersion(v => v + 1);
        }
    };

    const registerNewPatient = async (data) => {
        try {
            const response = await api.createPatient(data);
            setSelectedPatientId(response.data.id);
            toast.success('Registration successful!');
            return response.data.id;
        } catch (e) {
            // Error is handled in the component for better UX
            throw e;
        }
    };

    const login = async (email, password) => {
        try {
            const response = await api.login({ email, password });
            setSelectedPatientId(response.data.id);
            toast.success('Welcome back!');
            return response.data.id;
        } catch (e) {
            toast.error('Login failed. Please check your credentials.');
            throw e;
        }
    };

    const logout = () => {
        setSelectedPatientId(null);
    };

    return (
        <PatientContext.Provider value={{
            selectedPatientId,
            patientData,
            currentWeek,
            setCurrentWeek,
            isLoading,
            registerNewPatient,
            login,
            logout,
            loadPatientDetails,
            dataVersion
        }}>
            {children}
        </PatientContext.Provider>
    );
};

export const usePatient = () => useContext(PatientContext);
