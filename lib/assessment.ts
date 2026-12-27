import type { frequency, questions } from "../content/assessment";

type Question = typeof questions[number];
export type Answers = { [Q in Question as Q["key"]]: (keyof Q["choices"] & string)[] };
export type Task = Exclude<Answers["tasks"][number], "none">;
export type Frequencies = Partial<Record<Task, keyof typeof frequency>>;

type Idea = {
  id: Task;
  title: string;
  action: string;
  benefit: string;
  sample: string;
  approval: string;
  related: Task[];
  goals: Answers["goal"];
  tools: Answers["tools"];
  sectors: Answers["industry"];
  exposure: "lower" | "higher";
};

const ideas: Idea[] = [
  {
    id: "email", title: "Prepare an inbox shortlist",
    benefit: "A short queue can surface time-sensitive messages before they get buried.",
    sample: "one straightforward inquiry and one with a missing date",
    action: "Group incoming requests by topic and draft a reply using an approved template. Mark missing details as questions.",
    approval: "The sender checks the recipient, facts and tone before sending.",
    related: ["leads", "support", "scheduling", "documents"], goals: ["speed", "time"],
    tools: ["mail"], sectors: ["professional", "property"], exposure: "higher",
  },
  {
    id: "leads", title: "Organize lead follow-up",
    benefit: "An owner and a due date make it easier to spot a missed follow-up.",
    sample: "a complete inquiry and a duplicate with a missing phone number",
    action: "Turn an inquiry into a draft customer record. Flag missing details and suggest the next follow-up date.",
    approval: "A person verifies the lead, assignment and message. Never reject an inquiry automatically.",
    related: ["email", "support", "scheduling"], goals: ["sales", "speed"],
    tools: ["crm", "forms"], sectors: ["property", "leads", "trades"], exposure: "higher",
  },
  {
    id: "support", title: "Draft answers to recurring questions",
    benefit: "An approved response gives staff a consistent starting point for repeat questions.",
    sample: "a common question and a request outside the policy",
    action: "Match a question to an approved answer and include a source link. Route exceptions to the right colleague.",
    approval: "A staff member checks the source and approves each response.",
    related: ["email", "knowledge", "leads", "training"], goals: ["speed", "accuracy"],
    tools: ["forms", "files"], sectors: ["trades", "education", "nonprofit"], exposure: "higher",
  },
  {
    id: "documents", title: "Check application documents",
    benefit: "Finding missing items at intake can prevent a second round of document requests.",
    sample: "a complete sample file and one with an expired document",
    action: "Compare a sample file with an approved checklist and draft a list of missing or inconsistent items.",
    approval: "A reviewer confirms every gap and makes all eligibility decisions.",
    related: ["reports", "knowledge", "projects", "email"], goals: ["accuracy", "time"],
    tools: ["files", "forms", "custom"], sectors: ["education", "professional", "property"], exposure: "higher",
  },
  {
    id: "knowledge", title: "Make approved answers easier to find",
    benefit: "A visible source lets staff verify an answer without waiting for a colleague.",
    sample: "a question with a published answer and one with conflicting sources",
    action: "Index a small set of current instructions. Show the source passage for each answer and flag gaps.",
    approval: "A subject expert approves the source list and checks answers for exceptions.",
    related: ["training", "support", "documents", "reports"], goals: ["learning", "accuracy"],
    tools: ["files"], sectors: ["professional", "nonprofit"], exposure: "lower",
  },
  {
    id: "reports", title: "Assemble a draft report",
    benefit: "Reconciling totals early can catch errors before a report goes out.",
    sample: "a balanced sample report and one with a duplicate row",
    action: "Bring matching fields into a reusable report and flag missing rows or totals that disagree.",
    approval: "The report owner reconciles figures against the originals before sharing.",
    related: ["documents", "projects", "leads"], goals: ["accuracy", "time"],
    tools: ["sheets", "custom", "crm"], sectors: ["leads", "nonprofit"], exposure: "higher",
  },
  {
    id: "scheduling", title: "Prepare a scheduling checklist",
    benefit: "A conflict check can catch overlapping commitments before anyone confirms a time.",
    sample: "an open appointment and one that conflicts with another booking",
    action: "Collect availability in one place, flag conflicts and prepare a reminder for any unconfirmed times.",
    approval: "The organizer confirms availability before changing a booking or sending a reminder.",
    related: ["projects", "email", "leads"], goals: ["deadlines", "time"],
    tools: ["mail", "tasks"], sectors: ["property", "sports", "trades"], exposure: "lower",
  },
  {
    id: "projects", title: "Track outstanding work",
    benefit: "A shared list makes it easier to catch a deadline that has no owner.",
    sample: "a routine milestone and one with a delayed prerequisite",
    action: "Build a review list of upcoming dates, missing owners and overdue steps using simple reminder rules.",
    approval: "The person responsible confirms deadlines and approves any reassignment.",
    related: ["scheduling", "documents", "reports", "training"], goals: ["deadlines", "sales"],
    tools: ["tasks", "sheets", "crm"], sectors: ["education", "sports", "leads"], exposure: "lower",
  },
  {
    id: "training", title: "Adapt an onboarding checklist",
    benefit: "A short exercise can reveal which instruction needs another explanation.",
    sample: "a completed practice task and one with a missed step",
    action: "Turn a procedure into short practice tasks. Use feedback to suggest the next exercise.",
    approval: "A supervisor checks the material and assesses readiness in person.",
    related: ["knowledge", "projects", "support"], goals: ["learning"],
    tools: ["files", "tasks"], sectors: ["education", "sports", "nonprofit"], exposure: "lower",
  },
];

