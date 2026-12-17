// Tests for the four-week content plan (app/lib/contentPlan.js).
// Run with: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  STAGES,
  INDUSTRIES,
  GOALS,
  FREQUENCIES,
  buildPlan,
  stageCounts,
  nextMonday,
  toICS,
  icsEscape,
  icsFold,
} from "../app/lib/contentPlan.js";

const every = () =>
  INDUSTRIES.flatMap((i) => GOALS.flatMap((g) => FREQUENCIES.map((f) => ({ industry: i.id, goal: g.id, perWeek: f }))));

const stageOrder = Object.fromEntries(STAGES.map((s, i) => [s.id, i]));
const POST_DAYS = { 3: [0, 2, 4], 4: [0, 1, 3, 5], 5: [0, 1, 2, 4, 6] };

test("every combination gives four weeks of the right number of posts", () => {
  for (const choice of every()) {
    const plan = buildPlan(choice);
    assert.equal(plan.weeks.length, 4);
    assert.equal(plan.total, choice.perWeek * 4);
    assert.equal(plan.posts.length, plan.total);
    plan.weeks.forEach((week) => {
      assert.equal(week.posts.length, choice.perWeek);
      assert.deepEqual(week.posts.map((p) => p.dayOfWeek), POST_DAYS[choice.perWeek]);
    });
  }
});

test("no idea repeats within a plan", () => {
  for (const choice of every()) {
    const titles = buildPlan(choice).posts.map((p) => p.title);
    assert.equal(new Set(titles).size, titles.length, JSON.stringify(choice));
  }
});

test("each week runs in funnel order", () => {
  for (const choice of every()) {
    buildPlan(choice).weeks.forEach((week) => {
      const order = week.posts.map((p) => stageOrder[p.stage]);
      assert.deepEqual(order, [...order].sort((a, b) => a - b));
    });
  }
});

test("the stage mix follows the goal and adds up", () => {
  for (const goal of GOALS) {
    for (const total of [12, 16, 20]) {
      const counts = stageCounts(total, goal.mix);
      assert.equal(Object.values(counts).reduce((a, b) => a + b, 0), total);
      Object.values(counts).forEach((n) => assert.ok(n >= 1));
      STAGES.forEach((s) => assert.ok(Math.abs(counts[s.id] - total * goal.mix[s.id]) <= 1));
    }
  }
  // The goal's main stage gets the most posts
  assert.equal(stageCounts(20, GOALS[0].mix).discover, 8);
  assert.equal(stageCounts(20, GOALS[2].mix).book, 7);
});

test("stages are spread through the month, not bunched", () => {
  const plan = buildPlan({ industry: "beauty", goal: "discover", perWeek: 5 });
  plan.weeks.forEach((week) => {
    assert.ok(week.posts.some((p) => p.stage === "discover"), `week ${week.week} has a Discover post`);
  });
});

test("the same choices always give the same plan", () => {
  const a = buildPlan({ industry: "salons", goal: "book", perWeek: 4 });
  const b = buildPlan({ industry: "salons", goal: "book", perWeek: 4 });
  assert.deepEqual(a, b);
});

test("unknown choices fall back safely", () => {
  const plan = buildPlan({ industry: "nope", goal: "nope", perWeek: 9 });
  assert.equal(plan.industry.id, "beauty");
  assert.equal(plan.goal.id, "discover");
  assert.equal(plan.perWeek, 4);
});

test("the plan starts on the coming Monday", () => {
  // 17 December 2026 is a Thursday
  assert.equal(nextMonday(new Date(2026, 11, 17, 21, 30)).toDateString(), new Date(2026, 11, 21).toDateString());
  // A Monday starts that day
  assert.equal(nextMonday(new Date(2026, 11, 21, 8)).toDateString(), new Date(2026, 11, 21).toDateString());
  // A Sunday starts the next day, across a month end
  assert.equal(nextMonday(new Date(2027, 0, 31)).toDateString(), new Date(2027, 1, 1).toDateString());
});

test("post dates land on the right days, across the year end", () => {
  const start = new Date(2026, 11, 21);
  const plan = buildPlan({ industry: "fashion", goal: "trust", perWeek: 5, start });
  const last = plan.posts.at(-1);
  // Week 4, Sunday: 21 Dec + 27 days = 17 January 2027
  assert.equal(last.date.toDateString(), new Date(2027, 0, 17).toDateString());
  plan.posts.forEach((p) => assert.equal((p.date.getDay() + 6) % 7, p.dayOfWeek));
});

test("the calendar file is valid and complete", () => {
  const plan = buildPlan({ industry: "lifestyle", goal: "book", perWeek: 3, start: new Date(2026, 11, 21) });
  const ics = toICS(plan, new Date(Date.UTC(2026, 11, 17, 12, 0, 0)));
  assert.ok(ics.startsWith("BEGIN:VCALENDAR\r\n"));
  assert.ok(ics.endsWith("END:VCALENDAR\r\n"));
  assert.equal(ics.match(/BEGIN:VEVENT/g).length, 12);
  assert.equal(ics.match(/END:VEVENT/g).length, 12);
  assert.ok(ics.includes("DTSTART;VALUE=DATE:20261221"));
  assert.ok(ics.includes("DTEND;VALUE=DATE:20261222"));
  assert.ok(ics.includes("DTSTAMP:20261217T120000Z"));
  // No bare new lines, and no line over 75 bytes
  const lines = ics.split("\r\n");
  assert.ok(!ics.replace(/\r\n/g, "").includes("\n"));
  const encoder = new TextEncoder();
  lines.forEach((line) => assert.ok(encoder.encode(line).length <= 75, line));
  // Unique event ids
  const uids = ics.match(/UID:[^\r]+/g);
  assert.equal(new Set(uids).size, uids.length);
});

test("calendar text is escaped and folded", () => {
  assert.equal(icsEscape("a, b; c\\d\ne"), "a\\, b\\; c\\\\d\\ne");
  const long = "DESCRIPTION:" + "é".repeat(60);
  const folded = icsFold(long);
  const encoder = new TextEncoder();
  folded.split("\r\n").forEach((line) => assert.ok(encoder.encode(line).length <= 75));
  assert.equal(folded.split("\r\n").map((l, i) => (i ? l.slice(1) : l)).join(""), long);
});

test("a calendar file needs a start date", () => {
  assert.throws(() => toICS(buildPlan({ industry: "beauty", goal: "trust", perWeek: 3 })));
});
