import React from 'react';
import IconFormPage from '../components/IconFormPage';
import { accountEntryFields } from '../Data/Data';

export default function AccountEntry({ onLogout, onNavigate, activePage }) {
  return (
    <IconFormPage
      onLogout={onLogout}
      onNavigate={onNavigate}
      activePage={activePage}
      formDataConfig={accountEntryFields}
      successMessage="Account entry added successfully!"
      hasUserDrop={false}
    />
  );
}