export function separated(items, sep = ' | ') {
  return items.flatMap((it, i) => (i ? [<span key={`s${i}`}>{sep}</span>, it] : [it]))
}

export const safeHref = (u) => /^https?:\/\//i.test(u) ? u : undefined

export function sectionHasContent(s) {
  if (s.text !== undefined) return !!s.text
  if (s.entries !== undefined) return s.entries.length > 0
  if (s.groups !== undefined) return s.groups.length > 0
  return true
}
