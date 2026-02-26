import React, { useState } from 'react';
import Navbar from '../pages/Navbar';
import '../css/UserManagement.css';
import Sidebar from './Sidebar';

export default function Usercollection({onLogout, onNavigate, activePage}) {
  const [formData, setFormData] = useState({
    collectionDate: '',
    userIdAccountNo: '',
    userName: '',
    mobile: '',
    address: '',
    areaTown: '',
    city: '',
    monthlyPackage: '',
    monthlyCharges: '',
    previousBalance: '',
    amountReceived: '',
    paymentMethod: '',
    transactionId: '',
    receivedBy: '',
    currentBalance: '',
    remarksNotes: ''
  });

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
    alert('User added successfully!');
    setFormData({
      collectionDate: '',
      userIdAccountNo: '',
      userName: '',
      mobile: '',
      address: '',
      areaTown: '',
      city: '',
      monthlyPackage: '',
      monthlyCharges: '',
      previousBalance: '',
      amountReceived: '',
      paymentMethod: '',
      transactionId: '',
      receivedBy: '',
      currentBalance: '',
      remarksNotes: ''
    });
  };

  return (
    <div className="dashboard-layout">
      <Sidebar activePage={activePage} onNavigate={onNavigate} />
      
      <div className="main-content">
        <Navbar onLogout={onLogout} onNavigate={onNavigate} />
        
        <div className="user-content">
          <div className="user-header">
            <h1>Payment Collection</h1>
          </div>
          
          <div className="user-form-container">
            <form onSubmit={handleSubmit} className="user-form">
              {/* Collection Date Section */}
              <div className="form-section">
                <h3>Search User</h3>
                <input
                  type="searchS"
                  name="collectionDate"
                  value={formData.collectionDate}
                  onChange={handleInputChange}
                  required
                  style={{color:"gray"}}
                />
                <div className="sub-fields">
                  <input
                    type="text"
                    name="userIdAccountNo"
                    value={formData.userIdAccountNo}
                    onChange={handleInputChange}
                    placeholder="User ID / Account No.*"
                    className="sub-input"
                    required
                    disabled
                  />
                </div>
              </div>

              {/* User Name & Mobile Section */}
              <div className="form-row">
                <div className="form-section">
                  <h3>User Name*</h3>
                  <input
                    type="text"
                    name="userName"
                    value={formData.userName}
                    onChange={handleInputChange}
                    placeholder="User Name"
                    required
                      disabled
                  />
                </div>
                <div className="form-section">
                  <h3>Mobile*</h3>
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    placeholder="Mobile"
                    required
                      disabled
                  />
                </div>
              </div>

              {/* Address Section */}
              <div className="form-section">
                <h3>Address*</h3>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Address"
                  required
                    disabled
                />
              </div>

              {/* Area/Town & City Section */}
              <div className="form-row">
                <div className="form-section">
                  <h3>Area/Town*</h3>
                  <input
                    type="text"
                    name="areaTown"
                    value={formData.areaTown}
                    onChange={handleInputChange}
                    placeholder="Area/Town"
                    required
                      disabled
                  />
                </div>
                <div className="form-section">
                  <h3>City*</h3>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="City"
                    required
                      disabled
                  />
                </div>
              </div>

              {/* Monthly Package Section */}
              <div className="form-section">
                <h3>Monthly Package*</h3>
                <div className="package-fields">
                  <input
                    type="text"
                    name="monthlyPackage"
                    value={formData.monthlyPackage}
                    onChange={handleInputChange}
                    placeholder="Monthly Package"
                    required
                  />
                  <input
                    type="text"
                    name="monthlyCharges"
                    value={formData.monthlyCharges}
                    onChange={handleInputChange}
                    placeholder="Monthly Charges*"
                    className="sub-input"
                    required
                      disabled
                  />
                  <input
                    type="text"
                    name="previousBalance"
                    value={formData.previousBalance}
                    onChange={handleInputChange}
                    placeholder="Previous Balance"
                    className="sub-input"
                      disabled
                  />
                </div>
              </div>

              {/* Amount Received & Payment Section */}
              <div className="form-row">
                <div className="form-section">
                  <h3>Amount Received*</h3>
                  <input
                    type="number"
                    name="amountReceived"
                    value={formData.amountReceived}
                    onChange={handleInputChange}
                    placeholder="Amount Received"
                    required
                      disabled
                  />
                </div>
                <div className="form-section">
                  <h3>Payment Method*</h3>
                  <select 
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleInputChange}
                    required
                    style={{color:"gray"}}
                  >
                    <option value="">Select Method</option>
                    <option value="cash">Cash</option>
                    <option value="bank">Bank Transfer</option>
                    <option value="card">Card</option>
                    <option value="digital">Digital Wallet</option>
                  </select>
                </div>
              </div>

              {/* Received By & Current Balance Section */}
              <div className="form-row">
                <div className="form-section">
                  <h3>Received By (Desire/Operator)*</h3>
                  <input
                    type="text"
                    name="receivedBy"
                    value={formData.receivedBy}
                    onChange={handleInputChange}
                    placeholder="Received By"
                    required
                      disabled
                  />
                </div>
                <div className="form-section">
                  <h3>Current Balance*</h3>
                  <input
                    type="number"
                    name="currentBalance"
                    value={formData.currentBalance}
                    onChange={handleInputChange}
                    placeholder="Current Balance"
                    required
                    disabled
                  />
                </div>
              </div>

              {/* Remarks/Notes Section */}
              <div className="form-section">
                <h3>Remarks/Notes*</h3>
                <textarea
                  name="remarksNotes"
                  value={formData.remarksNotes}
                  onChange={handleInputChange}
                  placeholder="Remarks/Notes"
                  rows="4"
                  required
                />
              </div>

              <button type="submit" className="add-now-btn">
                Add Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};