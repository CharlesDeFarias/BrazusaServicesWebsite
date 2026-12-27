import type { JSX } from 'react'
import type { ZyonWeekPattern } from '@/lib/copy/zyon-pro/content'

const dayInitials = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

// A week drawn as seven cells, lit on cleaning days, so the schedule options
// read at a glance. An all-dark week means a one-time job: it shows a "Once"
// stamp instead. The text label carries the meaning; the strip is decoration.
export default function ZyonWeekStrip({ week, oneTimeMark }: { week: ZyonWeekPattern; oneTimeMark: string }): JSX.Element {
  const isOneTime = week.every((isCleaningDay) => !isCleaningDay)

  return (
    <div className="relative" aria-hidden="true">
      <div className="grid grid-cols-7 gap-1">
        {week.map((isCleaningDay, dayIndex) => (
          <div
            key={dayIndex}
            className={`h-11 flex items-end justify-center pb-1 text-[0.7rem] font-semibold ${
              isCleaningDay ? 'bg-zy-signal text-zy-ink' : 'bg-zy-ink-10 text-zy-slate'
            }`}
          >
            {dayInitials[dayIndex]}
          </div>
        ))}
      </div>
      {isOneTime && (
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="px-3 py-1 -rotate-6 border-2 border-zy-signal-text text-zy-signal-text font-zy-display font-extrabold uppercase tracking-[0.15em] bg-zy-chalk">
            {oneTimeMark}
          </span>
        </span>
      )}
    </div>
  )
}
