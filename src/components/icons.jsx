const base = {
  width: 16,
  height: 16,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
}

const make = (d) => function Icon(props) {
  return <svg {...base} {...props}>{d}</svg>
}

export const ChevronIcon = make(<path d="m9 6 6 6-6 6" />)
export const UpIcon = make(<path d="m6 15 6-6 6 6" />)
export const DownIcon = make(<path d="m6 9 6 6 6-6" />)
export const TrashIcon = make(<><path d="M4 7h16" /><path d="M10 11v6M14 11v6" /><path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12" /><path d="M9 7V4h6v3" /></>)
export const PlusIcon = make(<path d="M12 5v14M5 12h14" />)
export const XIcon = make(<path d="M6 6l12 12M18 6 6 18" />)
export const DownloadIcon = make(<><path d="M12 4v11" /><path d="m7 10 5 5 5-5" /><path d="M5 20h14" /></>)
export const UploadIcon = make(<><path d="M12 15V4" /><path d="m7 9 5-5 5 5" /><path d="M5 20h14" /></>)
export const SaveIcon = make(<><path d="M12 4v11" /><path d="m7 10 5 5 5-5" /><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" /></>)
