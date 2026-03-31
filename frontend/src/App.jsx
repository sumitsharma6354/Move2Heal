import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { usePatient } from './context/PatientContext';
import { Toaster } from 'react-hot-toast';
import React, { useState } from 'react';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import LoadingSpinner from './components/LoadingSpinner';
import AIChatOverlay from './components/AIChatOverlay';
import DoctorChatOverlay from './components/DoctorChatOverlay';
import { ChatProvider } from './context/ChatContext';

import Landing from './pages/Landing';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import WeeklyCheckin from './pages/WeeklyCheckin';
import MyPlan from './pages/MyPlan';
import Progress from './pages/Progress';
import Insights from './pages/Insights';
import ProviderDashboard from './pages/ProviderDashboard';
import PatientDetail from './pages/PatientDetail';
import DoctorLogin from './pages/DoctorLogin';
import DoctorRegister from './pages/DoctorRegister';
import { useDoctor } from './context/DoctorContext';

const AuthLayout = ({ children }) => (
  <div className="min-h-screen w-full relative flex flex-col">
    {children}
  </div>
);

const AppLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white w-full relative overflow-hidden flex flex-col">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <div className="flex-1 overflow-y-auto w-full">
        {/* Pass state setter to children if needed, or use a better pattern. 
            For now, we'll trigger it from Dashboard via a custom event or common knowledge.
            Actually, let's just make it triggered by the profile icon in any page's header.
        */}
        {React.cloneElement(children, { onOpenSidebar: () => setIsSidebarOpen(true) })}
        <AIChatOverlay />
        <DoctorChatOverlay />
      </div>
    </div>
  );
};

function App() {
  const { selectedPatientId, isLoading } = usePatient();

  if (isLoading) {
    return <LoadingSpinner text="Loading your profile..." />;
  }

  return (
    <ChatProvider>
      <Router>
        <Toaster position="top-center" />
        <Routes>
          {/* Public Route */}
          <Route path="/" element={<Landing />} />

          {/* Auth Routes */}
          <Route path="/login" element={<AuthLayout><Login /></AuthLayout>} />
          <Route path="/register" element={<AuthLayout><Register /></AuthLayout>} />

          {/* Protected App Routes */}
          <Route path="/dashboard" element={selectedPatientId ? <AppLayout><Dashboard /></AppLayout> : <Navigate to="/login" replace />} />
          <Route path="/checkin" element={selectedPatientId ? <AppLayout><WeeklyCheckin /></AppLayout> : <Navigate to="/login" replace />} />
          <Route path="/my-plan" element={selectedPatientId ? <AppLayout><MyPlan /></AppLayout> : <Navigate to="/login" replace />} />
          <Route path="/progress" element={selectedPatientId ? <AppLayout><Progress /></AppLayout> : <Navigate to="/login" replace />} />
          <Route path="/insights" element={selectedPatientId ? <AppLayout><Insights /></AppLayout> : <Navigate to="/login" replace />} />
          
          {/* Doctor Routes */}
          <Route path="/doctor/login" element={<DoctorLogin />} />
          <Route path="/doctor/register" element={<DoctorRegister />} />
          <Route path="/provider" element={<ProviderDashboard />} />
          <Route path="/provider/patient/:id" element={<PatientDetail />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to={selectedPatientId ? "/dashboard" : "/"} replace />} />
        </Routes>
      </Router>
    </ChatProvider>
  );
}

export default App;
