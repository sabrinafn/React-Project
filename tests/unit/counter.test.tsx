import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import App from '../../src/App'

afterEach(cleanup)

test('increments the counter when its button is clicked', () => {
  render(<App />)

  fireEvent.click(screen.getByRole('button', { name: 'Count is 0' }))

  expect(screen.getByRole('button', { name: 'Count is 1' })).toBeDefined()
})
