import type { HubCase } from '../types'

/** The cases a page may show. A finished page drops planned work, and any case with nothing finished in it. */
export function shownCases(cases: HubCase[], draft: boolean): HubCase[] {
  return cases
    .map(({ planned = [], ...item }) => ({ ...item, done: draft ? [...item.done, ...planned] : item.done }))
    .filter((item) => item.done.length > 0)
}
