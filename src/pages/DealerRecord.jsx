import React from 'react';
import IconFormPage from '../components/IconFormPage';
import { dealerRecordFields } from '../Data/Data';

export default function DealerRecord({ onLogout, onNavigate, activePage }) {
  return (
    <IconFormPage
      onLogout={onLogout}
      onNavigate={onNavigate}
      activePage={activePage}
      formDataConfig={dealerRecordFields}
      successMessage="Dealer added successfully!"
      hasUserDrop={true}
    />
  );
}