"use client"; // the ticks are saved in this browser, so this page runs in the browser

import { useEffect, useState } from "react";
import { Source, SourceList } from "@/components/Source";
import type { SourceCode } from "@/lib/sources";

// The eight transition tasks. To change a task, edit its title or detail.
// Keep each "id" unique and unchanged, because saved ticks are stored by id.
const tasks: { id: string; title: string; detail: string; sources: SourceCode[] }[] = [
  {
    id: "categories",
    title: "Map profit or loss items to the five categories",
    detail:
      "Classify each income and expense line as operating, investing, financing, income taxes or discontinued operations.",
    sources: ["S3"],
  },
  {
    id: "subtotals",
    title: "Prepare the two new subtotals",
    detail: "Work out operating profit and profit before financing and income taxes.",
    sources: ["S1", "S3"],
  },
  {
    id: "find-mpms",
    title: "Find your management-defined performance measures",
    detail:
      "Review management commentary, press releases and investor presentations for subtotals such as adjusted profit.",
    sources: ["S3"],
  },
  {
    id: "mpm-note",
    title: "Draft the MPM note",
    detail:
      "In a single note: reconcile each MPM to the closest IFRS subtotal (with tax and non-controlling interest effects), explain how it is calculated, and state that it reflects management's view.",
    sources: ["S3"],
  },
  {
    id: "grouping",
    title: "Review how items are grouped and labelled",
    detail:
      "Apply the aggregation and disaggregation principles, look again at items labelled 'other', and decide whether to present operating expenses by nature, by function, or both.",
    sources: ["S1", "S3"],
  },
  {
    id: "expenses-by-nature",
    title: "Prepare the specified expenses note (if presenting by function)",
    detail:
      "Collect depreciation, amortisation, employee benefits, impairment losses and inventory write-downs for each operating line item.",
    sources: ["S3"],
  },
  {
    id: "cash-flows",
    title: "Update the statement of cash flows",
    detail:
      "Start the indirect method from operating profit, and reclassify interest and dividends paid and received.",
    sources: ["S3"],
  },
  {
    id: "restate",
    title: "Restate the comparative year and plan interim reporting",
    detail:
      "Restate prior-year comparative information under IAS 8, and plan for the new requirements in interim statements in the first year.",
    sources: ["S3"],
  },
];

// Name under which the ticks are kept in this browser (localStorage).
// Nothing is sent anywhere: clearing your browser data removes the ticks.
const STORAGE_KEY = "ifrs18-checklist";

export default function Checklist() {
  // The ids of the ticked tasks.
  const [done, setDone] = useState<string[]>([]);
  // Becomes true once saved ticks have been read, so we don't overwrite them with an empty list.
  const [loaded, setLoaded] = useState(false);

  // When the page opens, read any ticks saved earlier in this browser.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser storage must happen after the page loads
      if (saved) setDone(JSON.parse(saved));
    } catch {
      // If the saved data can't be read, start with nothing ticked.
    }
    setLoaded(true);
  }, []);

  // Whenever the ticks change, save them in this browser.
  useEffect(() => {
    if (loaded) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
  }, [done, loaded]);

  function toggle(id: string) {
    setDone((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
    );
  }

  const doneCount = tasks.filter((t) => done.includes(t.id)).length;

  return (
    <>
      <h1>Transition checklist</h1>
      <p className="lead">
        Eight tasks to prepare for IFRS 18. Tick each one when it is done. Your ticks are saved in
        this browser only; nothing is sent anywhere.
      </p>

      <p className="progress" aria-live="polite">
        {doneCount} of {tasks.length} tasks done
      </p>
      <div className="progress-bar" aria-hidden="true">
        <span style={{ width: `${(doneCount / tasks.length) * 100}%` }} />
      </div>

      <ul className="checklist">
        {tasks.map((task) => {
          const isDone = done.includes(task.id);
          return (
            <li key={task.id} className={isDone ? "done" : undefined}>
              <label>
                <input type="checkbox" checked={isDone} onChange={() => toggle(task.id)} />
                <span>
                  <span className="task-title">{task.title}</span>
                  {task.detail}
                  <Source codes={task.sources} />
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      <button type="button" className="button" onClick={() => setDone([])}>
        Clear all ticks
      </button>

      <SourceList codes={["S1", "S3"]} />
    </>
  );
}
