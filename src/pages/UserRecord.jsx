import React from 'react';
import IconFormPage from '../components/IconFormPage'; // Make sure to import IconFormPage
import '../css/UserManagement.css';
import { userRecordFields } from '../Data/Data';
export default function UserRecord({ onLogout, onNavigate, activePage }) {
  return (
            <IconFormPage
              onLogout={onLogout}
              onNavigate={onNavigate}
              activePage={activePage}
              formDataConfig={userRecordFields}
              successMessage="User added successfully!"
              hasUserDrop={true}
            />
  );
}

