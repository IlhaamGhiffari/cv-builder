import { moveIn } from '../cv.js'
import { urlError } from '../validate.js'
import { TextField, TextArea, BulletList, EntryList } from './fields.jsx'

export default function SectionEditor({ cv, sectionKey, setCV }) {
  const section = cv[sectionKey]
  const patch = (fn) => setCV((prev) => ({ ...prev, [sectionKey]: fn(prev[sectionKey]) }))
  const patchEntry = (i, fn) => patch((s) => ({ ...s, entries: s.entries.map((e, j) => (j === i ? fn(e) : e)) }))
  const patchGroup = (i, fn) => patch((s) => ({ ...s, groups: s.groups.map((g, j) => (j === i ? fn(g) : g)) }))
  const onMoveEntry = (i, d) => patch((s) => ({ ...s, entries: moveIn(s.entries, i, d) }))
  const onMoveGroup = (i, d) => patch((s) => ({ ...s, groups: moveIn(s.groups, i, d) }))

  switch (sectionKey) {
    case 'about':
      return <TextArea label="About Me" value={section.text} onChange={(v) => patch((s) => ({ ...s, text: v }))} />

    case 'education':
      return (
        <EntryList
          entries={section.entries}
          onAdd={() => patch((s) => ({ ...s, entries: [...s.entries, { school: '', degree: '', dates: '', gpa: '', courses: '' }] }))}
          onRemove={(i) => patch((s) => ({ ...s, entries: s.entries.filter((_, j) => j !== i) }))}
          onMove={onMoveEntry}
          renderEntry={(e, i) => (
            <>
              <TextField label="School" value={e.school} onChange={(v) => patchEntry(i, (x) => ({ ...x, school: v }))} />
              <TextField label="Degree" value={e.degree} onChange={(v) => patchEntry(i, (x) => ({ ...x, degree: v }))} />
              <TextField label="Dates" value={e.dates} onChange={(v) => patchEntry(i, (x) => ({ ...x, dates: v }))} />
              <TextField label="GPA" value={e.gpa} onChange={(v) => patchEntry(i, (x) => ({ ...x, gpa: v }))} />
              <TextArea label="Relevant Courses" value={e.courses} onChange={(v) => patchEntry(i, (x) => ({ ...x, courses: v }))} />
            </>
          )}
        />
      )

    case 'work':
    case 'organization':
      return (
        <EntryList
          entries={section.entries}
          onAdd={() => patch((s) => ({ ...s, entries: [...s.entries, { role: '', org: '', dates: '', bullets: [] }] }))}
          onRemove={(i) => patch((s) => ({ ...s, entries: s.entries.filter((_, j) => j !== i) }))}
          onMove={onMoveEntry}
          renderEntry={(e, i) => (
            <>
              <TextField label="Role" value={e.role} onChange={(v) => patchEntry(i, (x) => ({ ...x, role: v }))} />
              <TextField label="Organization / Company" value={e.org} onChange={(v) => patchEntry(i, (x) => ({ ...x, org: v }))} />
              <TextField label="Dates" value={e.dates} onChange={(v) => patchEntry(i, (x) => ({ ...x, dates: v }))} />
              <BulletList bullets={e.bullets} onChange={(v) => patchEntry(i, (x) => ({ ...x, bullets: v }))} />
            </>
          )}
        />
      )

    case 'certifications':
      return (
        <EntryList
          entries={section.entries}
          onAdd={() => patch((s) => ({ ...s, entries: [...s.entries, { title: '', issuer: '', date: '', url: '', credentialId: '' }] }))}
          onRemove={(i) => patch((s) => ({ ...s, entries: s.entries.filter((_, j) => j !== i) }))}
          onMove={onMoveEntry}
          renderEntry={(e, i) => (
            <>
              <TextField label="Title" value={e.title} onChange={(v) => patchEntry(i, (x) => ({ ...x, title: v }))} />
              <TextField label="Issuer" value={e.issuer} onChange={(v) => patchEntry(i, (x) => ({ ...x, issuer: v }))} />
              <TextField label="Date" value={e.date} onChange={(v) => patchEntry(i, (x) => ({ ...x, date: v }))} />
              <TextField label="URL" type="url" placeholder="https://" validate={urlError} value={e.url} onChange={(v) => patchEntry(i, (x) => ({ ...x, url: v }))} />
              <TextField label="Credential ID" value={e.credentialId} onChange={(v) => patchEntry(i, (x) => ({ ...x, credentialId: v }))} />
            </>
          )}
        />
      )

    case 'skills':
      return (
        <EntryList
          entries={section.groups}
          onAdd={() => patch((s) => ({ ...s, groups: [...s.groups, { label: '', items: '' }] }))}
          onRemove={(i) => patch((s) => ({ ...s, groups: s.groups.filter((_, j) => j !== i) }))}
          onMove={onMoveGroup}
          renderEntry={(g, i) => (
            <>
              <TextField label="Group (e.g. Languages)" value={g.label} onChange={(v) => patchGroup(i, (x) => ({ ...x, label: v }))} />
              <TextArea label="Items (comma-separated)" value={g.items} onChange={(v) => patchGroup(i, (x) => ({ ...x, items: v }))} />
            </>
          )}
        />
      )

    case 'projects':
      return (
        <EntryList
          entries={section.entries}
          onAdd={() => patch((s) => ({ ...s, entries: [...s.entries, { title: '', tagline: '', bullets: [] }] }))}
          onRemove={(i) => patch((s) => ({ ...s, entries: s.entries.filter((_, j) => j !== i) }))}
          onMove={onMoveEntry}
          renderEntry={(e, i) => (
            <>
              <TextField label="Title" value={e.title} onChange={(v) => patchEntry(i, (x) => ({ ...x, title: v }))} />
              <TextField label="Tagline" value={e.tagline} onChange={(v) => patchEntry(i, (x) => ({ ...x, tagline: v }))} />
              <BulletList bullets={e.bullets} onChange={(v) => patchEntry(i, (x) => ({ ...x, bullets: v }))} />
            </>
          )}
        />
      )

    case 'other':
      return (
        <EntryList
          entries={section.entries}
          onAdd={() => patch((s) => ({ ...s, entries: [...s.entries, { title: '', date: '', body: '' }] }))}
          onRemove={(i) => patch((s) => ({ ...s, entries: s.entries.filter((_, j) => j !== i) }))}
          onMove={onMoveEntry}
          renderEntry={(e, i) => (
            <>
              <TextField label="Title" value={e.title} onChange={(v) => patchEntry(i, (x) => ({ ...x, title: v }))} />
              <TextField label="Date" value={e.date} onChange={(v) => patchEntry(i, (x) => ({ ...x, date: v }))} />
              <TextArea label="Body" value={e.body} onChange={(v) => patchEntry(i, (x) => ({ ...x, body: v }))} />
            </>
          )}
        />
      )
  }
}
