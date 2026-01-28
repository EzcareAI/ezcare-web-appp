import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ProgressBar from '../ProgressBar'

describe('ProgressBar', () => {
    it('renders correctly with given value', () => {
        render(<ProgressBar value={0.5} />)
        expect(screen.getByText('50%')).toBeInTheDocument()
    })

    it('clamps value between 0 and 1', () => {
        const { rerender } = render(<ProgressBar value={1.5} />)
        expect(screen.getByText('100%')).toBeInTheDocument()

        rerender(<ProgressBar value={-0.5} />)
        expect(screen.getByText('0%')).toBeInTheDocument()
    })
})
