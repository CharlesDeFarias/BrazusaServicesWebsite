import type { HubScene } from '../types'

// Which line of which tab opens the page: [tab, line]. Invoices first, then one from every part of life.
const MIX = [[4, 0], [3, 0], [2, 0], [3, 3], [1, 0], [4, 7], [0, 0], [5, 0]] as const

/** The first tab: a mix of lines from the others, each still about its own topic. */
export function mixedScene(tab: string, lines: string[], scenes: HubScene[]): HubScene {
  const pile = MIX.flatMap(([scene, line]) => {
    const from = scenes[scene]
    const task = from?.pile[line]
    return from && task ? [{ ...task, topic: from.topic }] : []
  })
  return { tab, topic: 'other', lines, pile }
}
