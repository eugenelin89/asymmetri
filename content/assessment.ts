export const questions = [
  {
    key: "industry", title: "What kind of work do you do?",
    hint: "Choose the closest match.", multi: false,
    choices: {
      professional: "Professional services", property: "Real estate", leads: "Marketing or lead generation",
      education: "Education or student services", sports: "Sports organization", nonprofit: "Nonprofit",
      trades: "Trades or local services", other: "Another type of business",
    },
  },
  {
    key: "size", title: "How many people work in your organization?",
    hint: "Include yourself.", multi: false,
    choices: { solo: "Just me", small: "2 to 10", team: "11 to 50", mid: "51 to 250", large: "More than 250" },
  },
  {
    key: "tasks", title: "Which tasks take up your time?",
    hint: "Choose all that apply. Include work shared across your team.", multi: true,
    choices: {
      email: "Sorting email and drafting replies", leads: "Qualifying leads and following up",
      support: "Answering customer questions", documents: "Checking documents and applications",
      knowledge: "Finding information across tools", reports: "Preparing reports and copying data",
      scheduling: "Booking and rescheduling", projects: "Coordinating projects and deadlines",
      training: "Training and onboarding staff", none: "Very little repetitive work",
    },
  },
  {
    key: "tools", title: "What software do you use now?",
    hint: "Choose all that apply. No account access is needed.", multi: true,
    choices: {
      mail: "Email and calendars", sheets: "Spreadsheets", crm: "Customer records (CRM)",
      files: "Shared files or knowledge base", tasks: "Task or project management",
      forms: "Online forms or help desk", custom: "Industry-specific software", none: "Paper, other or unsure",
    },
  },
  {
    key: "hours", title: "How much time goes into this work?",
    hint: "Estimate the combined hours in a typical week across everyone involved.", multi: false,
    choices: { minimal: "Less than 2 hours", some: "2 to 5 hours", moderate: "6 to 10 hours", high: "More than 10 hours" },
  },
  {
    key: "adoption", title: "How do you use AI today?",
    hint: "Choose the description that fits your day-to-day work.", multi: false,
    choices: { new: "We haven’t used it", trial: "Occasional experiments", regular: "Regular help with individual tasks", connected: "Part of a shared workflow" },
  },
  {
    key: "goal", title: "Which improvement matters most?",
    hint: "Choose one priority for a first trial.", multi: false,
    choices: {
      speed: "Reply to customers sooner", sales: "Follow up on more leads", accuracy: "Reduce errors and rework",
      time: "Spend less time on administration", deadlines: "Stay ahead of deadlines", learning: "Help staff find answers and learn",
    },
  },
  {
    key: "review", title: "What needs extra care?",
    hint: "Choose the highest level that applies. Keep specific details private.", multi: false,
    choices: {
      routine: "Routine, non-sensitive information only", approval: "A person must approve actions or messages",
      sensitive: "Personal, financial or confidential information", impact: "Decisions affecting people’s access, eligibility or opportunities",
      unsure: "I’m unsure about the data or approvals",
    },
  },
] as const;

export const frequency = { occasional: "Less than weekly", weekly: "Weekly", daily: "Most days" } as const;
