"use client";

import Image from "next/image";
import logoMark from "../../assets/brand/logo-mark.png";
import { STAGES, DAY_NAMES, addDays, stageOf } from "../../lib/contentPlan";

// The printed plan (Save as PDF on /plan). Never seen on screen: it sits at
// the end of <body>, and the print rule in globals.css hides everything
// else while it is there. An A4 page in the brand's look: the logo, the
// plan's title and choices, the stage mix, then a table for each week.

const date = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });
const short = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short" });
const WEEK_WORDS = ["one", "two", "three", "four"];

const PlanSheet = ({ plan }) => {
  const end = addDays(plan.start, 27);

  return (
    <div className="plan-sheet hidden bg-white font-body text-dark print:block">
      <header className="flex items-start justify-between border-b border-gold pb-5">
        <div>
          <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-dark-muted">Your content plan</p>
          <h1 className="mt-2 font-display text-[26px] leading-tight">Your next four weeks</h1>
          <p className="mt-2 text-[11px] font-light">
            {plan.industry.name} · {plan.goal.name} · {plan.perWeek} posts a week ·{" "}
            {date.format(plan.start)} to {date.format(end)}
          </p>
        </div>
        <Image src={logoMark} alt="Muse Method" className="h-12 w-auto" />
      </header>

      <ul className="mt-4 flex gap-8">
        {STAGES.map((stage) => (
          <li key={stage.id} className="flex items-center gap-2 text-[10px]">
            <span className="size-2" style={{ background: stage.color }} />
            <span className="font-medium uppercase tracking-[0.14em]">{stage.name}</span>
            <span className="font-light text-dark-muted">{plan.counts[stage.id]}</span>
          </li>
        ))}
      </ul>

      {plan.weeks.map((week, w) => (
        <section key={week.week} className="mt-6 break-inside-avoid">
          <h2 className="flex items-baseline gap-3 font-display text-[15px]">
            Week {WEEK_WORDS[w]}
            <span className="font-body text-[9px] font-medium uppercase tracking-[0.16em] text-dark-muted">
              {short.format(week.start)} to {short.format(addDays(week.start, 6))}
            </span>
          </h2>
          <table className="mt-2 w-full border-collapse text-left text-[10px] leading-[1.45]">
            <thead>
              <tr className="border-b border-dark/30 text-[8px] font-medium uppercase tracking-[0.16em] text-dark-muted">
                <th className="w-[13%] py-1.5 font-medium">Day</th>
                <th className="w-[12%] py-1.5 font-medium">Format</th>
                <th className="py-1.5 font-medium">Post</th>
                <th className="w-[14%] py-1.5 font-medium">Stage</th>
                <th className="w-[7%] py-1.5 font-medium">Done</th>
              </tr>
            </thead>
            <tbody>
              {week.posts.map((post) => (
                <tr key={post.id} className="border-b border-dark/10 align-top">
                  <td className="py-2 pr-3">
                    {DAY_NAMES[post.dayOfWeek]} {short.format(post.date)}
                  </td>
                  <td className="py-2 pr-3">{post.format}</td>
                  <td className="py-2 pr-3">
                    <span className="font-display text-[12px]">{post.title}</span>
                    <span className="block text-[10.5px] text-dark/80">{post.idea}</span>
                  </td>
                  <td className="py-2 pr-3">
                    <span className="flex items-center gap-1.5">
                      <span className="size-1.5 shrink-0" style={{ background: stageOf(post.stage).color }} />
                      {stageOf(post.stage).name}
                    </span>
                  </td>
                  <td className="py-2">
                    <span className="block size-3 border border-dark/40" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}

      <footer className="mt-8 break-inside-avoid border-t border-gold pt-4 text-[10px] font-light leading-[1.6]">
        <p>
          <span className="font-display text-[13px] italic">Rather I made these posts for you?</span> Book a free
          discovery call at {typeof window !== "undefined" ? window.location.host : "musemethod"}/booking or message
          @musemethod.agency on Instagram.
        </p>
      </footer>
    </div>
  );
};

export default PlanSheet;
