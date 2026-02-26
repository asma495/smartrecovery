import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import '../css/UserManagement.css';
import Sidebar from '../components/Sidebar';

export default function AreaWise({onLogout, onNavigate, activePage}) {
  const [formData, setFormData] = useState({
    recoveryDate: '',
    areaZone: '',
    totalUsersInArea: '',
    monthlyExpectedRecovery: '',
    previousPendingAmount: '',
    totalExpected: '',
    amountRecovered: '',
    remainingBalance: '',
    recoveryPercentage: '',
    receivedBy: '',
    paymentMethod: '',
    operatorLineman: '',
    address: '',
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
    alert('Area Wise Recovery added successfully!');
    setFormData({
      recoveryDate: '',
      areaZone: '',
      totalUsersInArea: '',
      monthlyExpectedRecovery: '',
      previousPendingAmount: '',
      totalExpected: '',
      amountRecovered: '',
      remainingBalance: '',
      recoveryPercentage: '',
      receivedBy: '',
      paymentMethod: '',
      operatorLineman: '',
      address: '',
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
            <h1>Area Wise Recovery</h1>
          </div>
          
          <div className="user-form-container">
            <form onSubmit={handleSubmit} className="user-form">
              {/* Recovery Date Section */}
              <div className="form-section">
                <h3>Recovery Date*</h3>
                <input
                  type="date"
                  name="recoveryDate"
                  value={formData.recoveryDate}
                  onChange={handleInputChange}
                  required
                     style={{color:"gray"}}
                />
                <div className="sub-fields">
                  <input
                    type="text"
                    placeholder="Area / Zone"
                    className="sub-input"
                  />
                </div>
              </div>

              {/* Total Users in Area Section */}
              <div className="form-section">
                <h3>Total Users in Area*</h3>
                <input
                  type="text"
                  name="totalUsersInArea"
                  value={formData.totalUsersInArea}
                  onChange={handleInputChange}
                  placeholder="Total Users in Area"
                  required
                />
                <div className="sub-fields">
                  <input
                    type="text"
                    name="monthlyExpectedRecovery"
                    value={formData.monthlyExpectedRecovery}
                    onChange={handleInputChange}
                    placeholder="Monthly Expected Recovery (PKR)*"
                    className="sub-input"
                    required
                  />
                </div>
              </div>

              {/* Previous Pending Amount Section */}
              <div className="form-section">
                <h3>Previous Pending Amount (PKR)*</h3>
                <input
                  type="text"
                  name="previousPendingAmount"
                  value={formData.previousPendingAmount}
                  onChange={handleInputChange}
                  placeholder="Previous Pending Amount"
                  required
                />
                <div className="sub-fields">
                  <input
                    type="text"
                    name="totalExpected"
                    value={formData.totalExpected}
                    onChange={handleInputChange}
                    placeholder="Total Expected (PKR)*"
                    className="sub-input"
                    required
                  />
                </div>
              </div>

              {/* Amount Recovered Section */}
              <div className="form-section">
                <h3>Amount Recovered (PKR)*</h3>
                <input
                  type="text"
                  name="amountRecovered"
                  value={formData.amountRecovered}
                  onChange={handleInputChange}
                  placeholder="Amount Recovered (PKR)"
                  required
                />
                <div className="sub-fields">
                  <input
                    type="text"
                    placeholder="Remaining Balance (PKR)"
                    className="sub-input"
                  />
                </div>
              </div>

              {/* Recovery Percentage Section */}
              <div className="form-section">
                <h3>Recovery Percentage (%)*</h3>
                <input
                  type="text"
                  name="recoveryPercentage"
                  value={formData.recoveryPercentage}
                  onChange={handleInputChange}
                  placeholder="Recovery Percentage"
                  required
                />
              </div>

              {/* Received By Section */}
              <div className="form-section">
                <h3>Received By (Dealer/Operator)*</h3>
                <div className="package-fields">
                  <select 
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleInputChange}
                    className="sub-input"
                    required
                    style={{color:"gray"}}
                  >
                    <option value="">Payment Method</option>
                    <option value="cash">Cash</option>
                    <option value="bank">Bank Transfer</option>
                    <option value="card">Card</option>
                  </select>
                  <input
                    type="text"
                    name="receivedBy"
                    value={formData.receivedBy}
                    onChange={handleInputChange}
                    placeholder="Received By"
                    className="sub-input"
                    required
                  />
                </div>
              </div>

              {/* Operator/Lineman Section */}
              <div className="form-section">
                <h3>Operator/Lineman*</h3>
                <input
                  type="text"
                  name="operatorLineman"
                  value={formData.operatorLineman}
                  onChange={handleInputChange}
                  placeholder="Address"
                  required
                />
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