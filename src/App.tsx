import { useEffect, useState } from 'react'
import { eventsService } from './generated/services/EventsService'
import type { New_events } from './generated/models/New_eventsModel'
import { formatEventDate } from './utils/formatEventDate'

function App() {
  const [events, setEvents] = useState<New_events[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    eventsService.getAll()
      .then((result) => setEvents(result.data ?? []))
      .catch(() => setError('Could not load events.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="events-page">
      <nav className="tabs" aria-label="Pages">
        <span className="tab tab-active" aria-current="page">Events</span>
      </nav>

      <main className="events-list">
        {loading && <img src="/vite.svg" className="logo-spin" alt="Loading events" />}
        {error && <p role="alert">{error}</p>}
        {!loading && !error && events.map((event) => {
          const date = new Date(event.new_date)

          return (
            <article className="event-card" key={event.new_eventid}>
              <div className="event-calendar-date" aria-hidden="true">
                <span>{new Intl.DateTimeFormat('en-GB', { month: 'short' }).format(date)}</span>
                <strong>{date.getDate()}</strong>
              </div>
              <div className="event-details">
                <h2>{event.new_eventname}</h2>
                <p>{formatEventDate(event.new_date)}</p>
                <p className="event-location">{event.new_location}</p>
              </div>
            </article>
          )
        })}
      </main>
    </div>
  )
}

export default App
