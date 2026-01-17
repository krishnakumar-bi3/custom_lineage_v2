import React, { useState } from 'react';
import { X, Moon, Sun, Maximize2, Minimize2, Download, Map, MousePointer2, ArrowRight, ArrowLeft, ArrowUp, ArrowDown } from 'lucide-react';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
  onThemeToggle: (darkMode: boolean) => void;
  sidebarWidth?: number;
  onExpandAll?: () => void;
  onCollapseAll?: () => void;
  onDownload?: () => void;
  showMiniMap: boolean;
  onMiniMapToggle: (show: boolean) => void;
  showControls: boolean;
  onControlsToggle: (show: boolean) => void;
  layoutDirection: 'LR' | 'RL' | 'TB' | 'BT';
  onLayoutDirectionChange: (direction: 'LR' | 'RL' | 'TB' | 'BT') => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ 
  isOpen, 
  onClose, 
  isDarkMode, 
  onThemeToggle,
  sidebarWidth = 200,
  onExpandAll,
  onCollapseAll,
  onDownload,
  showMiniMap,
  onMiniMapToggle,
  showControls,
  onControlsToggle,
  layoutDirection,
  onLayoutDirectionChange
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const handleExpandCollapseToggle = () => {
    if (isExpanded) {
      onCollapseAll?.();
    } else {
      onExpandAll?.();
    }
    setIsExpanded(!isExpanded);
  };
  
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="settings-backdrop"
        onClick={onClose}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          zIndex: 999,
        }}
      />
      
      {/* Settings Panel - Positioned next to sidebar */}
      <div 
        className="settings-panel"
        style={{
          position: 'fixed',
          left: `${sidebarWidth}px`,
          top: 0,
          bottom: 0,
          width: '400px',
          background: isDarkMode ? '#1a1a1a' : 'white',
          boxShadow: '4px 0 20px rgba(0, 0, 0, 0.15)',
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          transition: 'left 0.3s ease',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ 
          padding: '24px 24px 0 24px',
          borderBottom: `1px solid ${isDarkMode ? '#2a2a2a' : '#e5e7eb'}`,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 
              style={{
                fontSize: '20px',
                fontWeight: 600,
                color: isDarkMode ? '#e5e7eb' : '#111827',
                margin: 0,
              }}
            >
              Settings
            </h2>
            <button
              onClick={onClose}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: isDarkMode ? '#9ca3af' : '#6b7280',
                padding: '8px',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = isDarkMode ? '#262626' : '#f3f4f6';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
          {/* Appearance Section */}
          <div style={{ marginBottom: '32px' }}>
            <h3 
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: isDarkMode ? '#9ca3af' : '#6b7280',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                marginBottom: '16px',
              }}
            >
              Appearance
            </h3>
            
            {/* Theme Toggle */}
            <div 
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px',
                background: isDarkMode ? '#262626' : '#f9fafb',
                borderRadius: '12px',
                border: `1px solid ${isDarkMode ? '#2a2a2a' : '#e5e7eb'}`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {isDarkMode ? <Moon size={20} color="#60a5fa" /> : <Sun size={20} color="#f59e0b" />}
                <div>
                  <div 
                    style={{
                      fontSize: '14px',
                      fontWeight: 500,
                      color: isDarkMode ? '#e5e7eb' : '#111827',
                      marginBottom: '4px',
                    }}
                  >
                    {isDarkMode ? 'Dark Mode' : 'Light Mode'}
                  </div>
                  <div 
                    style={{
                      fontSize: '12px',
                      color: isDarkMode ? '#9ca3af' : '#6b7280',
                    }}
                  >
                    Toggle between light and dark themes
                  </div>
                </div>
              </div>
              <button
                onClick={() => onThemeToggle(!isDarkMode)}
                style={{
                  position: 'relative',
                  width: '48px',
                  height: '24px',
                  background: isDarkMode ? '#3b82f6' : '#d1d5db',
                  borderRadius: '12px',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: '2px',
                    left: isDarkMode ? '26px' : '2px',
                    width: '20px',
                    height: '20px',
                    background: 'white',
                    borderRadius: '50%',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                  }}
                />
              </button>
            </div>
          </div>

          {/* Node Control Section */}
          <div style={{ marginBottom: '32px' }}>
            <h3 
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: isDarkMode ? '#9ca3af' : '#6b7280',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                marginBottom: '16px',
              }}
            >
              Node Control
            </h3>
            
            {/* Expand/Collapse Toggle */}
            <div 
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px',
                background: isDarkMode ? '#262626' : '#f9fafb',
                borderRadius: '12px',
                border: `1px solid ${isDarkMode ? '#2a2a2a' : '#e5e7eb'}`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {isExpanded ? <Minimize2 size={20} color={isDarkMode ? '#60a5fa' : '#3b82f6'} /> : <Maximize2 size={20} color={isDarkMode ? '#60a5fa' : '#3b82f6'} />}
                <div>
                  <div 
                    style={{
                      fontSize: '14px',
                      fontWeight: 500,
                      color: isDarkMode ? '#e5e7eb' : '#111827',
                      marginBottom: '4px',
                    }}
                  >
                    {isExpanded ? 'Collapse All' : 'Expand All'}
                  </div>
                  <div 
                    style={{
                      fontSize: '12px',
                      color: isDarkMode ? '#9ca3af' : '#6b7280',
                    }}
                  >
                    {isExpanded ? 'Collapse all nodes' : 'Expand all nodes'}
                  </div>
                </div>
              </div>
              <button
                onClick={handleExpandCollapseToggle}
                style={{
                  position: 'relative',
                  width: '48px',
                  height: '24px',
                  background: isExpanded ? '#3b82f6' : '#d1d5db',
                  borderRadius: '12px',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: '2px',
                    left: isExpanded ? '26px' : '2px',
                    width: '20px',
                    height: '20px',
                    background: 'white',
                    borderRadius: '50%',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                  }}
                />
              </button>
            </div>
          </div>

          {/* View Controls Section */}
          <div style={{ marginBottom: '32px' }}>
            <h3 
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: isDarkMode ? '#9ca3af' : '#6b7280',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                marginBottom: '16px',
              }}
            >
              View Controls
            </h3>
            
            {/* MiniMap Toggle */}
            <div 
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px',
                background: isDarkMode ? '#262626' : '#f9fafb',
                borderRadius: '12px',
                border: `1px solid ${isDarkMode ? '#2a2a2a' : '#e5e7eb'}`,
                marginBottom: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Map size={20} color={isDarkMode ? '#60a5fa' : '#3b82f6'} />
                <div>
                  <div 
                    style={{
                      fontSize: '14px',
                      fontWeight: 500,
                      color: isDarkMode ? '#e5e7eb' : '#111827',
                      marginBottom: '4px',
                    }}
                  >
                    MiniMap
                  </div>
                  <div 
                    style={{
                      fontSize: '12px',
                      color: isDarkMode ? '#9ca3af' : '#6b7280',
                    }}
                  >
                    Show overview map
                  </div>
                </div>
              </div>
              <button
                onClick={() => onMiniMapToggle(!showMiniMap)}
                style={{
                  position: 'relative',
                  width: '48px',
                  height: '24px',
                  background: showMiniMap ? '#3b82f6' : '#d1d5db',
                  borderRadius: '12px',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: '2px',
                    left: showMiniMap ? '26px' : '2px',
                    width: '20px',
                    height: '20px',
                    background: 'white',
                    borderRadius: '50%',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                  }}
                />
              </button>
            </div>

            {/* Controls Toggle */}
            <div 
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px',
                background: isDarkMode ? '#262626' : '#f9fafb',
                borderRadius: '12px',
                border: `1px solid ${isDarkMode ? '#2a2a2a' : '#e5e7eb'}`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <MousePointer2 size={20} color={isDarkMode ? '#60a5fa' : '#3b82f6'} />
                <div>
                  <div 
                    style={{
                      fontSize: '14px',
                      fontWeight: 500,
                      color: isDarkMode ? '#e5e7eb' : '#111827',
                      marginBottom: '4px',
                    }}
                  >
                    Zoom Controls
                  </div>
                  <div 
                    style={{
                      fontSize: '12px',
                      color: isDarkMode ? '#9ca3af' : '#6b7280',
                    }}
                  >
                    Show zoom buttons
                  </div>
                </div>
              </div>
              <button
                onClick={() => onControlsToggle(!showControls)}
                style={{
                  position: 'relative',
                  width: '48px',
                  height: '24px',
                  background: showControls ? '#3b82f6' : '#d1d5db',
                  borderRadius: '12px',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: '2px',
                    left: showControls ? '26px' : '2px',
                    width: '20px',
                    height: '20px',
                    background: 'white',
                    borderRadius: '50%',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                  }}
                />
              </button>
            </div>
          </div>

          {/* Layout Direction Section */}
          <div style={{ marginBottom: '32px' }}>
            <h3 
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: isDarkMode ? '#9ca3af' : '#6b7280',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                marginBottom: '16px',
              }}
            >
              Layout Direction
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {[
                { key: 'LR', label: 'Left to Right', icon: ArrowRight },
                { key: 'RL', label: 'Right to Left', icon: ArrowLeft },
                { key: 'TB', label: 'Top to Bottom', icon: ArrowDown },
                { key: 'BT', label: 'Bottom to Top', icon: ArrowUp },
              ].map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => onLayoutDirectionChange(key as 'LR' | 'RL' | 'TB' | 'BT')}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px',
                    background: layoutDirection === key 
                      ? (isDarkMode ? '#1e40af' : '#3b82f6')
                      : (isDarkMode ? '#262626' : '#f9fafb'),
                    border: `1px solid ${
                      layoutDirection === key 
                        ? (isDarkMode ? '#1e40af' : '#3b82f6')
                        : (isDarkMode ? '#2a2a2a' : '#e5e7eb')
                    }`,
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    color: layoutDirection === key 
                      ? 'white' 
                      : (isDarkMode ? '#e5e7eb' : '#111827'),
                  }}
                  onMouseOver={(e) => {
                    if (layoutDirection !== key) {
                      e.currentTarget.style.background = isDarkMode ? '#2a2a2a' : '#f3f4f6';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (layoutDirection !== key) {
                      e.currentTarget.style.background = isDarkMode ? '#262626' : '#f9fafb';
                    }
                  }}
                >
                  <Icon size={16} />
                  <span style={{ fontSize: '12px', fontWeight: 500, textAlign: 'center' }}>
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </div>
          
          {/* Download Button */}
          <div>
            <button
              onClick={onDownload}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px 16px',
                background: isDarkMode ? '#1e40af' : '#3b82f6',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: 500,
                color: 'white',
                transition: 'all 0.2s ease',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = isDarkMode ? '#1d4ed8' : '#2563eb';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = isDarkMode ? '#1e40af' : '#3b82f6';
              }}
              title="Download image"
            >
              <Download size={16} />
              <span>Download Image</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default SettingsPanel;