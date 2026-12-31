import type { HubCase } from '../types'

/** The cases a page may show. Planned work, and any case with nothing finished in it, stays off unless asked for. */
export function shownCases(cases: HubCase[], withPlanned: boolean): HubCase[] {
  return cases
    .map(({ planned = [], ...item }) => ({ ...item, done: withPlanned ? [...item.done, ...planned] : item.done }))
    .filter((item) => item.done.length > 0)
}
