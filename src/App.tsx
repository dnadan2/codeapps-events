import { useEffect, useState } from 'react'
import { New_eventsService } from './generated/services/New_eventsService'
import type { New_events } from './generated/models/New_eventsModel'

function App() {
  const [events, setEvents] = useState<New_events[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    New_eventsService.getAll()
      .then((result) => setEvents(result.data ?? []))
      .catch(() => setError('Could not load events.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <main>
      <h1>Events</h1>
      {loading && <img src="/vite.svg" className="logo-spin" alt="Loading events" />}
      {error && <p>{error}</p>}
      {!loading && !error && (
        <table>
          <thead>
            <tr><th>Event</th><th>Date</th><th>Location</th><th>Price</th></tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event.new_eventid}>
                <td>{event.new_eventname}</td>
                <td>{event.new_date ?? ''}</td>
                <td>{event.new_location ?? ''}</td>
                <td>{event.new_price ?? ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  )
}

export default App
