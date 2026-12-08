import { render, screen, within } from '@testing-library/react'
import App from '../src/App'
import { eventsService } from '../src/generated/services/EventsService'
import { afterEach, describe, expect, it, jest } from '@jest/globals'
import { IOperationResult } from '@microsoft/power-apps/data'
import { New_events } from '../src/generated/models/New_eventsModel'

jest.mock('@microsoft/power-apps/data', () => ({
  getClient: () => ({}),
}))

describe('events page', () => {
  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('loads all events and renders their information in table rows', async () => {
    const getAll = jest.spyOn(eventsService, 'getAll')
    const data: IOperationResult<Partial<New_events>[]> = {
      data: [
      {
        new_eventid: 'event-1', new_eventname: 'name-1',
        new_date: '2026-07-12', new_location: 'location-1', new_price: 12,
      },
      {
        new_eventid: 'event-2', new_eventname: 'name-2',
        new_date: '2026-08-03', new_location: 'location-2', new_price: 0,
      },
    ],
    success: true,
    }

    getAll.mockImplementation(() => Promise.resolve(data as IOperationResult<New_events[]>))

    render(<App />)

    const name1Row = await screen.findByRole('row', { name: /name-1/ })
    const name2Row = await screen.findByRole('row', { name: /name-2/ })
    expect(within(name1Row).getAllByRole('cell').map((cell) => cell.textContent)).toEqual([
      'name-1', '2026-07-12', 'location-1', '12',
    ])
    expect(within(name2Row).getAllByRole('cell').map((cell) => cell.textContent)).toEqual([
      'name-2', '2026-08-03', 'location-2', '0',
    ])
  })

  it('shows an error when loading events fails', async () => {
    const getAll = jest.spyOn(eventsService, 'getAll')
    getAll.mockImplementation((() => Promise.reject(new Error('offline'))))

    render(<App />)

    expect(await screen.findByText('Could not load events.')).toBeTruthy()
    expect(screen.queryByRole('table')).toBeNull()
    expect(screen.queryByAltText('Loading events')).toBeNull()
  })

  it('shows the logo spinner while events are loading', () => {
    const getAll = jest.spyOn(eventsService, 'getAll')
    getAll.mockImplementation((() => new Promise(() => {})))

    render(<App />)

    const spinner = screen.getByAltText('Loading events')
    expect(spinner.classList.contains('logo-spin')).toBe(true)
  })
})
