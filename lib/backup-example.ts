type Report = { copy?: "Success"; restore?: "Passed" | "Failed" };

export const examples = {
  routine: { label: "Routine run", report: { copy: "Success", restore: "Passed" } },
  failed: { label: "Failed restore", report: { copy: "Success", restore: "Failed" } },
  missing: { label: "Missing report", report: null },
} as const;

export function checkBackup(report?: Report | null) {
  if (report?.restore === "Failed") return {
    status: "Unresolved",
    summary: "The test restore failed. A copy alone cannot establish recovery.",
    decision: "Keep the incident open. Escalate the fault for investigation.",
    next: "Request a fresh restore test and inspect the recovered files before closing the incident.",
  };
  if (report?.copy !== "Success" || report.restore !== "Passed") return {
    status: "Unknown",
    summary: "Evidence is missing. I can’t confirm the backup or its recovery.",
    decision: "Escalate the gap to the operator. Leave the check open.",
    next: "Request the original report and matching restore evidence. Until both arrive, the result stays unknown.",
  };
  return {
    status: "Checks passed",
    summary: "The sample records a successful copy and a passing test restore.",
    decision: "Accept this check for the sample only. Keep the next scheduled review.",
    next: "Compare the list of files tested with the files we expected to protect.",
  };
}

type Scenario = keyof typeof examples;
export const initialRun = { scenario: "routine" as Scenario, revealed: false };

export function updateRun(state: typeof initialRun, action: Scenario | "reset" | "reveal") {
  if (action === "reset") return initialRun;
  if (action === "reveal") return { ...state, revealed: true };
  return { scenario: action, revealed: false };
}
