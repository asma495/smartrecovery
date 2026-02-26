import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import UserManagement from "./pages/UserManagement";
import Reports from "./pages/Reports";
import "./App.css";
import UserRecord from "./pages/UserRecord";
import DealerRecord from "./pages/DealerRecord";
import Dealercollection from "./pages/Dealercollection";
import AreaWise from "./pages/AreaWise";
import RecoveryOffice from "./pages/RecoveryOffice";
import AccountEntry from "./pages/AccountEntry";
import Point from "./pages/Point";
import Upload from "./pages/Upload";
import UserPaymentCollection from "./pages/UserPaymentCollection";
import DealerPaymentCollection from "./pages/DealerPaymentCollection";
import Assets from "./pages/Assets";
import RecoveryEdit from "./pages/RecoveryEdit";
import AssetOut from "./pages/AssetOut";

// Define ProtectedRoute outside of App component
const ProtectedRoute = ({ children, isLoggedIn }) => {
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userInfo, setUserInfo] = useState(null);

  const handleLogin = (userData) => {
    setIsLoggedIn(true);
    setUserInfo(
      userData || {
        name: "John Doe",
        email: "john.doe@example.com",
        avatar: "JD",
      }
    );
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserInfo(null);
  };

  // Common props for all page components
  const commonProps = {
    onLogout: handleLogout,
    userInfo: userInfo
  };

  if (!isLoggedIn) {
    return (
      <Routes>
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <Navigate to="/dashboard" replace />
          </ProtectedRoute>
        } />
        
        <Route path="/dashboard" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <Dashboard {...commonProps} />
          </ProtectedRoute>
        } />

        <Route path="/users" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <UserManagement {...commonProps} />
          </ProtectedRoute>
        } />

        <Route path="/users/record" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <UserRecord {...commonProps} />
          </ProtectedRoute>
        } />

        <Route path="/recovery/edit" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <RecoveryEdit {...commonProps} />
          </ProtectedRoute>
        } />

        <Route path="/users/payment" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <UserPaymentCollection {...commonProps} />
          </ProtectedRoute>
        } />

        <Route path="/dealers/record" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <DealerRecord {...commonProps} />
          </ProtectedRoute>
        } />

        <Route path="/dealers/edit" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <Dealercollection {...commonProps} />
          </ProtectedRoute>
        } />

        <Route path="/dealers/payment" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <DealerPaymentCollection {...commonProps} />
          </ProtectedRoute>
        } />

        <Route path="/recovery/area" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <AreaWise {...commonProps} />
          </ProtectedRoute>
        } />

        <Route path="/recovery/officers" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <RecoveryOffice {...commonProps} />
          </ProtectedRoute>
        } />

        <Route path="/accounts" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <AccountEntry {...commonProps} />
          </ProtectedRoute>
        } />

        <Route path="/point" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <Point {...commonProps} />
          </ProtectedRoute>
        } />
        <Route path="/Assets" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <Assets {...commonProps} />
          </ProtectedRoute>
        } />
             <Route path="/Assetout" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <AssetOut {...commonProps} />
          </ProtectedRoute>
        } />
        <Route path="/reports" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <Reports {...commonProps} />
          </ProtectedRoute>
        } />

        <Route path="/upload" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <Upload {...commonProps} />
          </ProtectedRoute>
        } />

        {/* Redirect any unknown route to dashboard */}
        <Route path="*" element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <Navigate to="/dashboard" replace />
          </ProtectedRoute>
        } />
      </Routes>
    </div>
  );
}

export default App;