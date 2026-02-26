import React from 'react';
import IconFormPage from '../components/IconFormPage';
import '../css/UserManagement.css';
import { userPaymentCollectionFields } from '../Data/Data';


export default function UserPaymentCollection({ onLogout, onNavigate, activePage }) {
  return (
           <IconFormPage
              onLogout={onLogout}
              onNavigate={onNavigate}
              activePage={activePage}
              formDataConfig={userPaymentCollectionFields}
              successMessage="Payment collected successfully!"
              hasUserDrop={false}
            />
  );
}