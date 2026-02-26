import React from 'react';
import IconFormPage from '../components/IconFormPage';
import '../css/UserManagement.css';
import { recoveryEditFields } from '../Data/Data';

export default function RecoveryEdit({onLogout, onNavigate, activePage}) {
  return (
            <IconFormPage
              onLogout={onLogout}
              onNavigate={onNavigate}
              activePage={activePage}
              formDataConfig={recoveryEditFields}
              successMessage="Recovery Officer updated successfully!"
              hasUserDrop={false}
            />
  );
}