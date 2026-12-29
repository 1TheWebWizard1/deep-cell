// Checks data.js: every prompt needs text in both languages, a fact, and six non-empty tiers with no repeated answer.
const PROMPTS = require("./data.js");
const problems = [];
PROMPTS.forEach(([topic, en, fr, raw, noteEn, noteFr], n) => {
  if (![topic, en, fr, raw, noteEn, noteFr].every(Boolean)) problems.push(`Prompt ${n}: a field is missing`);
  const tiers = raw.trim().split("\n");
  if (tiers.length !== 6) problems.push(`${en}: ${tiers.length} tiers instead of 6`);
  const seen = new Set();
  tiers.join(";").split(";").forEach(answer => {
    const name = answer.split("/")[0].trim().toLowerCase();
    if (!name) problems.push(`${en}: empty answer`);
    if (seen.has(name)) problems.push(`${en}: "${name}" appears twice`);
    seen.add(name);
  });
});
console.log(problems.length ? problems.join("\n") : `${PROMPTS.length} prompts, no problems found.`);
process.exit(problems.length ? 1 : 0);
