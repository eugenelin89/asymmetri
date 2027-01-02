import { asymmetriOne } from "./asymmetri-one";
import { publishedOnly, type Article } from "@/lib/insights";

// Add approved, dated articles here. Private drafts live outside the checkout.
const catalogue: Article[] = [
  ...asymmetriOne,
  {
    "status": "published",
    "slug": "n8n-or-python",
    "title": "Do You Really Need n8n When AI Can Write Python?",
    "description": "A missing Friday report is a good way to decide between a visual workflow, a script and a change to the software you already own.",
    "author": "Eugene Lin",
    "updated": "2026-12-26",
    "category": "Business Automation",
    "tags": [
      "n8n",
      "Python",
      "Handover"
    ],
    "illustration": {
      "caption": "A test for either tool",
      "stages": [
        "File arrives",
        "Check fields",
        "Hold exceptions",
        "Verify delivery"
      ]
    },
    "sections": [
      {
        "heading": "Start with the missing report",
        "paragraphs": [
          "Imagine a distributor with a standing Friday ritual. A coordinator exports orders, removes cancellations, checks the totals against a second file and emails a summary to the owner. The owner wants it by four. At half past three the export arrives with a column missing. What should the coordinator see? Who should be told? Is yesterday’s report useful, or would it be misleading?",
          "Those questions matter more than how quickly someone can produce a working demonstration. An AI assistant can draft a Python program from a description of the steps. A visual workflow tool such as n8n lets you connect steps on a canvas. Neither choice tells you whether the business would prefer a late report or an incomplete one. Decide that first.",
          "Write down what a good Friday looks like. Then describe a bad one in enough detail that two people would take the same action. You now have the beginning of an acceptance test and a useful way to compare tools."
        ]
      },
      {
        "heading": "When the map is the useful part",
        "paragraphs": [
          "In n8n, a trigger starts a workflow and connected steps called nodes carry out the work. Picture a diagram running from “file arrived” through “check columns” to “prepare summary”. A second path holds a file for review. If a coordinator often needs to explain which destination a request went to, seeing those branches can be valuable.",
          "The diagram is especially useful when the steps correspond to decisions people already recognize. In an inquiry workflow, for example, staff might route a request according to region, check whether an existing record matches and ask a colleague to resolve an uncertain match. Walking through the diagram together gives the colleague a chance to spot a missing branch.",
          "Look inside the boxes before committing. A step labelled “clean records” might contain the hardest rules in the business. Ask someone who did not build it to find the rule for a cancellation that arrives after the reporting period. If that takes a developer, include that help in your maintenance plan."
        ]
      },
      {
        "heading": "When a small program is clearer",
        "paragraphs": [
          "Suppose the distributor sells kits. Each kit contains parts that can also be ordered individually. A return might reverse one part without reversing the kit. The difficult work is deciding which rows belong together and how to count them.",
          "Python has a standard library for reading and writing CSV files, a common spreadsheet exchange format. A developer can keep the counting rules in small named functions with examples beside them. One test might say that a kit containing three parts, followed by a return of one part, leaves two parts shipped. Another might check that the same return appearing twice changes the total only once.",
          "AI can suggest cases and draft code. Give it fictional records and ask it to explain the expected totals before writing the program. Work out a few totals independently. If the same misunderstanding drives both the code and its tests, a screen full of passing checks will give you misplaced confidence.",
          "A script still needs a home. Decide which computer runs it, who maintains that environment, where the inputs live and how someone will learn that a run was missed. Put those decisions in the estimate."
        ]
      },
      {
        "heading": "Test the inconvenient Friday",
        "paragraphs": [
          "Run both candidates on the same small collection of invented files. Include a correct export, an empty one, a duplicate and the version with the missing column. Have the coordinator watch without coaching. Can they tell which file was processed and whether anyone received a report?",
          "Now interrupt the process after the summary is ready but before delivery is recorded. Ask what happens if someone tries again. Sending twice may cause confusion. Silently skipping a report can be worse. One workable response is to hold uncertain deliveries for a person to check against sent mail.",
          "n8n supports workflows that respond to execution errors. A Python program can also report failures if someone builds that behaviour. A job that never starts may have no error to report. Give someone a separate way to check that the expected output arrived by the agreed time."
        ]
      },
      {
        "heading": "Choose the handover you can afford",
        "paragraphs": [
          "For a process dominated by routing between applications, try a visual workflow first if the people responsible can follow it. For a process dominated by complicated comparisons, try a small tested program if someone can maintain it. Combining the two can work when the boundary is clear, such as a program that returns an approved file format to a routing workflow. It also gives you two things to maintain.",
          "Price a normal month and a difficult month. Include subscriptions, hosting, review time, changes to source files, support and the cost of returning to the manual process. Ask the proposed maintainer to change a destination, diagnose a failed run and show a colleague how to pause the system. Watch where they get stuck.",
          "Finally, open the reporting settings in the order system. If it can already produce a scheduled summary that answers the owner’s question, try that first. The best decision may be to change the cancellation procedure and keep a short Friday checklist. The owner wanted a dependable report by four. That is the result to buy."
        ]
      }
    ],
    "services": [
      "automation",
      "integration"
    ],
    "related": [
      "maintaining-computer-systems",
      "long-term-engineering-projects"
    ],
    "sources": [
      {
        "title": "n8n workflows",
        "url": "https://docs.n8n.io/workflows/"
      },
      {
        "title": "n8n error handling",
        "url": "https://docs.n8n.io/flow-logic/error-handling/"
      },
      {
        "title": "Python CSV file reading and writing",
        "url": "https://docs.python.org/3/library/csv.html"
      }
    ],
    "published": "2026-12-26"
  },
  {
    "status": "published",
    "slug": "maintaining-computer-systems",
    "title": "How I Use AI to Maintain Computer Systems",
    "description": "A useful diagnostic summary should tell you what to check next, what to leave alone and how you will know a repair worked.",
    "author": "Eugene Lin",
    "updated": "2026-12-26",
    "category": "AI Operations",
    "tags": [
      "Recovery",
      "Monitoring"
    ],
    "illustration": {
      "caption": "The maintenance decision",
      "stages": [
        "Observe",
        "Diagnose",
        "Approve",
        "Verify"
      ]
    },
    "sections": [
      {
        "heading": "Begin with a question you can check",
        "paragraphs": [
          "I have used AI to troubleshoot software and computer problems, audit disk use, reclaim storage and design automated backups. I have also used it to verify data integrity during a storage migration, monitor automated processes and investigate failures. A useful way to explain that work is to separate finding a possible cause from giving permission to change something.",
          "Consider a fictional office computer that is running out of space. Someone suggests deleting the largest folder. I would want to know what made it grow, which program uses it and whether any of its contents are unique. A folder called “temporary” could contain the only copy of work that has yet to be filed.",
          "An AI assistant can organize an inventory and suggest explanations. It can also be very convincing about an explanation it has no way to verify. Ask for an observation that would distinguish one explanation from another. Is a folder growing after every export? Does the increase follow the backup schedule? These are questions a person can check."
        ]
      },
      {
        "heading": "Separate a useful inventory from permission to delete",
        "paragraphs": [
          "For a storage audit, start with categories. Separate working files, generated output, copies kept for recovery and items whose purpose is unclear. An assistant can summarize the largest categories and identify places where the same material appears more than once. The list should include uncertainty.",
          "Give the assistant only the information needed for the question. File names can identify people or reveal business matters. A list of categories, sizes and dates may be enough for an initial comparison. Keep private documents and access details out of a general troubleshooting conversation.",
          "For each candidate, ask who owns it and how you would get it back. If a report can be generated again, check that the source still exists and that someone knows how to run the report. If an old application depends on the file, leave it alone until the person responsible can investigate.",
          "After an approved cleanup, compare actual free space before and after. Open the application and perform the task the computer is there to support. A smaller folder is poor compensation for a broken workflow."
        ]
      },
      {
        "heading": "Give a backup a job to do",
        "paragraphs": [
          "A backup plan becomes clearer when you describe a specific loss. Imagine that a coordinator accidentally replaces a spreadsheet on Thursday and discovers the mistake on Monday. Which version would the office need? How far back must copies go? Who can recover one if the usual operator is away?",
          "Those answers determine what to copy, how often to do it and which older versions to keep. AI can help turn that description into a proposed schedule, a list of exceptions and a set of checks for the next morning. The owner still has to decide how much missing work the business could tolerate.",
          "The Canadian Centre for Cyber Security recommends checking regularly that recovery works. A useful exercise is to restore a sample to a separate location, open it with the intended application and compare it with a known reference. Keep the working copy untouched. Record what was tested, when it was tested and what the exercise left unanswered."
        ]
      },
      {
        "heading": "Check the move before retiring the original",
        "paragraphs": [
          "A storage migration raises a related question. Can the new location do the job of the old one? A matching total number of files is a starting point. Two folders could have the same count and still contain different documents.",
          "An assistant can help set up a comparison, group differences and produce a list for review. Think about what matters for this particular move. A document library may require matching content and permissions. An application may need its own supported recovery procedure. Ask the person responsible for the application to demonstrate a routine task using the recovered material.",
          "Keep the original available until the checks are understood and the owner has agreed that the move is complete. An unexplained difference is a reason to investigate. It should never become an automatic instruction to overwrite either copy."
        ]
      },
      {
        "heading": "Look for silence as well as errors",
        "paragraphs": [
          "One of the most useful monitoring questions is simple. What should have happened by now? A scheduled process can stop producing a report without leaving a new error for anyone to read. Compare the expected result with what actually arrived.",
          "For the fictional office, a morning summary could say that the last verified copy is two days old, the scheduled destination was unavailable and the reason is still unknown. That gives the operator something concrete to check. It also avoids claiming that connecting the destination again will necessarily fix the problem.",
          "This is where a reusable workflow earns its place. Collect a small amount of information, point out the exception, suggest a check and wait for approval. After the authorized action, repeat the check and record the outcome. If the same problem returns, the next investigation starts with evidence of what was tried.",
          "I would start with one job that someone already checks manually. Run the summary alongside that person’s normal review. Ask what it missed, what it flagged unnecessarily and whether it made the recovery decision easier. Keep the person responsible for that decision visible in the procedure."
        ]
      }
    ],
    "services": [
      "systems",
      "recovery"
    ],
    "related": [
      "n8n-or-python",
      "long-term-engineering-projects"
    ],
    "sources": [
      {
        "title": "Canadian Centre for Cyber Security · Back up and encrypt data",
        "url": "https://www.cyber.gc.ca/en/guidance/back-and-encrypt-data"
      }
    ],
    "published": "2026-12-26"
  },
  {
    "status": "published",
    "slug": "long-term-engineering-projects",
    "title": "Can AI Manage a Long-Term Engineering Project?",
    "description": "A plan stays useful when each assignment produces evidence that can change the next one. Here is a way to make that review routine.",
    "author": "Eugene Lin",
    "updated": "2026-12-26",
    "category": "AI Engineering",
    "tags": [
      "Project management",
      "Human review"
    ],
    "illustration": {
      "caption": "Each review informs the next task",
      "stages": [
        "Objective",
        "Assignment",
        "Evidence",
        "Revision"
      ]
    },
    "sections": [
      {
        "heading": "Ask what would change the plan",
        "paragraphs": [
          "A project schedule can look beautifully organized on the very day it becomes obsolete. A part arrives late. A test exposes a design problem. A task marked complete turns out to answer a slightly different question from the one the owner had in mind. Someone must decide what the new information means.",
          "In a long-term engineering project, I have used AI to maintain a plan, draft assignments, review progress and propose revisions. The person doing the engineering carried out the work. The project owner checked the evidence and approved changes. The example below is fictional so that the method can be examined without sharing anyone’s records.",
          "Imagine a small workshop developing a fixture to hold a component in place during assembly. The owner wants different operators to be able to position the component consistently. The project includes a design, a prototype, tests and instructions. A calendar can tell you when the first test is due. It cannot tell you what to do when two operators get different results."
        ]
      },
      {
        "heading": "Give the project a stable objective",
        "paragraphs": [
          "Start with a sentence that describes the result in terms someone can observe. For the fixture, the owner might ask two operators to position a sample repeatedly using the same written instructions. Before the test, the engineer and owner agree on the acceptable variation and how it will be measured.",
          "Keep that objective separate from the favoured design. A particular clamp might be one way of reaching the goal. If the clamp becomes the goal, the plan will keep asking for improvements to it even when the evidence points elsewhere.",
          "Give the assistant the objective, the agreed constraints and a short record of decisions. Identify which dates are firm, which materials are available and who has authority to approve a change. Ask it to list the assumptions it had to make. Review those before accepting a schedule."
        ]
      },
      {
        "heading": "Make each assignment answer one question",
        "paragraphs": [
          "An assignment called “improve the prototype” is hard to review. Ask instead whether the component moves when the operator tightens the clamp. The engineer decides how to investigate that question safely. The requested output might be a set of readings, a sketch of the setup and a note about anything unusual.",
          "AI can draft the assignment from the plan and identify earlier work it depends on. Have the person doing the work read it back in their own words. They may point out that the required measuring equipment will be unavailable or that the proposed comparison would change two things at once.",
          "A useful assignment ends with a decision. If the component moves during tightening, inspect the holding method. If it stays in place, look at how it is positioned before tightening. If the readings are inconsistent, check the measurement method before changing the design. These branches give a progress report a purpose."
        ]
      },
      {
        "heading": "Review the evidence before moving a date",
        "paragraphs": [
          "Ask for a brief report covering what was attempted, what happened, what evidence is available and what remains uncertain. A failed experiment can be a completed assignment. Equally, a finished drawing can leave an important question open.",
          "Suppose the report says the component shifted in one trial, but the operator also changed the position of a stop. The assistant might propose ordering a stronger clamp. Ask it to explain which observation supports that purchase and what cheaper test could separate the two possible causes.",
          "The owner might approve a repeat trial with the stop held fixed. The assistant can then identify the effect on later work. Instructions for the final design must wait. A draft of the test record can proceed. A purchasing decision stays open. The engineer checks the technical logic and the owner agrees on any change to cost or timing."
        ]
      },
      {
        "heading": "Preserve the reasons for a revision",
        "paragraphs": [
          "Keep a dated record of the old assignment, the evidence that changed it, the revised assignment and the person who approved it. A new plan should make it possible to reconstruct why the team abandoned an apparently promising idea. That matters when someone suggests trying it again three weeks later.",
          "At a regular review, compare the current plan with the original objective. Ask which assumptions have been tested, which decisions are waiting on someone and which tasks could be removed without changing the result. An assistant can produce a useful first pass across many short reports. Check important statements against the underlying work.",
          "Do not give a generated summary the authority to mark a milestone complete. A summary can lose the word “sometimes”, carry forward an outdated measurement or turn a suggestion into a decision. Keep a clear distinction between proposed work and agreed work."
        ]
      },
      {
        "heading": "Try it for one review cycle",
        "paragraphs": [
          "Choose an existing project with an upcoming decision. Give the assistant a short, approved description and ask for the next assignment, its dependencies and the evidence needed to close it. Compare that draft with what the project lead would have written. Then repeat the exercise after the results come in.",
          "Record the time spent correcting the plan and whether the review uncovered a dependency or prevented unnecessary work. If the exercise generates more administration than insight, shorten the report or stop. The useful question is whether the person responsible can make a better next decision while the project is still easy to change."
        ]
      }
    ],
    "services": [
      "project-management"
    ],
    "related": [
      "n8n-or-python",
      "maintaining-computer-systems"
    ],
    "sources": [],
    "published": "2026-12-26"
  }
];
export const published = publishedOnly(catalogue);

export function reviewArticles(): Article[] {
  if (process.env.NODE_ENV !== "development" || !process.env.INSIGHTS_REVIEW) return published;
  const local: Article[] = JSON.parse(process.env.INSIGHTS_REVIEW);
  return [...published, ...local.filter(item => item.status === "draft" &&
    !published.some(post => post.slug === item.slug))];
}
