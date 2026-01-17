// App.tsx
import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import dagre from 'dagre';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  getNodesBounds,
  getViewportForBounds,
  type OnConnect,
  type ReactFlowInstance
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { toPng } from 'html-to-image';

import SettingsPanel from './SettingsPanel';
import { parseJsonData } from './dataTransform';
import CustomNode from './customNode';
import CustomEdge from './customeEdge';
import './Home.css';
import Sidebar from './Sidebar';
import SearchBox from './SearchBox';

function getTextDimensions(text: string, font = '14px Arial'): { width: number; height: number } {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (context) {
    context.font = font;
    const metrics = context.measureText(text);
    const width = metrics.width;
    const height = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
    return { width, height };
  }
  return { width: 0, height: 0 };
}

const nodeTypes = {
  custom: CustomNode,
};

const edgeTypes = {
  custom: CustomEdge,
};

export default function App() {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const savedMode = localStorage.getItem('darkMode');
    return savedMode ? JSON.parse(savedMode) : false;
  });
  const [showDiscardConfirm, setShowDiscardConfirm] = useState(false);

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set());
  const [hiddenNodes, setHiddenNodes] = useState<Set<string>>(new Set());
  const [hiddenEdges, setHiddenEdges] = useState<Set<string>>(new Set());
  const [highlightedEdges, setHighlightedEdges] = useState<Set<string>>(new Set());
  const [highlightedNodeIds, setHighlightedNodeIds] = useState<string[]>([]);
  const [highlightedTypes] = useState<Set<string>>(new Set());
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const reactFlowInstanceRef = useRef<ReactFlowInstance | null>(null);
  const [isSettingsPanelOpen, setIsSettingsPanelOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isSearchBoxVisible, setIsSearchBoxVisible] = useState(false);
  const [showMiniMap, setShowMiniMap] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const [layoutDirection, setLayoutDirection] = useState<'LR' | 'RL' | 'TB' | 'BT'>('LR');

  const [jsonData] = useState<any[]>(() => {
    const savedData = localStorage.getItem('jsonData');
    return savedData ? JSON.parse(savedData) : [];
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  const handleThemeToggle = (darkMode: boolean) => {
    setIsDarkMode(darkMode);
  };



  const handleToggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleDownloadImage = useCallback(() => {
    if (!reactFlowInstanceRef.current) return;

    const allNodes = reactFlowInstanceRef.current.getNodes();
    const visibleNodes = allNodes.filter(node => !hiddenNodes.has(node.id));

    if (!visibleNodes.length) return;

    const nodesBounds = getNodesBounds(visibleNodes);
    const actualWidth = nodesBounds.width;
    const actualHeight = nodesBounds.height;

    const aspectRatio = actualWidth / actualHeight;
    let baseWidth, baseHeight;

    if (aspectRatio < 0.5) {
      baseHeight = Math.max(actualHeight * 2, 20000);
      baseWidth = baseHeight * aspectRatio;
    } else if (aspectRatio < 1) {
      baseHeight = Math.max(actualHeight * 2, 15000);
      baseWidth = baseHeight * aspectRatio;
    } else {
      baseWidth = Math.max(actualWidth * 2, 15000);
      baseHeight = baseWidth / aspectRatio;
    }

    const paddingFactor = 1.1;
    const imageWidth = baseWidth * paddingFactor;
    const imageHeight = baseHeight * paddingFactor;
    const pixelRatio = 8;
    const finalWidth = Math.round(imageWidth * pixelRatio);
    const finalHeight = Math.round(imageHeight * pixelRatio);
    const estimatedSizeMB = Math.round((finalWidth * finalHeight * 4) / (1024 * 1024));

    if (estimatedSizeMB > 200) {
      const proceed = confirm(
        `⚠️ This will generate a VERY LARGE image!\n\n` +
        `Resolution: ${finalWidth} x ${finalHeight}px\n` +
        `Estimated size: ${Math.round(estimatedSizeMB * 0.3)}-${Math.round(estimatedSizeMB * 0.5)}MB\n` +
        `Continue?`
      );
      if (!proceed) return;
    }

    const viewport = getViewportForBounds(nodesBounds, imageWidth, imageHeight, 0.5, 2, 0.05);
    const flowElement = document.querySelector('.react-flow__viewport') as HTMLElement;
    if (!flowElement) return;

    const edgeElements = flowElement.querySelectorAll('.react-flow__edge-path');
    edgeElements.forEach((edge) => {
      const path = edge as SVGPathElement;
      const computed = window.getComputedStyle(path);
      path.setAttribute('stroke', computed.stroke);
      path.setAttribute('stroke-width', computed.strokeWidth);
      path.setAttribute('fill', 'none');
    });

    const backgroundColor = isDarkMode ? '#1a1a1a' : '#ffffff';

    toPng(flowElement, {
      backgroundColor: backgroundColor,
      width: imageWidth,
      height: imageHeight,
      style: {
        width: `${imageWidth}px`,
        height: `${imageHeight}px`,
        transform: `translate(${viewport.x}px, ${viewport.y}px) scale(${viewport.zoom})`,
        transformOrigin: 'top left',
      },
      pixelRatio: pixelRatio,
      quality: 1.0,
    })
      .then((dataUrl) => {
        const base64Length = dataUrl.length - 'data:image/png;base64,'.length;
        const fileSizeMB = ((base64Length * 3) / 4 / (1024 * 1024)).toFixed(2);

        const link = document.createElement('a');
        const timestamp = new Date().toISOString().slice(0, 10);
        link.download = `lineage-${finalWidth}x${finalHeight}-${timestamp}.png`;
        link.href = dataUrl;
        link.click();

        alert(`✅ SUCCESS!\nFile Size: ${fileSizeMB} MB`);
      })
      .catch(() => {
        alert('❌ Image generation failed!');
      });
  }, [hiddenNodes, isDarkMode]);

  const handleExpandCollapseToggle = () => {
    setExpandedNodes((prevExpandedNodes) => {
      const newExpandedNodes = new Set(prevExpandedNodes);
      if (newExpandedNodes.size > 0) {
        newExpandedNodes.clear();
        nodes.forEach(node => hideNodeAndChildren(node.id));
      } else {
        nodes.forEach(node => showNodeAndChildren(node.id));
        nodes.forEach(node => newExpandedNodes.add(node.id));
      }
      return newExpandedNodes;
    });
  };

  useEffect(() => {
    if (jsonData.length === 0) return;

    const { nodes: parsedNodes, edges: parsedEdges } = parseJsonData(jsonData);

    const g = new dagre.graphlib.Graph();
    g.setGraph({ rankdir: layoutDirection, nodesep: 100, edgesep: 50, ranksep: 150 });
    g.setDefaultEdgeLabel(() => ({}));

    parsedNodes.forEach((node) => {
      const { width, height } = getTextDimensions(String(node.data.label || node.id));
      g.setNode(node.id, { width: width + 20, height: height + 20 });
    });

    parsedEdges.forEach((edge) => {
      g.setEdge(edge.source, edge.target);
    });

    dagre.layout(g);

    const nodesWithDependencies = parsedNodes.map((node) => {
      const hasDependencies = parsedEdges.some(edge => edge.source === node.id);
      const isTypeHighlighted = highlightedTypes.has(String(node.data.type));
      const shouldDimNode = highlightedTypes.size > 0 && !isTypeHighlighted;

      return {
        ...node,
        position: {
          x: g.node(node.id).x - g.node(node.id).width / 2,
          y: g.node(node.id).y - g.node(node.id).height / 2,
        },
        data: {
          ...node.data,
          expanded: expandedNodes.has(node.id),
          onToggleExpand: () => handleToggleExpand(node.id),
          onNodeClick: () => handleNodeClick(node.id),
          hasDependencies,
          highlighted: highlightedNodeIds.includes(node.id) || isTypeHighlighted,
        },
        hidden: hiddenNodes.has(node.id),
        style: {
          ...node.style,
          opacity: shouldDimNode ? 0.3 : 1,
          transition: 'opacity 0.3s ease',
        },
      };
    });

    setNodes(nodesWithDependencies);
    setEdges(parsedEdges.map((edge) => ({
      ...edge,
      hidden: hiddenEdges.has(edge.id),
      data: { highlight: highlightedEdges.has(edge.id) },
      style: {
        opacity: highlightedTypes.size > 0 ? 0.3 : 1,
        transition: 'opacity 0.3s ease',
      },
    })));
  }, [jsonData, expandedNodes, hiddenNodes, hiddenEdges, highlightedEdges, highlightedNodeIds, highlightedTypes]);

  const handleToggleExpand = (nodeId: string) => {
    setExpandedNodes((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(nodeId)) {
        newSet.delete(nodeId);
        hideNodeAndChildren(nodeId);
      } else {
        newSet.add(nodeId);
        showNodeAndChildren(nodeId);
      }
      return newSet;
    });
  };

  const handleNodeClick = useCallback((nodeId: string) => {
    const highlightEdges = new Set<string>();
    const visitedNodes = new Set<string>();
    const traverse = (id: string) => {
      if (visitedNodes.has(id)) return;
      visitedNodes.add(id);
      edges.forEach((edge) => {
        if (edge.source === id) {
          highlightEdges.add(edge.id);
          traverse(edge.target);
        }
      });
    };
    traverse(nodeId);
    setHighlightedEdges(highlightEdges);
  }, [edges]);

  const hideNodeAndChildren = useCallback((parentId: string) => {
    const visitedNodes = new Set<string>();
    setHiddenNodes((prev) => {
      const newSet = new Set(prev);
      const toHide = new Set<string>();
      const traverse = (id: string) => {
        if (visitedNodes.has(id)) return;
        visitedNodes.add(id);
        edges.forEach((edge) => {
          if (edge.source === id && edge.target !== parentId) {
            toHide.add(edge.target);
            traverse(edge.target);
          }
        });
      };
      traverse(parentId);
      toHide.forEach((nodeId) => newSet.add(nodeId));
      return newSet;
    });
    setHiddenEdges((prev) => {
      const newSet = new Set(prev);
      edges.forEach((edge) => {
        if ((hiddenNodes.has(edge.source) || hiddenNodes.has(edge.target)) && edge.source !== parentId) {
          newSet.add(edge.id);
        }
      });
      return newSet;
    });
  }, [edges, hiddenNodes]);

  const showNodeAndChildren = (parentId: string) => {
    setHiddenNodes((prev) => {
      const newSet = new Set(prev);
      const toShow = new Set();
      edges.forEach((edge) => {
        if (edge.source === parentId) {
          toShow.add(edge.target);
        }
      });
      toShow.forEach((nodeId) => newSet.delete(String(nodeId)));
      return newSet;
    });

    setHiddenEdges((prev) => {
      const newSet = new Set(prev);
      edges.forEach((edge) => {
        if (edge.source === parentId) {
          newSet.delete(edge.id);
        }
      });
      return newSet;
    });
  };

  const handleSearch = (searchTerm: string) => {
    const matchingNodes = nodes.filter((n) => n.id.includes(searchTerm.toUpperCase()));
    const matchingNodeIds = matchingNodes.map((node) => node.id);
    setHighlightedNodeIds(matchingNodeIds);
    setCurrentIndex(0);

    if (matchingNodeIds.length > 0 && reactFlowInstanceRef.current) {
      const nodeToView = nodes.find(n => n.id === matchingNodeIds[0]);
      if (nodeToView) {
        reactFlowInstanceRef.current.fitView({
          nodes: [nodeToView],
          duration: 500,
          padding: 0.2
        });
      }
    } else {
      alert('Not Available');
    }
  };

  const handleTabChange = (tab: string) => {
    console.log('Tab changed:', tab);
    if (tab === 'settings') {
      setIsSettingsPanelOpen(true);
    } else if (tab === 'home') {
      // Check if there's data that might be discarded
      const hasData = jsonData && jsonData.length > 0;
      if (hasData) {
        setShowDiscardConfirm(true);
      } else {
        navigate('/custom_lineage_beta/home');
      }
    }
  };

  const handleConfirmDiscard = () => {
    setShowDiscardConfirm(false);
    localStorage.removeItem('jsonData');
    navigate('/custom_lineage_beta/home');
  };

  const handleCancelDiscard = () => {
    setShowDiscardConfirm(false);
  };

  const handleNext = () => {
    if (highlightedNodeIds.length === 0) return;
    const nextIndex = (currentIndex + 1) % highlightedNodeIds.length;
    const nextNodeId = highlightedNodeIds[nextIndex];
    const nextNode = nodes.find((node) => node.id === nextNodeId);
    if (nextNode && reactFlowInstanceRef.current) {
      reactFlowInstanceRef.current.fitView({
        nodes: [nextNode],
        duration: 500,
        padding: 0.2
      });
    }
    setCurrentIndex(nextIndex);
  };



  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw' }}>
      <Sidebar
        activeTab="lineage"
        onTabChange={handleTabChange}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={handleToggleSidebar}
        onShowSearch={() => setIsSearchBoxVisible(true)}
      />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {isSearchBoxVisible && (
          <div style={{
            position: 'fixed',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1000,
            background: isDarkMode ? '#1a1a1a' : 'white',
            padding: '10px',
            borderRadius: '8px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
            border: `1px solid ${isDarkMode ? '#2a2a2a' : '#e5e7eb'}`,
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <SearchBox onSearch={handleSearch} onNext={handleNext} />
            <button
              onClick={() => setIsSearchBoxVisible(false)}
              style={{
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                color: isDarkMode ? '#9ca3af' : '#6b7280',
                padding: '5px',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center'
              }}
              title="Close search"
            >
              ✕
            </button>
          </div>
        )}
        <SettingsPanel
          isOpen={isSettingsPanelOpen}
          onClose={() => setIsSettingsPanelOpen(false)}
          isDarkMode={isDarkMode}
          onThemeToggle={handleThemeToggle}
          sidebarWidth={isSidebarCollapsed ? 60 : 200}
          onExpandAll={handleExpandCollapseToggle}
          onCollapseAll={handleExpandCollapseToggle}
          onDownload={handleDownloadImage}
          showMiniMap={showMiniMap}
          onMiniMapToggle={setShowMiniMap}
          showControls={showControls}
          onControlsToggle={setShowControls}
          layoutDirection={layoutDirection}
          onLayoutDirectionChange={setLayoutDirection}
        />
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          onConnect={handleExpandCollapseToggle as OnConnect}
          onInit={(instance) => (reactFlowInstanceRef.current = instance)}
          nodesDraggable={true}
          nodesConnectable={false}
          elementsSelectable={false}
          selectNodesOnDrag={false}
          panOnDrag={true}
          panOnScroll={false}
          zoomOnScroll={true}
        >
          <Background />
          {showControls && <Controls />}
          {showMiniMap && <MiniMap />}
        </ReactFlow>
      </div>

      {/* Discard Confirmation Dialog */}
      {showDiscardConfirm && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: isDarkMode ? '#1f2937' : 'white',
            padding: '24px',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            maxWidth: '400px',
            width: '90%',
            border: isDarkMode ? '1px solid #374151' : 'none'
          }}>
            <h3 style={{ 
              margin: '0 0 16px 0', 
              color: isDarkMode ? '#f9fafb' : '#1f2937' 
            }}>
              Discard Changes?
            </h3>
            <p style={{ 
              margin: '0 0 24px 0', 
              color: isDarkMode ? '#d1d5db' : '#6b7280' 
            }}>
              Are you sure you want to go back to the home page? Your current data visualization will be lost.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button
                onClick={handleCancelDiscard}
                style={{
                  padding: '8px 16px',
                  border: isDarkMode ? '1px solid #4b5563' : '1px solid #d1d5db',
                  borderRadius: '4px',
                  backgroundColor: isDarkMode ? '#374151' : 'white',
                  color: isDarkMode ? '#f9fafb' : '#374151',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDiscard}
                style={{
                  padding: '8px 16px',
                  border: 'none',
                  borderRadius: '4px',
                  backgroundColor: '#ef4444',
                  color: 'white',
                  cursor: 'pointer'
                }}
              >
                Discard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}