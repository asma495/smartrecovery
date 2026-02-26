import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import '../css/UserManagement.css';
import Sidebar from '../components/Sidebar';
import { DynamicFormSection } from './TextInput';

export default function IconFormPage({
  onLogout,
  onNavigate,
  activePage,
  formDataConfig,
  successMessage,
  hasUserDrop = false
}) {
  // Initialize form state from config
  const initialFormState = {};
  Object.keys(formDataConfig.formFields).forEach(fieldName => {
    initialFormState[fieldName] = '';
  });

  const [formData, setFormData] = useState(initialFormState);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert(successMessage || 'Form submitted successfully!');
    setFormData(initialFormState);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar activePage={activePage} onNavigate={onNavigate} />
      
      <div className="main-content">
        <Navbar onLogout={onLogout} onNavigate={onNavigate} />
        
        <div className="user-content">
          <div className="user-header">
            <h1>{formDataConfig.formTitle}</h1>
          </div>
          
          <div className="user-form-container">
            {hasUserDrop && (
              <div className='user-drop'>
                <div className='user-img'>
                  <i className="fas fa-edit edit-icon"></i>
                </div>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="user-form">
              {formDataConfig.formSections.map((section, index) => (
                <DynamicFormSection
                  key={index}
                  sectionConfig={section}
                  formData={formData}
                  onChange={handleInputChange}
                  fieldsConfig={formDataConfig.formFields}
                />
              ))}
              
              <button type="submit" className="add-now-btn">
                Add Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}