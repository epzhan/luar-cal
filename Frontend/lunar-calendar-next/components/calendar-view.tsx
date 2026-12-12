"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CALENDAR_CATEGORIES,
  fetchCategoryDates,
  type CategoryId,
} from "@/lib/api";
import { getMonthDays } from "@/lib/calendar";

type EventDateMap = Record<CategoryId, string[]>;
type CategoryVisibility = Record<CategoryId, boolean>;

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function currentYear(): number {
  return new Date().getFullYear();
}

function currentMonth(): number {
  return new Date().getMonth();
}

export default function CalendarView() {
  const [year, setYear] = useState(currentYear);
  const [month, setMonth] = useState(currentMonth);
  const [events, setEvents] = useState<EventDateMap | null>(null);
  const [visibleCategories, setVisibleCategories] =
    useState<CategoryVisibility>({
      zhaiTen: true,
      zhaiShuo: true,
      zhaiGuanYin: true,
    });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError(null);

    Promise.all(
      CALENDAR_CATEGORIES.map((category) =>
        fetchCategoryDates(category, year, controller.signal),
      ),
    )
      .then(([zhaiTen, zhaiShuo, zhaiGuanYin]) => {
        setEvents({ zhaiTen, zhaiShuo, zhaiGuanYin });
      })
      .catch((cause: unknown) => {
        if (!controller.signal.aborted) {
          setEvents(null);
          setError(
            cause instanceof Error
              ? cause.message
              : "The observance dates could not be loaded.",
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      });

    return () => controller.abort();
  }, [year, reloadToken]);

  const calendarDays = useMemo(() => getMonthDays(year, month), [year, month]);
  const datesByCategory = useMemo(() => {
    if (!events) {
      return null;
    }
    return {
      zhaiTen: new Set(events.zhaiTen),
      zhaiShuo: new Set(events.zhaiShuo),
      zhaiGuanYin: new Set(events.zhaiGuanYin),
    };
  }, [events]);

  function moveMonth(amount: number) {
    const nextMonth = month + amount;
    if (nextMonth < 0) {
      if (year === 1) {
        return;
      }
      setMonth(11);
      setYear((value) => value - 1);
    } else if (nextMonth > 11) {
      if (year === 9999) {
        return;
      }
      setMonth(0);
      setYear((value) => value + 1);
    } else {
      setMonth(nextMonth);
    }
  }

  function updateYear(value: string) {
    const nextYear = Number.parseInt(value, 10);
    if (Number.isInteger(nextYear) && nextYear >= 1 && nextYear <= 9999) {
      setYear(nextYear);
    }
  }

  function toggleCategory(id: CategoryId) {
    setVisibleCategories((current) => ({ ...current, [id]: !current[id] }));
  }

  return (
    <section aria-labelledby="calendar-title" className="calendar-panel">
      <div className="calendar-toolbar">
        <div>
          <p className="eyebrow">Annual observances</p>
          <h2 id="calendar-title">Calendar</h2>
        </div>
        <div aria-label="Calendar date controls" className="date-controls">
          <label className="year-control">
            <span>Year</span>
            <input
              aria-label="Calendar year"
              max="9999"
              min="1"
              onChange={(event) => updateYear(event.target.value)}
              type="number"
              value={year}
            />
          </label>
          <div className="month-control">
            <button
              aria-label="Previous month"
              className="icon-button"
              onClick={() => moveMonth(-1)}
              type="button"
            >
              <span aria-hidden="true">‹</span>
            </button>
            <span aria-live="polite" className="month-label">
              {MONTH_NAMES[month]}
            </span>
            <button
              aria-label="Next month"
              className="icon-button"
              onClick={() => moveMonth(1)}
              type="button"
            >
              <span aria-hidden="true">›</span>
            </button>
          </div>
        </div>
      </div>

      <div aria-label="Show observance categories" className="category-filters">
        {CALENDAR_CATEGORIES.map((category) => (
          <label className="category-filter" key={category.id}>
            <input
              checked={visibleCategories[category.id]}
              onChange={() => toggleCategory(category.id)}
              type="checkbox"
            />
            <span
              aria-hidden="true"
              className={`category-dot ${category.colorClass}`}
            />
            <span>{category.name}</span>
          </label>
        ))}
      </div>

      {error && (
        <div className="status-message status-error" role="alert">
          <div>
            <strong>Could not load observances</strong>
            <p>{error}</p>
          </div>
          <button
            className="button button-secondary button-small"
            onClick={() => setReloadToken((value) => value + 1)}
            type="button"
          >
            Try again
          </button>
        </div>
      )}

      {!error && isLoading && (
        <div aria-live="polite" className="status-message status-loading">
          Loading observance dates…
        </div>
      )}

      {!error && !isLoading && events && datesByCategory && (
        <>
          <div className="calendar-grid" role="grid" aria-label={`${MONTH_NAMES[month]} ${year}`}>
            {WEEKDAYS.map((day) => (
              <div className="weekday-cell" key={day} role="columnheader">
                {day}
              </div>
            ))}
            {calendarDays.map(({ date, dateKey, isCurrentMonth }) => {
              const categoriesOnDay = CALENDAR_CATEGORIES.filter(
                (category) =>
                  visibleCategories[category.id] &&
                  datesByCategory[category.id].has(dateKey),
              );
              return (
                <div
                  aria-label={`${date.toLocaleDateString("en", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}${categoriesOnDay.length ? `, ${categoriesOnDay.map((category) => category.name).join(", ")}` : ""}`}
                  className={`day-cell${isCurrentMonth ? "" : " day-outside"}`}
                  key={dateKey}
                  role="gridcell"
                >
                  <span className="day-number">{date.getDate()}</span>
                  <div className="day-events">
                    {categoriesOnDay.map((category) => (
                      <span
                        className={`event-tag ${category.colorClass}`}
                        key={category.id}
                        title={`${category.name} (${category.chineseName})`}
                      >
                        <span className="event-short">
                          {category.shortName}
                        </span>
                        <span className="event-full">{category.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <div aria-live="polite" className="calendar-summary">
            <span>
              Showing observances for {MONTH_NAMES[month]} {year}
            </span>
            <span>
              {CALENDAR_CATEGORIES.filter(
                (category) => visibleCategories[category.id],
              ).length}{" "}
              categories enabled
            </span>
          </div>
        </>
      )}
    </section>
  );
}
