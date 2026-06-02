import React from 'react';
import {
  formatTime12h,
  buildDrillTimeRanges,
  getDrillDurationMinutes,
} from './sessionUtils';

function DrillPrintTable({ title, drills, sessionStartTime }) {
  if (!drills || drills.length === 0) return null;
  const rows = buildDrillTimeRanges(drills, sessionStartTime);

  return (
    <section className="session-print-sheet__section">
      <h2 className="session-print-sheet__section-title">{title}</h2>
      <table className="session-print-sheet__table">
        <thead>
          <tr>
            <th>#</th>
            <th>Drill</th>
            <th>Min</th>
            <th>Time</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ drill, start, end, duration }, idx) => (
            <tr key={`${drill.id}-${idx}`} className="session-print-sheet__row">
              <td>{idx + 1}</td>
              <td>{drill.name}</td>
              <td>{duration}</td>
              <td>
                {start && end
                  ? `${formatTime12h(start)} – ${formatTime12h(end)}`
                  : '—'}
              </td>
              <td>{drill.note || ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="session-print-sheet__section-total">
        Total: {drills.reduce((sum, d) => sum + getDrillDurationMinutes(d), 0)} min
      </p>
    </section>
  );
}

export default function SessionPrintSheet({
  teamName,
  date,
  session,
  fieldDrills,
  gkDrills,
  sessionViewFilter,
  totalDrillTime,
  totalGKDrillTime,
  timeLeft,
}) {
  if (!session) return null;

  const showField = sessionViewFilter === 'both' || sessionViewFilter === 'field';
  const showGk = sessionViewFilter === 'both' || sessionViewFilter === 'gk';
  const dateLabel = date.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const filteredDrillMinutes =
    sessionViewFilter === 'field'
      ? totalDrillTime
      : sessionViewFilter === 'gk'
        ? totalGKDrillTime
        : totalDrillTime + totalGKDrillTime;

  return (
    <div className="session-print-sheet" aria-hidden="true">
      <header className="session-print-sheet__header">
        <h1 className="session-print-sheet__title">{teamName || 'Practice Session'}</h1>
        <p className="session-print-sheet__date">{dateLabel}</p>
        {session.location && (
          <p><strong>Location:</strong> {session.location}</p>
        )}
        {(session.start || session.end) && (
          <p>
            <strong>Practice time:</strong>{' '}
            {formatTime12h(session.start)}
            {session.end ? ` – ${formatTime12h(session.end)}` : ''}
            {session.totalMinutes ? ` (${session.totalMinutes} min)` : ''}
          </p>
        )}
        {session.objective && (
          <p><strong>Objective:</strong> {session.objective}</p>
        )}
      </header>

      {showField && (
        <DrillPrintTable
          title="Field Player Drills"
          drills={fieldDrills}
          sessionStartTime={session.start}
        />
      )}
      {showGk && (
        <DrillPrintTable
          title="Goal Keeper Drills"
          drills={gkDrills}
          sessionStartTime={session.start}
        />
      )}

      <footer className="session-print-sheet__footer">
        <p><strong>Total drill time (shown):</strong> {filteredDrillMinutes} min</p>
        {session.totalMinutes != null && (
          <p><strong>Time remaining in session:</strong> {timeLeft} min</p>
        )}
      </footer>
    </div>
  );
}
