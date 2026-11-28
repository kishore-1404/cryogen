import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";

/** Interactive Base UI Dialog demonstration for the Design System Laboratory. */
export function LabDialogExample() {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button type="button" variant="secondary" size="sm">
            <Info className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Inspect Token Spec</span>
          </Button>
        }
      />
      <DialogContent
        title="Cobalt & Paper Token Contract"
        description="Semantic tokens adapt automatically between Paper (light) and Cobalt Night (dark)."
      >
        <div className="space-y-3 font-mono text-xs text-fg-muted">
          <p>
            Use <code className="text-fg">--viz-active</code>,{" "}
            <code className="text-fg">--viz-success</code>,{" "}
            <code className="text-fg">--viz-waiting</code>, and{" "}
            <code className="text-fg">--viz-failure</code> for semantic states.
          </p>
          <div className="flex justify-end">
            <DialogClose
              render={
                <Button type="button" variant="primary" size="sm">
                  Close
                </Button>
              }
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
