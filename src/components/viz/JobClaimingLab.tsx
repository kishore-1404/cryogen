import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Demo } from "@/components/viz/Demo";
import { StateIndicator } from "@/components/viz/StateIndicator";
import {
  advanceQueueClock,
  claimNextJob,
  completeJob,
  createJobQueue,
} from "@/lib/simulations/job-queue";

/** Interactive concurrent worker job claiming & visibility-lease expiration lab. */
export function JobClaimingLab() {
  const [queue, setQueue] = useState(() => createJobQueue(4));

  return (
    <Demo
      title="Concurrent Job Claiming & Lease Timeouts"
      caption="Workers claim pending jobs with a 4-tick visibility lease. Advance the clock to watch stalled workers lose expired leases back to the queue."
      onReset={() => setQueue(createJobQueue(4))}
      statusText={`Logical clock: t=${queue.now} | Pending: ${queue.jobs.filter((j) => j.status === "pending").length} | Claimed: ${queue.jobs.filter((j) => j.status === "claimed").length} | Completed: ${queue.jobs.filter((j) => j.status === "completed").length}`}
      controls={
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() => setQueue((q) => claimNextJob(q, "worker-A"))}
          >
            Worker A Claim
          </Button>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            onClick={() => setQueue((q) => claimNextJob(q, "worker-B"))}
          >
            Worker B Claim
          </Button>
          <Button
            type="button"
            size="sm"
            variant="primary"
            onClick={() => setQueue((q) => advanceQueueClock(q, 2))}
          >
            Advance Clock (+2)
          </Button>
        </div>
      }
    >
      <div className="space-y-2 font-mono text-xs">
        {queue.jobs.map((job) => (
          <div
            key={job.id}
            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-bg px-3 py-2"
          >
            <div className="flex items-center gap-2.5">
              <span className="font-semibold text-fg">{job.id}</span>
              <span className="text-fg-muted">{job.payload}</span>
              <span className="text-[11px] text-fg-muted">attempts={job.attempts}</span>
            </div>
            <div className="flex items-center gap-2">
              {job.status === "claimed" && job.claimedBy && (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={() => setQueue((q) => completeJob(q, job.id, job.claimedBy ?? ""))}
                >
                  Complete ({job.claimedBy})
                </Button>
              )}
              <StateIndicator
                tone={
                  job.status === "completed"
                    ? "success"
                    : job.status === "claimed"
                      ? "waiting"
                      : "active"
                }
                label={
                  job.status === "claimed"
                    ? `${job.claimedBy} (exp t=${job.leaseExpiresAt})`
                    : job.status.toUpperCase()
                }
              />
            </div>
          </div>
        ))}
      </div>
    </Demo>
  );
}
