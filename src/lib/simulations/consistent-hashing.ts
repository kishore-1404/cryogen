export interface RingNode {
  id: string;
  label: string;
}

export interface VirtualNode {
  id: string;
  nodeId: string;
  position: number; // 0..359 degrees
}

/** Deterministic FNV-1a 32-bit hash mapped to [0, 360). */
export function hashToRing(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0) % 360;
}

export function buildHashRing(nodes: RingNode[], virtualNodesPerNode: number): VirtualNode[] {
  const vnodes: VirtualNode[] = [];
  for (const node of nodes) {
    for (let v = 0; v < virtualNodesPerNode; v++) {
      const key = `${node.id}#v${v}`;
      vnodes.push({
        id: key,
        nodeId: node.id,
        position: hashToRing(key),
      });
    }
  }
  return vnodes.sort((a, b) => a.position - b.position || a.id.localeCompare(b.id));
}

export function routeKeyOnRing(
  key: string,
  vnodes: VirtualNode[],
): { keyPosition: number; targetNodeId: string | null; targetVnode: VirtualNode | null } {
  const keyPosition = hashToRing(key);
  if (vnodes.length === 0) {
    return { keyPosition, targetNodeId: null, targetVnode: null };
  }
  const hit = vnodes.find((v) => v.position >= keyPosition) ?? vnodes[0] ?? null;
  return {
    keyPosition,
    targetNodeId: hit ? hit.nodeId : null,
    targetVnode: hit,
  };
}
