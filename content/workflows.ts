/** Fictional walkthroughs. These examples never connect to a live application. */
export const workflows = [
  {
    sector: "Real estate",
    before: "A realtor retypes each buyer’s email into a customer list and has to remember who needs a reply.",
    message: "We’d like a two-bedroom condo near transit in Burnaby. Could we view a few on Saturday?",
    steps: [
      ["Read the inquiry", "Two bedrooms near transit", "The buyer wants a condo in Burnaby and prefers Saturday. Budget and move-in date are missing."],
      ["Prepare a record", "Draft CRM update", "Prepare a new buyer entry in the customer system (CRM) with the location, property type and viewing request. Leave unknown fields blank."],
      ["Draft a reply", "Ask for the missing details", "“I’ll check Saturday availability for two-bedroom condos near transit in Burnaby. What price range and move-in date should I use?”"],
      ["Get approval", "Realtor reviews both drafts", "The realtor checks the record, edits the reply and decides whether to send it. Suggest a Friday morning reminder if the buyer hasn’t replied."],
    ],
  },
  {
    sector: "Lead generation",
    before: "An agency dispatcher reads every web form, looks up a service area and calls providers one at a time.",
    message: "Water is leaking through our kitchen ceiling in North Bayview. Can a plumber come today?",
    steps: [
      ["Flag urgency", "Possible active leak", "Classify as plumbing and flag for immediate human attention. Alert the dispatcher while the remaining details are checked."],
      ["Check coverage", "North Bayview service area", "The service area is clear. A callback number and exact address are missing. Ask the dispatcher to confirm them."],
      ["Suggest a match", "Harbour Example Plumbing", "The fictional provider list shows local coverage and leak repair. Prepare a notification for the dispatcher to check availability and approve the match."],
      ["Track the outcome", "Awaiting confirmation", "Prepare a follow-up reminder for the dispatcher. Record who accepted the request and whether the customer was reached. Keep it open until confirmed."],
    ],
  },
  {
    sector: "International education",
    before: "A coordinator translates inquiries, checks the program list and tracks missing documents in separate notes.",
    message: "¿Qué documentos me faltan para el diploma de diseño de septiembre? Ya envié mi portafolio.",
    steps: [
      ["Identify the request", "Spanish · Application status", "The applicant asks what’s missing for the September design diploma. They say they sent their portfolio."],
      ["Check the list", "Transcript outstanding", "Compare the fictional program’s approved checklist with the file. The portfolio is on record. A transcript is still missing."],
      ["Draft in two languages", "Prepare a bilingual reply", "“Recibimos tu portafolio. Aún falta tu expediente académico.” / “We received your portfolio. We still need your transcript.”"],
      ["Ask the coordinator", "Verify before sending", "The coordinator checks the translation, requirements and deadline before approving the reply. Add the transcript to the outstanding list with a reminder before the due date."],
    ],
  },
] as const;
