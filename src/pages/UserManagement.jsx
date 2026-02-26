import React from 'react';
import IconFormPage from '../components/IconFormPage';
import '../css/UserManagement.css';
import { userManagementFields } from '../Data/Data';
const UserManagement = ({ onLogout, onNavigate, activePage }) => {
  return (
            <IconFormPage
              onLogout={onLogout}
              onNavigate={onNavigate}
              activePage={activePage}
              formDataConfig={userManagementFields}
              successMessage="User updated successfully!"
              hasUserDrop={true}
            />

  );
};

export default UserManagement;