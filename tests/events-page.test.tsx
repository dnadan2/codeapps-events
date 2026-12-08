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

  it('displays events', async () => {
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

    const firstEvent = (await screen.findByRole('heading', { name: 'name-1' })).closest('article')!
    const secondEvent = screen.getByRole('heading', { name: 'name-2' }).closest('article')!

    expect(within(firstEvent).getByRole('heading', { name: 'name-1' })).toBeTruthy()
    expect(within(firstEvent).getByText(/12 Jul/)).toBeTruthy()
    expect(within(firstEvent).getByText('location-1')).toBeTruthy()
    expect(within(secondEvent).getByRole('heading', { name: 'name-2' })).toBeTruthy()
    expect(within(secondEvent).getByText(/3 Aug/)).toBeTruthy()
    expect(within(secondEvent).getByText('location-2')).toBeTruthy()
  })

  it('shows an error when loading events fails', async () => {
    const getAll = jest.spyOn(eventsService, 'getAll')
    getAll.mockImplementation((() => Promise.reject(new Error('offline'))))

    render(<App />)

    expect(await screen.findByText('Could not load events.')).toBeTruthy()
    expect(screen.queryByRole('article')).toBeNull()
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
