export type JobStatus = "pending" | "claimed" | "completed";

export interface QueueJob {
  id: string;
  payload: string;
  status: JobStatus;
  claimedBy: string | null;
  leaseExpiresAt: number | null;
  attempts: number;
}

export interface JobQueueState {
  now: number;
  leaseDuration: number;
  jobs: QueueJob[];
}

export function createJobQueue(leaseDuration = 4): JobQueueState {
  return {
    now: 0,
    leaseDuration,
    jobs: [
      {
        id: "job-1",
        payload: "invoice:1042",
        status: "pending",
        claimedBy: null,
        leaseExpiresAt: null,
        attempts: 0,
      },
      {
        id: "job-2",
        payload: "email:welcome",
        status: "pending",
        claimedBy: null,
        leaseExpiresAt: null,
        attempts: 0,
      },
      {
        id: "job-3",
        payload: "index:article",
        status: "pending",
        claimedBy: null,
        leaseExpiresAt: null,
        attempts: 0,
      },
    ],
  };
}

export function claimNextJob(state: JobQueueState, workerId: string): JobQueueState {
  const idx = state.jobs.findIndex((j) => j.status === "pending");
  if (idx === -1) return state;
  const jobs = state.jobs.map((j, i) =>
    i === idx
      ? {
          ...j,
          status: "claimed" as const,
          claimedBy: workerId,
          leaseExpiresAt: state.now + state.leaseDuration,
          attempts: j.attempts + 1,
        }
      : j,
  );
  return { ...state, jobs };
}

export function completeJob(state: JobQueueState, jobId: string, workerId: string): JobQueueState {
  return {
    ...state,
    jobs: state.jobs.map((j) =>
      j.id === jobId && j.status === "claimed" && j.claimedBy === workerId
        ? { ...j, status: "completed" as const, leaseExpiresAt: null }
        : j,
    ),
  };
}

export function advanceQueueClock(state: JobQueueState, ticks = 1): JobQueueState {
  const nextNow = state.now + ticks;
  return {
    ...state,
    now: nextNow,
    jobs: state.jobs.map((j) =>
      j.status === "claimed" && j.leaseExpiresAt !== null && nextNow >= j.leaseExpiresAt
        ? { ...j, status: "pending" as const, claimedBy: null, leaseExpiresAt: null }
        : j,
    ),
  };
}
