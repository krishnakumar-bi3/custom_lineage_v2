// Sidebar.tsx (Updated with Profile)
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Sparkles, Settings, ChevronLeft, ChevronRight, LogOut, Search } from 'lucide-react';
import { useAuth } from './AuthContext';
import './Sidebar.css';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  onShowSearch: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  activeTab, 
  onTabChange, 
  isCollapsed, 
  onToggleCollapse,
  onShowSearch
}) => {
  const { user, logout } = useAuth();
  const [showLogout, setShowLogout] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/custom_lineage_beta/login');
  };

  const getInitials = (name: string) => {
    return name.charAt(0).toUpperCase();
  };

  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div 
          className="logo-container"
          onClick={isCollapsed ? onToggleCollapse : undefined}
          style={{ cursor: isCollapsed ? 'pointer' : 'default' }}
        >
          {isCollapsed ? (
            <div className="sidebar-logo collapsed-logo" title="Click to expand">
              <Sparkles size={24} />
            </div>
          ) : (
            <div className="sidebar-logo full-logo">
              <div className="logo-icon">
                <Sparkles size={32} />
              </div>
              <span className="logo-text">Data Lineage</span>
            </div>
          )}
        </div>
        <button 
          className="collapse-button" 
          onClick={onToggleCollapse}
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      <nav className="sidebar-nav">
        <button 
          className={`sidebar-button ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => onTabChange('home')}
          title="Home"
        >
          <Home size={20} />
          {!isCollapsed && <span>Home</span>}
        </button>
        
        <button 
          className={`sidebar-button ${activeTab === 'lineage' ? 'active' : ''}`}
          onClick={() => onTabChange('lineage')}
          title="Lineage"
        >
          <Sparkles size={20} />
          {!isCollapsed && <span>Lineage</span>}
        </button>
        {/* Search button */}
        <button 
          className="sidebar-button action-button"
          onClick={onShowSearch}
          title="Search"
        >
          <Search size={20} />
          {!isCollapsed && <span>Search</span>}
        </button>
        
        <button 
          className={`sidebar-button ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => onTabChange('settings')}
          title="Settings"
        >
          <Settings size={20} />
          {!isCollapsed && <span>Settings</span>}
        </button>
        
        {/* Divider */}
        <div className="sidebar-divider"></div>
        
      </nav>

      {/* Profile Section */}
      <div className="sidebar-profile">
        <button
          className="profile-button"
          onClick={() => setShowLogout(!showLogout)}
        >
          <div className="profile-avatar">
            {user ? getInitials(user) : 'U'}
          </div>
          {!isCollapsed && (
            <span className="profile-username">
              {user}
            </span>
          )}
        </button>

        {showLogout && (
          <div className={`logout-dropdown ${isCollapsed ? 'collapsed' : ''}`}>
            <button
              className="logout-button"
              onClick={handleLogout}
            >
              <LogOut size={16} />
              <span>Log out</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;