const roleEvidence: Record<Task, [input: string, measure: string]> = {
  email: ["A fictional inbox and approved replies", "Urgent messages missed by closing time"],
  leads: ["Sample inquiries and the team roster", "Inquiries without an owner at closing time"],
  support: ["A customer question and current policy", "Drafts needing factual corrections"],
  documents: ["A sample application and checklist", "Missing items overlooked on the first pass"],
  knowledge: ["A staff question and the current handbook", "Answers without a valid source"],
  reports: ["A sample export and last week’s report template", "Incorrect totals at review"],
  scheduling: ["Sample availability and appointment requests", "Conflicts left in the proposed schedule"],
  projects: ["A list of open tasks and due dates", "Overdue tasks missed at review"],
  training: ["An approved procedure and practice examples", "Steps a trainee misses in a practice run"],
};

export function roleCard(task: Task) {
  const [input, measure] = roleEvidence[task];
  const { title, action, approval } = ideas.find(item => item.id === task)!;
  return { title, input, action, approval, measure };
}

export function toggleTask(tasks: Task[], task: Task) {
  if (tasks.includes(task)) return tasks.filter(item => item !== task);
  return tasks.length < 3 ? [...tasks, task] : tasks;
}

const simpleIdeas = [
  ["Observe one working week", "Note repeated steps and rough time spent without recording case details.", "The person doing the work confirms which steps recur."],
  ["Simplify a checklist", "Remove one duplicate step or add a missing question to an existing template.", "The process owner checks that required steps remain."],
  ["Use an existing reminder", "Try one recurring calendar reminder to review open items. Leave other systems disconnected.", "Check each item yourself before taking action."],
];

export function recommend(answers: Answers, frequencies: Frequencies) {
  const { tasks, tools, goal: [goal], hours: [hours], industry: [sector], review: [review] } = answers;
  const cautious = review !== "routine";
  const minimal = hours === "minimal" || tasks.includes("none");
  const burden = { minimal: 0, some: 1, moderate: 2, high: 3 }[hours];
  const ranked = ideas.map(idea => {
    const direct = tasks.includes(idea.id);
    const related = idea.related.some(task => tasks.includes(task));
    const cadence = frequencies[idea.id] ?? "weekly";
    const tool = idea.tools.find(tool => tools.includes(tool));
    const aligned = idea.goals.includes(goal);
    const exposure = idea.exposure === "higher";
    const score = (direct ? 10 + burden + { occasional: 0, weekly: 2, daily: 4 }[cadence] : related ? 4 : 0)
      + (aligned ? 4 : 0) + (tool ? 2 : 0) + (idea.sectors.includes(sector) ? 1 : 0)
      - (cautious && exposure ? 3 : 0);
    const complexity = cautious && exposure ? "Higher" : !tool || exposure || cautious ? "Moderate" : "Lower";
    return { ...idea, score, direct, related, tool, complexity };
  }).filter(item => item.direct || item.related).sort((a, b) => b.score - a.score);

  const opportunities = minimal
    ? simpleIdeas.map(([title, action, approval]) => ({
        title, action, approval, tool: undefined, complexity: "Lower", reason: "A small amount of recurring work favours a manual change using existing tools.",
      }))
    : ranked.slice(0, Math.min(5, Math.max(3, tasks.length))).map(item => {
        const fit = item.direct ? "" : "Related opportunity · ";
        const reason = fit + item.benefit + (item.tool ? "" : " Check software compatibility first.");
        return { ...item, reason };
      });

  const manual = ["sensitive", "impact"].includes(review) || tasks.every(task => task !== "none" && frequencies[task] === "occasional");
  const guardrail = cautious
    ? "Additional review required. Use only fictional examples. Before using real information, confirm permissions, data handling and retention with the responsible person. Keep all consequential decisions with a human reviewer."
    : "Start with fictional examples. Confirm permissions and keep a person in charge of decisions and outgoing messages.";
  const pilot = minimal
    ? "Hold off on buying automation. Try one checklist change for a week and check whether the problem still warrants attention."
    : manual ? "Keep this work manual for now. Review one case with the person responsible and test a simple rule or checklist with fictional information before considering AI."
    : `Try “${opportunities[0].title}” with two fictional cases. Use ${ranked[0].sample}. ${answers.adoption[0] === "connected" || answers.adoption[0] === "regular"
      ? "Compare the drafts with your current approach in a separate test." : "Start manually with a template before connecting any tools."}`;
  const next = `${answers.size[0] === "solo" ? "Review the work yourself" : "Name one team member to review the trial"}. Compare time, errors and corrections with the current process. Stop if a critical error slips through. Decide whether to keep, change or drop the trial.`;
  return { minimal, cautious, opportunities, guardrail, pilot, next };
}
