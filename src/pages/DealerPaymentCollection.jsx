import React from 'react';
import IconFormPage from '../components/IconFormPage';
import { dealerPaymentCollectionFields } from '../Data/Data';

export default function DealerPaymentCollection({ onLogout, onNavigate, activePage }) {
  return (
    <IconFormPage
      onLogout={onLogout}
      onNavigate={onNavigate}
      activePage={activePage}
      formDataConfig={dealerPaymentCollectionFields}
      successMessage="Dealer collection added successfully!"
      hasUserDrop={false}
    />
  );
}