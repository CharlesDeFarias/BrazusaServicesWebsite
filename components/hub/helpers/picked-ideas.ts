import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import type { DrawerRequest } from './lead-message'

/** What the drawer starts with after someone picks from the long list. Items are unique across the whole list. */
export function pickedRequest(ideas: HubCopy['ideas'], picked: string[]): DrawerRequest {
  const groups = ideas.groups.filter((group) => group.items.some((item) => picked.includes(item)))
  const items = groups.flatMap((group) => group.items.filter((item) => picked.includes(item)))
  return { button: ideas.send, topics: groups.map((group) => group.topic), note: `${ideas.note}: ${items.join(', ')}` }
}
