export function formatTime12h(timeStr) {
  if (!timeStr) return '';
  const [hour, minute] = timeStr.split(':').map(Number);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:${minute.toString().padStart(2, '0')} ${ampm}`;
}

export function addMinutesToTime(timeStr, minutesToAdd) {
  if (!timeStr) return '';
  const [hour, minute] = timeStr.split(':').map(Number);
  const date = new Date(0, 0, 0, hour, minute + minutesToAdd);
  const h = date.getHours();
  const m = date.getMinutes();
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
}

export function getDrillDurationMinutes(drill) {
  return drill.customDuration != null ? drill.customDuration : (drill.duration || 0);
}

/** Cumulative start/end times from session start (same logic as DraggableDrillPills). */
export function buildDrillTimeRanges(drills, sessionStartTime) {
  let runningTime = sessionStartTime;
  return drills.map((drill) => {
    const duration = getDrillDurationMinutes(drill);
    const start = runningTime;
    const end = addMinutesToTime(start, duration);
    runningTime = end;
    return { drill, start, end, duration };
  });
}

export function countPrintableDrills(sessionViewFilter, fieldDrills, gkDrills) {
  if (sessionViewFilter === 'field') return fieldDrills.length;
  if (sessionViewFilter === 'gk') return gkDrills.length;
  return fieldDrills.length + gkDrills.length;
}
