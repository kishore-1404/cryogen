import { motion } from "motion/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Demo } from "@/components/viz/Demo";
import { CRYOGEN_SPRING } from "@/lib/motion";
import { type BTreeNode, createBTree, insertBTreeKey } from "@/lib/simulations/btree";

const PRESET_KEYS = [10, 20, 5, 6, 12, 30, 7, 17, 25, 40, 2, 15];

function NodeBox({ node, depth }: { node: BTreeNode; depth: number }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <motion.div
        layoutId={node.id}
        transition={CRYOGEN_SPRING}
        className="inline-flex items-center gap-1 rounded-lg border border-primary/50 bg-bg px-2.5 py-1.5 font-mono text-xs font-semibold text-fg shadow-xs"
      >
        {node.keys.map((k) => (
          <span
            key={k}
            className="rounded border border-border bg-surface px-2 py-0.5 tabular-nums"
          >
            {k}
          </span>
        ))}
      </motion.div>
      {node.children.length > 0 && (
        <div className="flex flex-wrap justify-center gap-3 border-t border-dashed border-border pt-3">
          {node.children.map((child) => (
            <NodeBox key={child.id} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

/** Interactive B-Tree (t=2, 2-3-4 tree) insertion and node-splitting visualizer. */
export function BTreeLab() {
  const [tree, setTree] = useState(() => {
    let t = createBTree(2);
    for (const k of [10, 20, 5]) t = insertBTreeKey(t, k);
    return t;
  });
  const [cursor, setCursor] = useState(3);

  const nextKey = PRESET_KEYS[cursor];

  const handleInsertNext = () => {
    if (nextKey === undefined) return;
    setTree((prev) => insertBTreeKey(prev, nextKey));
    setCursor((c) => c + 1);
  };

  const handleReset = () => {
    let t = createBTree(2);
    for (const k of [10, 20, 5]) t = insertBTreeKey(t, k);
    setTree(t);
    setCursor(3);
  };

  return (
    <Demo
      title="B-Tree Insertion & Node Splitting (t = 2)"
      caption="Insert keys sequentially to observe median promotion and balanced leaf depth preservation."
      onReset={handleReset}
      statusText={
        nextKey !== undefined
          ? `Inserted ${cursor} keys. Next key ready: ${nextKey}`
          : "All 12 preset keys inserted."
      }
      controls={
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-fg-muted">
            <span>Queue:</span>
            {PRESET_KEYS.slice(cursor, cursor + 5).map((k) => (
              <span
                key={k}
                className="rounded border border-border bg-surface px-1.5 py-0.5 tabular-nums"
              >
                {k}
              </span>
            ))}
          </div>
          <Button
            type="button"
            variant="primary"
            size="sm"
            disabled={nextKey === undefined}
            onClick={handleInsertNext}
          >
            {nextKey !== undefined ? `Insert ${nextKey}` : "Complete"}
          </Button>
        </div>
      }
    >
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable region must be keyboard focusable */}
      <section tabIndex={0} aria-label="B-Tree diagram" className="overflow-x-auto py-2">
        <div className="min-w-[280px] flex justify-center">
          <NodeBox node={tree.root} depth={0} />
        </div>
      </section>
    </Demo>
  );
}
