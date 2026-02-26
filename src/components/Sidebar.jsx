// src/pages/Sidebar.jsx
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "../css/SideBar.css";

const Sidebar = ({ userInfo }) => {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Menu data - Updated to match your routes
  const sidebarMenu = [
    { 
      name: 'Dashboard', 
      path: '/dashboard',
      icon: <i className="fas fa-tachometer-alt"></i>
    },
    { 
      name: 'User Management', 
      icon: <i className="fas fa-users"></i>,
      submenu: [
        { name: 'User Record', path: '/users/record' },
        { name: 'User Edit', path: '/users' },
        { name: 'User Payment', path: '/users/payment' },
      ]
    },
    { 
      name: 'Dealer Management', 
      icon: <i className="fas fa-user-tie"></i>,
      submenu: [
        { name: 'Dealer Record', path: '/dealers/record' },
        { name: 'Dealer Edit', path: '/dealers/edit' },
        { name: 'Dealer Payment', path: '/dealers/payment' },
      ]
    },
        { 
      name: 'Recovery Management', 
      icon: <i className="fas fa-user-shield"></i>,
      submenu: [
        // { name: 'Area Wise', path: '/recovery/area' },
        { name: 'Recovery Officers', path: '/recovery/officers' },
        { name: 'Recovery Edit', path: '/recovery/edit' },
      ]
    },
        { 
      name: 'Assets Information', 
      icon:  <i className="fas fa-store"></i>,
      submenu: [
        { name: 'Assets Record', path: '/Assets' },
        { name: 'AssetOut/Disposal/Sale', path: '/Assetout' },
      ]
    },
    { 
      name: 'Accounts Entry', 
      path: '/accounts',
      icon: <i className="fas fa-book"></i>
    },
    { 
      name: 'Point of Sale', 
      path: '/point',
      icon: <i className="fas fa-store"></i>
    },
    { 
      name: 'Reports', 
      path: '/reports',
      icon: <i className="fas fa-chart-bar"></i>
    },
    { 
      name: 'Upload', 
      path: '/upload',
      icon: <i className="fas fa-upload"></i>
    },
  ];

  // Check screen size on mount and resize
  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth <= 1024;
      setIsMobile(mobile);
      
      // On mobile/tablet: sidebar starts closed
      // On desktop: sidebar starts open
      if (mobile) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    
    return () => {
      window.removeEventListener("resize", checkScreenSize);
    };
  }, []);

  // Handle body scroll lock when sidebar is open on mobile
  useEffect(() => {
    if (isMobile && isSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMobile, isSidebarOpen]);

  // Toggle sidebar
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Close sidebar (used for mobile when clicking links)
  const closeSidebar = () => {
    if (isMobile) {
      setIsSidebarOpen(false);
    }
  };

  // Toggle dropdown menu
  const toggleMenu = (menuName) => {
    setOpenMenu(openMenu === menuName ? null : menuName);
  };

  // Check if any submenu item is active
  const isSubmenuActive = (submenu) => {
    return submenu?.some(sub => location.pathname === sub.path);
  };


  return (
    <>
    {/* Mobile/Tablet Toggle Button - Only shows on mobile/tablet */}
    {isMobile && (
      <button
        className="mobile-menu-btn"
        onClick={toggleSidebar}
        aria-label="Toggle menu"
        style={{ 
          display: isSidebarOpen ? 'none' : 'flex' 
        }}
      >
        <i className="fas fa-bars"></i>
      </button>
    )}

    {/* Overlay for mobile/tablet - Only shows when sidebar is open */}
    {isMobile && isSidebarOpen && (
      <div
        className="sidebar-overlay active"
        onClick={closeSidebar}
      />
    )}

      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarOpen ? 'open' : 'collapsed'} ${isMobile ? 'mobile' : ''}`}>
        {/* Sidebar Header */}
        <div className="sidebar-header">
          {isSidebarOpen && (
            <div className="brand-container">
              <div>
                <h2 className="brand-text">Smart Recovery</h2>
                {isSidebarOpen && userInfo && (
                  <p className="user-info">{userInfo.name}</p>
                )}
              </div>
            </div>
          )}
          
          {/* Desktop Toggle Button - Only shows on desktop when sidebar is open */}
          {!isMobile && isSidebarOpen && (
            <button
              className="toggle-btn"
              onClick={toggleSidebar}
              aria-label="Collapse sidebar"
            >
              <i className="fas fa-chevron-left"></i>
            </button>
          )}
          
          {/* Mobile Close Button - Only shows on mobile when sidebar is open */}
          {isMobile && isSidebarOpen && (
            <button
              className="toggle-btn"
              onClick={toggleSidebar}
              aria-label="Close sidebar"
            >
              <i className="fas fa-times"></i>
            </button>
          )}
          
          {/* Desktop Expand Button - Only shows on desktop when sidebar is closed */}
          {!isMobile && !isSidebarOpen && (
            <button
              className="toggle-btn expand-btn"
              onClick={toggleSidebar}
              aria-label="Expand sidebar"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          )}
        </div>

        {/* Navigation Menu */}
        <nav className="sidebar-nav">
          {sidebarMenu.map((item) => (
            <div key={item.name} className="menu-item">
              {item.submenu ? (
                <>
                  <button
                    className={`nav-item ${openMenu === item.name || isSubmenuActive(item.submenu) ? 'active' : ''}`}
                    onClick={() => toggleMenu(item.name)}
                  >
                    <span className="nav-icon">
                      {item.icon}
                    </span>
                    
                    {isSidebarOpen && (
                      <>
                        <span className="nav-label">
                          {item.name}
                        </span>
                        <span className="dropdown-arrow">
                          {openMenu === item.name ? '▲' : '▼'}
                        </span>
                      </>
                    )}
                  </button>

                  {openMenu === item.name && isSidebarOpen && (
                    <div className="dropdown-menu">
                      {item.submenu.map((sub) => (
                        <Link
                          key={sub.path}
                          to={sub.path}
                          className={`dropdown-link ${location.pathname === sub.path ? 'active' : ''}`}
                          onClick={closeSidebar}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.path}
                  className={`menu-link ${location.pathname === item.path ? 'active' : ''}`}
                  onClick={closeSidebar}
                >
                  <span className="nav-icon">
                    {item.icon}
                  </span>
                  
                  {isSidebarOpen && (
                    <span className="nav-label">
                      {item.name}
                    </span>
                  )}
                  
                  {location.pathname === item.path && isSidebarOpen && (
                    <span className="active-indicator"></span>
                  )}
                </Link>
              )}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;