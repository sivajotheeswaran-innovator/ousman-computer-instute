export interface NodePoint {
  id: number;
  cluster: number; // 0: Hero, 1: WhyUs, 2: Courses, 3: Portal, 4: Reviews, 5: Enroll
  position: [number, number, number];
  baseSize: number;
}

export interface EdgeConnection {
  from: number;
  to: number;
  cluster: number;
}

// Generate structured 3D network nodes corresponding to sections
export function generateNetworkData() {
  const nodes: NodePoint[] = [];
  const edges: EdgeConnection[] = [];

  // Cluster center coordinates in 3D space
  const clusterCenters: [number, number, number][] = [
    [0, 1.2, -1],      // Cluster 0: Hero (Center top)
    [3.5, 0.5, -2],    // Cluster 1: Why Us (Right side)
    [-3.8, -0.8, -2.5],// Cluster 2: Courses (Left side)
    [3.2, -2.2, -2],   // Cluster 3: Student Portal (Right bottom)
    [-3.2, -3.8, -2.5],// Cluster 4: Reviews (Left lower)
    [0, -5.2, -1.5]    // Cluster 5: Enroll Form (Center bottom)
  ];

  let idCounter = 0;

  clusterCenters.forEach((center, clusterIdx) => {
    const nodeCount = 12; // 12 nodes per cluster
    const clusterNodeIds: number[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = 0.6 + (i % 3) * 0.45;
      const spreadX = Math.cos(angle) * radius + (Math.random() - 0.5) * 0.4;
      const spreadY = Math.sin(angle) * radius * 0.8 + (Math.random() - 0.5) * 0.4;
      const spreadZ = (Math.random() - 0.5) * 0.8;

      const posX = center[0] + spreadX;
      const posY = center[1] + spreadY;
      const posZ = center[2] + spreadZ;

      const nodeId = idCounter++;
      clusterNodeIds.push(nodeId);

      nodes.push({
        id: nodeId,
        cluster: clusterIdx,
        position: [posX, posY, posZ],
        baseSize: i === 0 ? 0.22 : (i % 2 === 0 ? 0.14 : 0.09)
      });
    }

    // Connect nodes within cluster (ring & cross connections)
    for (let i = 0; i < clusterNodeIds.length; i++) {
      const from = clusterNodeIds[i];
      const to = clusterNodeIds[(i + 1) % clusterNodeIds.length];
      edges.push({ from, to, cluster: clusterIdx });

      // Add cross connection for circuit look
      if (i % 3 === 0) {
        const crossTo = clusterNodeIds[(i + 4) % clusterNodeIds.length];
        edges.push({ from, to: crossTo, cluster: clusterIdx });
      }
    }
  });

  // Inter-cluster trunk lines (connecting cluster 0->1, 1->2, 2->3, etc.)
  for (let c = 0; c < clusterCenters.length - 1; c++) {
    const fromClusterFirstNode = c * 12;
    const toClusterFirstNode = (c + 1) * 12;
    edges.push({ from: fromClusterFirstNode, to: toClusterFirstNode, cluster: -1 });
    edges.push({ from: fromClusterFirstNode + 3, to: toClusterFirstNode + 6, cluster: -1 });
  }

  return { nodes, edges };
}
