import React, { useEffect, useState, useRef } from 'react';
import { Handle, Position } from '@xyflow/react';
import './customNode.css';

interface CustomNodeProps {
  data: {
    label: string;
    expanded: boolean;
    onToggleExpand: () => void;
    onNodeClick: () => void;
    hasDependencies: boolean;
    type: string;
  };
}

const CustomNode: React.FC<CustomNodeProps> = React.memo(({ data }) => {
  const [nodeSize, setNodeSize] = useState({ width: 100, height: 50 });
  const textRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const iconContainerRef = useRef<HTMLDivElement>(null);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    const calculateSize = () => {
      if (textRef.current && iconContainerRef.current) {
        const textWidth = textRef.current.offsetWidth;
        const textHeight = textRef.current.offsetHeight;
        const iconWidth = iconContainerRef.current.offsetWidth;
        const iconHeight = iconContainerRef.current.offsetHeight;
        const buttonWidth = buttonRef.current?.offsetWidth || 0;
        const buttonHeight = buttonRef.current?.offsetHeight || 0;

        const padding = 20;
        const totalWidth = iconWidth + textWidth + buttonWidth + padding * 2;
        const totalHeight = Math.max(iconHeight, textHeight, buttonHeight) + padding * 2;

        setNodeSize({ width: totalWidth, height: totalHeight });
      }
    };

    calculateSize();
  }, [data.label, data.hasDependencies]);

  const getIconDetails = (type: string) => {
    switch (type.toUpperCase()) {
      case 'TABLE':
        return {
          icon: (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <rect x="1" y="3" width="14" height="10" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5"/>
              <line x1="1" y1="6" x2="15" y2="6" stroke="currentColor" strokeWidth="1.5"/>
              <line x1="5" y1="3" x2="5" y2="13" stroke="currentColor" strokeWidth="1.5"/>
              <line x1="11" y1="3" x2="11" y2="13" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          ),
          alt: 'Table',
          className: 'table-icon'
        };
      case 'VIEW':
        return {
          icon: (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M1 8s3-6 7-6 7 6 7 6-3 6-7 6-7-6-7-6z" fill="none" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          ),
          alt: 'View',
          className: 'view-icon'
        };
      case 'POWER BI DATASET':
        return {
          icon: (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <rect x="2" y="2" width="12" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5"/>
              <rect x="5" y="5" width="6" height="6" rx="1" fill="currentColor"/>
            </svg>
          ),
          alt: 'Power BI Dataset',
          className: 'dataset-icon'
        };
      case 'POWER BI REPORT':
        return {
          icon: (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <rect x="2" y="1" width="12" height="14" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5"/>
              <line x1="4" y1="4" x2="12" y2="4" stroke="currentColor" strokeWidth="1.5"/>
              <line x1="4" y1="7" x2="10" y2="7" stroke="currentColor" strokeWidth="1.5"/>
              <line x1="4" y1="10" x2="11" y2="10" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          ),
          alt: 'Power BI Report',
          className: 'report-icon'
        };
      default:
        return {
          icon: (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.5"/>
              <circle cx="8" cy="8" r="2" fill="currentColor"/>
            </svg>
          ),
          alt: 'Default',
          className: 'default-icon'
        };
    }
  };

  const { icon, alt, className } = getIconDetails(data.type);

  const handleTextClick = (e: React.MouseEvent<HTMLSpanElement>) => {
    console.log('Text clicked:', e.currentTarget.innerText);
    if (e.ctrlKey && textRef.current) {
      navigator.clipboard.writeText(textRef.current.innerText)
        .then(() => {
          setNotification('Text copied!');
          setTimeout(() => setNotification(null), 2000);
        })
        .catch(() => {
          setNotification('Failed to copy text.');
          setTimeout(() => setNotification(null), 2000);
        });
    }
  };

  return (
    <div
      className={`custom-node ${data.expanded ? 'expanded' : 'collapsed'}`}
      style={{ width: `${nodeSize.width}px`, height: `${nodeSize.height}px` }}
      onClick={() => {
        data.onNodeClick();
      }}
    >
      <Handle 
        type="target" 
        position={Position.Left} 
      />
      <div className="custom-node-content">
        <div ref={iconContainerRef} className={`icon-container ${className}`}>
          <span 
            className="icon"
            title={alt}
          >
            {icon}
          </span>
        </div>
        <div className="text-and-button">
          <span 
            ref={textRef}
            onClick={handleTextClick}
            className="node-label"
          >
            {data.label}
          </span>
          {data.hasDependencies && (
            <button ref={buttonRef} onClick={data.onToggleExpand} className="toggle-button">
              {data.expanded ? '▼' : '▲'}
            </button>
          )}
        </div>
      </div>
      {data.hasDependencies && (
        <Handle 
          type="source" 
          position={Position.Right} 
        />
      )}
      {notification && (
        <div className="notification">
          {notification}
        </div>
      )}
    </div>
  );
});

CustomNode.displayName = 'CustomNode';

export default CustomNode;