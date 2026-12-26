export function scoreReadiness(answers: readonly (readonly number[])[]) {
  if (answers.length !== 5 || Array.from(answers).some(row => !row || row.length !== 4 ||
    Array.from(row).some(value => ![0, 1, 2].includes(value)))) {
    throw new Error("Complete all five areas with four valid answers each.");
  }
  const areas = answers.map((row, index) => {
    const points = row.reduce((sum, value) => sum + value, 0);
    const blocked = index >= 3 && (points < 6 || row.includes(0));
    const label = blocked ? "Control gap" : points < 4 ? "Groundwork needed" :
      points < 6 ? "Needs practice" : "Strength";
    return { points, blocked, label };
  });
  const total = areas.reduce((sum, area) => sum + area.points, 0);
  const blocked = areas.some(area => area.blocked);
  const eligible = !blocked && total >= 30 && areas.every(area => area.points >= 4);

  if (blocked) return {
    areas, total, title: "Resolve controls first.",
    pilot: "Keep live data and systems out of the trial. Walk through a fictional request on paper. Identify who may see it, who approves it and how to stop and recover. Close the control gaps before reconsidering a live pilot.",
  };
  if (eligible) return {
    areas, total, title: "Consider a supervised pilot.",
    pilot: "Try drafting a weekly report from fictional records. Compare it with a manual report for accuracy and total review time. Require the owner’s approval before connecting real data or sending anything.",
  };
  return {
    areas, total, title: total < 20 ? "Start with the basics." : "Practise offline first.",
    pilot: total < 20 ? "Map a recurring inquiry on paper. Test a shorter checklist on two invented cases before considering software." :
      "Draft responses to invented inquiries in a test workspace. Compare against approved answers and review every correction before expanding.",
  };
}
