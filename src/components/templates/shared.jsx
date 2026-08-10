export function separated(items, sep = ' | ') {
  return items.flatMap((it, i) => (i ? [<span key={`s${i}`}>{sep}</span>, it] : [it]))
}
