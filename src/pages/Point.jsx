import React from 'react';
import IconFormPage from '../components/IconFormPage';
import '../css/UserManagement.css';
import { pointOfSaleFields } from '../Data/Data';
export default function Point({onLogout, onNavigate, activePage}) {
  return (
            <IconFormPage
              onLogout={onLogout}
              onNavigate={onNavigate}
              activePage={activePage}
              formDataConfig={pointOfSaleFields}
              successMessage="Sale added successfully!"
              hasUserDrop={false}
            />
  );
}