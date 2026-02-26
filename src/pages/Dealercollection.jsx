import React from 'react';
import IconFormPage from '../components/IconFormPage';
import '../css/UserManagement.css';
import { dealerCollectionFields } from '../Data/Data';

export default function Dealercollection({onLogout, onNavigate, activePage}) {
  return (

            <IconFormPage
              onLogout={onLogout}
              onNavigate={onNavigate}
              activePage={activePage}
              formDataConfig={dealerCollectionFields}
              successMessage="Dealer updated successfully!"
              hasUserDrop={true}
            />

  );
}