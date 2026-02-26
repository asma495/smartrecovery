import React from 'react';
import IconFormPage from '../components/IconFormPage';
import '../css/UserManagement.css';
import { assetOutFields } from '../Data/Data';

export default function AssetOut({ onLogout, onNavigate, activePage }) {
  return (
            <IconFormPage
              onLogout={onLogout}
              onNavigate={onNavigate}
              activePage={activePage}
              formDataConfig={assetOutFields}
              successMessage="Asset out/disposal/sale recorded successfully!"
              hasUserDrop={false}
            />
  );
}