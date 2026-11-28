export interface BTreeNode {
  id: string;
  keys: number[];
  children: BTreeNode[];
  leaf: boolean;
}

export interface BTreeState {
  minDegree: number;
  root: BTreeNode;
  nextNodeId: number;
}

function makeNode(
  id: string,
  leaf: boolean,
  keys: number[] = [],
  children: BTreeNode[] = [],
): BTreeNode {
  return { id, leaf, keys: [...keys], children: [...children] };
}

function cloneNode(node: BTreeNode): BTreeNode {
  return {
    id: node.id,
    leaf: node.leaf,
    keys: [...node.keys],
    children: node.children.map(cloneNode),
  };
}

export function createBTree(minDegree = 2): BTreeState {
  return {
    minDegree,
    root: makeNode("n-1", true),
    nextNodeId: 2,
  };
}

/** Insert a key into the B-tree, returning a new immutable BTreeState. */
export function insertBTreeKey(state: BTreeState, key: number): BTreeState {
  const t = state.minDegree;
  const maxKeys = 2 * t - 1;
  let nextId = state.nextNodeId;
  const allocId = () => `n-${nextId++}`;

  const root = cloneNode(state.root);

  const splitChild = (parent: BTreeNode, index: number) => {
    const full = parent.children[index];
    if (!full) return;
    const midIndex = t - 1;
    const median = full.keys[midIndex];
    if (median === undefined) return;

    const right = makeNode(
      allocId(),
      full.leaf,
      full.keys.slice(t),
      full.leaf ? [] : full.children.slice(t),
    );
    full.keys = full.keys.slice(0, midIndex);
    if (!full.leaf) {
      full.children = full.children.slice(0, t);
    }

    parent.children.splice(index + 1, 0, right);
    parent.keys.splice(index, 0, median);
  };

  const insertNonFull = (node: BTreeNode, k: number) => {
    let i = node.keys.length - 1;
    if (node.leaf) {
      if (node.keys.includes(k)) return;
      while (i >= 0 && (node.keys[i] ?? 0) > k) {
        i--;
      }
      node.keys.splice(i + 1, 0, k);
      return;
    }

    while (i >= 0 && (node.keys[i] ?? 0) > k) {
      i--;
    }
    if (node.keys[i] === k) return;
    i++;

    const child = node.children[i];
    if (!child) return;
    if (child.keys.length === maxKeys) {
      splitChild(node, i);
      if ((node.keys[i] ?? 0) < k) {
        i++;
      } else if (node.keys[i] === k) {
        return;
      }
    }
    const target = node.children[i];
    if (target) insertNonFull(target, k);
  };

  if (root.keys.length === maxKeys) {
    const newRoot = makeNode(allocId(), false, [], [root]);
    splitChild(newRoot, 0);
    insertNonFull(newRoot, key);
    return { minDegree: t, root: newRoot, nextNodeId: nextId };
  }

  insertNonFull(root, key);
  return { minDegree: t, root, nextNodeId: nextId };
}

/** Collect all keys in-order to verify sorted B-tree invariant. */
export function collectBTreeKeys(node: BTreeNode): number[] {
  const result: number[] = [];
  for (let i = 0; i < node.keys.length; i++) {
    const child = node.children[i];
    if (child) result.push(...collectBTreeKeys(child));
    const k = node.keys[i];
    if (k !== undefined) result.push(k);
  }
  const last = node.children[node.keys.length];
  if (last) result.push(...collectBTreeKeys(last));
  return result;
}

/** Return leaf depths to verify all leaves sit at identical depth. */
export function collectLeafDepths(node: BTreeNode, depth = 0): number[] {
  if (node.leaf) return [depth];
  return node.children.flatMap((c) => collectLeafDepths(c, depth + 1));
}
