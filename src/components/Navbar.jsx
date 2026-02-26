// components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/Navbar.css';

const Navbar = ({ onLogout, userInfo, }) => {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [notificationCount] = useState(3); // Example notification count

  // Check screen size
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 1024);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => {
      window.removeEventListener('resize', checkScreenSize);
    };
  }, []);

  const handleProfileClick = () => {
    setShowDropdown(!showDropdown);
  };

  const handleLogout = () => {
    onLogout();
    setShowDropdown(false);
    navigate('/login');
  };

  const handleNavigation = (path) => {
    navigate(path);
    setShowDropdown(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showDropdown && !event.target.closest('.user-profile-container')) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [showDropdown]);

  // Get user initials for avatar
  const getUserInitials = () => {
    if (userInfo?.avatar) return userInfo.avatar;
    if (userInfo?.name) {
      return userInfo.name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .substring(0, 2);
    }
    return 'U';
  };

  const handleMobileSearch = () => {
    setShowMobileSearch(true);
  };

  const closeMobileSearch = () => {
    setShowMobileSearch(false);
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-left">
    
        </div>
        
        {/* Desktop Search */}
        <div className="navbar-center">
          <div className="search-bar">
            <i className="fas fa-search search-icon"></i>
            <input 
              type="text" 
              placeholder="Search users, dealers, payments..." 
              className="search-input"
            />
          </div>
        </div>
        
        <div className="navbar-right">
          {/* Mobile Search Button */}
          {isMobile && (
            <button 
              className="nav-icon mobile-search-btn"
              onClick={handleMobileSearch}
              aria-label="Search"
            >
              <i className="fas fa-search" style={{color:"gray"}}></i>
            </button>
          )}
          
          {/* Settings Button */}
          <button 
            className="nav-icon" 
            onClick={() => handleNavigation('/settings')}
            title="Settings"
            aria-label="Settings"
          >
            <i className="fas fa-cog" style={{color:"gray"}}></i>
          </button>
          
          {/* Notifications Button */}
          <button 
            className="nav-icon" 
            onClick={() => handleNavigation('/notifications')}
            title="Notifications"
            aria-label="Notifications"
          >
            <i className="fas fa-bell" style={{color:"gray"}}></i>
            {notificationCount > 0 && (
              <span className="notification-badge">
                {notificationCount > 9 ? '9+' : notificationCount}
              </span>
            )}
          </button>
          
          {/* User Profile */}
          <div className="user-profile-container">
            <div 
              className="user-profile" 
              onClick={handleProfileClick}
              aria-expanded={showDropdown}
              aria-label="User profile"
            >
              <div className="user-avatar">{getUserInitials()}</div>
              {!isMobile && (
                <>
                  <span className="user-name">{userInfo?.name || 'User'}</span>
                  <i className="fas fa-chevron-down dropdown-arrow"></i>
                </>
              )}
            </div>
            
            {showDropdown && (
              <div className="profile-dropdown">
                <div className="dropdown-user-info">
                  <div className="dropdown-avatar">{getUserInitials()}</div>
                  <div className="dropdown-user-details">
                    <div className="dropdown-user-name">{userInfo?.name || 'User'}</div>
                    <div className="dropdown-user-email">{userInfo?.email || 'user@example.com'}</div>
                  </div>
                </div>
                
                <div className="dropdown-divider"></div>
                
                <button 
                  className="dropdown-item"
                  onClick={() => handleNavigation('/profile')}
                >
                  <i className="fas fa-user"></i> My Profile
                </button>
                
                <button 
                  className="dropdown-item"
                  onClick={() => handleNavigation('/settings')}
                >
                  <i className="fas fa-cog"></i> Settings
                </button>
                
                <button 
                  className="dropdown-item"
                  onClick={() => handleNavigation('/help')}
                >
                  <i className="fas fa-question-circle"></i> Help & Support
                </button>
                
                <div className="dropdown-divider"></div>
                
                <button 
                  className="dropdown-item logout-btn"
                  onClick={handleLogout}
                >
                  <i className="fas fa-sign-out-alt"></i> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Search Overlay */}
      {showMobileSearch && (
        <div className="mobile-search-overlay active">
          <div className="mobile-search-container">
            <div className="mobile-search-header">
              <h3>Search</h3>
              <button 
                className="close-search"
                onClick={closeMobileSearch}
                aria-label="Close search"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="search-bar">
              <i className="fas fa-search search-icon"></i>
              <input 
                type="text" 
                placeholder="Search users, dealers, payments..." 
                autoFocus
                className="search-input"
              />
            </div>
            {/* Search suggestions can be added here */}
          </div>
        </div>
      )}

      {/* Add FontAwesome if not already added globally */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />
    </>
  );
};

export default Navbar;