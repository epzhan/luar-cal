import ExportOptions from "@/components/export-options";

export default function ExportsPage() {
  return (
    <div className="page-stack">
      <section className="page-intro export-intro">
        <div>
          <p className="eyebrow">Calendar downloads</p>
          <h1>Keep your observances close.</h1>
          <p className="intro-copy">
            Generate a ready-to-import iCalendar file for each observance
            calendar, one year at a time.
          </p>
        </div>
        <div aria-hidden="true" className="export-art">
          <span className="export-art-page">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span className="export-art-sun" />
        </div>
      </section>
      <ExportOptions />
    </div>
  );
}
