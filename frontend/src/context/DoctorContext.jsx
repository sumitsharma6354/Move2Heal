import React, { createContext, useState, useEffect, useContext } from 'react';
import { api } from '../api/api';
import toast from 'react-hot-toast';

const DoctorContext = createContext();

export const DoctorProvider = ({ children }) => {
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    // Load from local storage
    useEffect(() => {
        const savedDoctor = localStorage.getItem('move2heal_doctor');
        if (savedDoctor) {
            setSelectedDoctor(JSON.parse(savedDoctor));
        }
        setIsLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const response = await api.loginDoctor({ email, password });
            setSelectedDoctor(response.data);
            localStorage.setItem('move2heal_doctor', JSON.stringify(response.data));
            toast.success(`Welcome Dr. ${response.data.name}`);
            return response.data;
        } catch (e) {
            toast.error('Clinical login failed. Check credentials.');
            throw e;
        }
    };

    const register = async (data) => {
        try {
            const response = await api.registerDoctor(data);
            setSelectedDoctor(response.data);
            localStorage.setItem('move2heal_doctor', JSON.stringify(response.data));
            toast.success('Professional account created!');
            return response.data;
        } catch (e) {
            const msg = e.response?.data?.detail || 'Registration failed';
            toast.error(msg);
            throw e;
        }
    };

    const logout = () => {
        setSelectedDoctor(null);
        localStorage.removeItem('move2heal_doctor');
    };

    return (
        <DoctorContext.Provider value={{
            selectedDoctor,
            isLoading,
            login,
            register,
            logout
        }}>
            {children}
        </DoctorContext.Provider>
    );
};

export const useDoctor = () => useContext(DoctorContext);
