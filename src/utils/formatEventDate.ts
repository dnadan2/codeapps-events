export function formatEventDate(value: string) {
  const date = new Date(value)
  const hasTime = /T(?!00:00)\d{2}:\d{2}/.test(value)

  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    ...(hasTime ? { hour: 'numeric' as const, minute: '2-digit' as const } : {}),
  }).format(date)
}
