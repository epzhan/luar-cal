"use client";

import { useState } from "react";
import { CALENDAR_CATEGORIES, getIcalUrl } from "@/lib/api";

export default function ExportOptions() {
  const [year, setYear] = useState(new Date().getFullYear());

  function updateYear(value: string) {
    const nextYear = Number.parseInt(value, 10);
    if (Number.isInteger(nextYear) && nextYear >= 1 && nextYear <= 9999) {
      setYear(nextYear);
    }
  }

  return (
    <section aria-labelledby="export-title" className="export-panel">
      <div className="export-toolbar">
        <div>
          <p className="eyebrow">Take your dates with you</p>
          <h2 id="export-title">Choose a calendar to export</h2>
          <p className="section-description">
            Each download is an iCalendar file for the full selected year.
          </p>
        </div>
        <label className="year-control export-year-control">
          <span>Calendar year</span>
          <input
            aria-label="Export calendar year"
            max="9999"
            min="1"
            onChange={(event) => updateYear(event.target.value)}
            type="number"
            value={year}
          />
        </label>
      </div>

      <div className="export-cards">
        {CALENDAR_CATEGORIES.map((category, index) => (
          <article className="export-card" key={category.id}>
            <div className="export-card-top">
              <span className={`category-icon ${category.colorClass}`}>
                0{index + 1}
              </span>
              <span className="export-card-chinese">{category.chineseName}</span>
            </div>
            <div>
              <h3>{category.name}</h3>
              <p>
                Download the {category.name} observance dates for {year}.
              </p>
            </div>
            <a
              className="button button-primary export-button"
              href={getIcalUrl(category, year)}
            >
              Download .ical <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>

      <div className="export-note">
        <span aria-hidden="true" className="note-mark">
          i
        </span>
        <p>
          Add the downloaded file to Apple Calendar, Google Calendar, Outlook,
          or any app that supports iCalendar.
        </p>
      </div>
    </section>
  );
}
