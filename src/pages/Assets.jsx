import React from 'react';
import IconFormPage from '../components/IconFormPage';
import '../css/UserManagement.css';
import { assetsFields } from '../Data/Data';

export default function Assets({onLogout, onNavigate, activePage}) {
  return (
            <IconFormPage
              onLogout={onLogout}
              onNavigate={onNavigate}
              activePage={activePage}
              formDataConfig={assetsFields}
              successMessage="Asset added successfully!"
              hasUserDrop={false}
            />
  );
}