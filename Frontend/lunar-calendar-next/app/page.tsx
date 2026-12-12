import CalendarView from "@/components/calendar-view";

export default function CalendarPage() {
  return (
    <div className="page-stack">
      <section className="page-intro">
        <div>
          <p className="eyebrow">A year of mindful observance</p>
          <h1>Days to pause, reflect, and renew.</h1>
          <p className="intro-copy">
            Explore Buddhist observance dates throughout the year. Choose
            which calendars to see, then browse month by month.
          </p>
        </div>
        <div aria-hidden="true" className="intro-orbit">
          <span className="orbit-ring orbit-ring-outer" />
          <span className="orbit-ring orbit-ring-inner" />
          <span className="orbit-core" />
          <span className="orbit-star orbit-star-one" />
          <span className="orbit-star orbit-star-two" />
        </div>
      </section>
      <CalendarView />
    </div>
  );
}
