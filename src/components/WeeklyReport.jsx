import { useReviewItems } from '../hooks/useReviewItems';
import { getLocalLessonLog } from '../lib/activity-log';
import { dueItems } from '../lib/review';
import { trend, weeklyReport } from '../lib/weekly-report';

// Rapport de la semaine : 7 derniers jours comparés aux 7 jours d'avant, et un conseil en tamoul.
function WeeklyReport({ progress, results, plan }) {
  const { items, loading } = useReviewItems();
  const report = weeklyReport({
    progressRows: Object.values(progress),
    results,
    reviewItems: items,
    localLog: getLocalLessonLog(),
    dueCount: loading ? 0 : dueItems(items, new Date(), Infinity).length,
    targetDays: plan?.days ?? null
  });
  const { thisWeek, lastWeek } = report;
  const rows = [
    { label: 'பயிற்சி செய்த நாட்கள்', now: thisWeek.activeDays, before: lastWeek.activeDays, goal: plan ? ` / ${plan.days}` : '' },
    { label: 'முடித்த பாடங்கள்', now: thisWeek.lessons, before: lastWeek.lessons },
    { label: 'தேர்வுகள், அலகுகள்', now: thisWeek.tests, before: lastWeek.tests }
  ];
  return (
    <section className="lesson-block weekly-report" aria-labelledby="weekly-report-title">
      <h3 id="weekly-report-title">📈 இந்த வாரம் (கடந்த 7 நாட்கள்)</h3>
      <ul className="weekly-rows">
        {rows.map((row) => (
          <li key={row.label}>
            <span>{row.label}</span>
            <strong>{row.now}{row.goal ?? ''}</strong>
            <small title="முந்தைய வாரத்துடன் ஒப்பிட">({trend(row.now, row.before)})</small>
          </li>
        ))}
        <li>
          <span>சராசரி மதிப்பெண்</span>
          <strong>{thisWeek.average === null ? '—' : `சராசரி ${thisWeek.average}%`}</strong>
        </li>
        <li>
          <span>நன்கு நினைவில் உள்ள சொற்கள் (மீள்பார்வை)</span>
          <strong>{report.mastered}</strong>
        </li>
      </ul>
      <p className="weekly-advice">💡 {report.advice}</p>
    </section>
  );
}

export default WeeklyReport;
