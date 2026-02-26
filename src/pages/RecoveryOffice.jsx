import React from 'react';
import IconFormPage from '../components/IconFormPage';
import '../css/UserManagement.css';
import { recoveryOfficeFields } from '../Data/Data';

export default function RecoveryOffice({onLogout, onNavigate, activePage}) {
  return (
            <IconFormPage
              onLogout={onLogout}
              onNavigate={onNavigate}
              activePage={activePage}
              formDataConfig={recoveryOfficeFields}
              successMessage="Recovery Officer added successfully!"
              hasUserDrop={false}
            />

  );
}