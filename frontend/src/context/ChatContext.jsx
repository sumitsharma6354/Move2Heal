import React, { createContext, useContext, useState } from 'react';

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
    const [isDoctorChatOpen, setIsDoctorChatOpen] = useState(false);
    const [isAIChatOpen, setIsAIChatOpen] = useState(false);

    const toggleDoctorChat = (value) => setIsDoctorChatOpen(value !== undefined ? value : !isDoctorChatOpen);
    const toggleAIChat = (value) => setIsAIChatOpen(value !== undefined ? value : !isAIChatOpen);

    return (
        <ChatContext.Provider value={{ 
            isDoctorChatOpen, 
            toggleDoctorChat, 
            isAIChatOpen, 
            toggleAIChat 
        }}>
            {children}
        </ChatContext.Provider>
    );
};

export const useChat = () => {
    const context = useContext(ChatContext);
    if (!context) {
        throw new Error('useChat must be used within a ChatProvider');
    }
    return context;
};
