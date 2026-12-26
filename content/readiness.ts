export const dimensions = [
  {
    name: "Business processes and objectives",
    questions: [
      "Can you name one recurring task and the business result you want to improve?",
      "Have you mapped who handles a routine case and an exception?",
      "Have you measured current effort, delays or errors?",
      "Is there a cost limit and a clear reason to continue or stop a pilot?",
    ],
    action: "Time one routine case and one exception. Write down who decides whether a change is worthwhile.",
  },
  {
    name: "Technology and integration",
    questions: [
      "Do you know which applications and accounts the task depends on?",
      "Have you checked whether an existing feature could solve the problem?",
      "Can you move a test record between the tools without retyping it?",
      "Can you test a change separately from live work?",
    ],
    action: "List the tools and test an export with invented records before connecting applications.",
  },
  {
    name: "Data and information quality",
    questions: [
      "Can staff identify the current, authoritative source for each required fact?",
      "Are important dates, units and field names consistent?",
      "Can you detect incomplete, stale or duplicate records?",
      "Do you have realistic fictional examples with known correct answers?",
    ],
    action: "Prepare a small reference set with expected answers, a duplicate and a missing field.",
  },
  {
    name: "People and operational readiness",
    questions: [
      "Has a named operator agreed to check results with a trained alternate?",
      "Do staff have time to review and correct outputs before use?",
      "Will someone notice a missed run and know whom to alert?",
      "Have you practised pausing the system and recovering the previous process?",
    ],
    action: "Name a reviewer and an alternate. Rehearse a missed run, a pause and a return to manual work.",
  },
  {
    name: "Privacy, governance and risk",
    questions: [
      "Have you identified information that must stay out of the tool?",
      "Have you checked where data goes, how long it stays and how to remove it?",
      "Can you restrict permissions and withdraw access when roles change?",
      "Must a person approve consequential actions, with a record of the decision?",
    ],
    action: "Map data access and retention, test revocation and require approval before any consequential action.",
  },
] as const;

export const responses = ["No or unsure", "Partly", "Yes"];
export const method = "No or unsure scores 0, partly scores 1 and yes scores 2. Each area has 8 possible points. Scores of 0–3 need groundwork, 4–5 need practice and 6–8 indicate a strength. A zero or fewer than 6 points in either people and operations or privacy and governance blocks a live pilot. Otherwise, a supervised pilot needs 30 of 40 points and at least 4 in every area. Below 20, start with the basics. Other profiles should practise offline.";
export const disclaimer = "This informal self-assessment has no scientific validation and provides no compliance certification.";
