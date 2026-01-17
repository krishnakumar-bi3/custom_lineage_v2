import type { Node, Edge } from '@xyflow/react';

// Define possible node types
type NodeType = 'TABLE' | 'VIEW' | 'POWER BI DATASET' | 'POWER BI REPORT';

// Define types for nodes and edges
interface Child {
  isStage: number;
  name: string;
  type: NodeType;
}

interface Parent {
  isStage: number;
  name: string;
  type: NodeType;
}

interface InputData {
  child?: Child[];
  childNames?: string;
  depdOrder: number;
  isStage: number;
  name: string;
  parent?: Parent[];
  parentNames?: string;
  type: NodeType;
}

// Function to parse the JSON and return nodes and edges
export const parseJsonData = (data: InputData[]): { nodes: Node[], edges: Edge[] } => {
  const nodes: Node[] = [];
  const edges: Edge[] = [];

  // Create a map to keep track of node IDs
  const nodeMap = new Map<string, boolean>();

  data.forEach((item) => {
    // Ensure child and parent arrays are initialized
    const children = item.child || [];
    const parents = item.parent || [];

    // Create the parent node - NO backgroundColor in style
    if (!nodeMap.has(item.name)) {
      nodes.push({
        id: item.name,
        type: 'custom',
        data: { 
          label: item.name, 
          expanded: true,
          type: item.type,
          hasDependencies: children.length > 0,
          onToggleExpand: () => {},
          onNodeClick: () => {},
        },
        position: { x: 0, y: 0 },
        style: { 
          // Removed backgroundColor - handled by CSS
          borderRadius: '10px',
          padding: '8px',
        },
      });
      nodeMap.set(item.name, true);
    }

    // Create child nodes and edges
    children.forEach((child) => {
      if (!nodeMap.has(child.name)) {
        nodes.push({
          id: child.name,
          type: 'custom',
          data: { 
            label: child.name, 
            expanded: true,
            type: child.type,
            hasDependencies: false,
            onToggleExpand: () => {},
            onNodeClick: () => {},
          },
          position: { x: 0, y: 0 },
          style: { 
            // Removed backgroundColor - handled by CSS
            borderRadius: '10px',
            padding: '8px',
          },
        });
        nodeMap.set(child.name, true);
      }
      edges.push({
        id: `${item.name}->${child.name}`,
        type: 'custom',
        source: item.name,
        target: child.name,
      });
    });

    // Create parent edges
    parents.forEach((parent) => {
      if (!nodeMap.has(parent.name)) {
        nodes.push({
          id: parent.name,
          type: 'custom',
          data: { 
            label: parent.name, 
            expanded: true,
            type: parent.type,
            hasDependencies: false,
            onToggleExpand: () => {},
            onNodeClick: () => {},
          },
          position: { x: 0, y: 0 },
          style: { 
            // Removed backgroundColor - handled by CSS
            borderRadius: '10px',
            padding: '8px',
          },
        });
        nodeMap.set(parent.name, true);
      }
      edges.push({
        id: `${parent.name}->${item.name}`,
        type: 'custom',
        source: parent.name,
        target: item.name,
      });
    });
  });

  return { nodes, edges };
};