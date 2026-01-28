import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import PremiumGate from '../PremiumGate'

const mockUseEntitlement = vi.fn()

// Mock the context hook
vi.mock('@/contexts/EntitlementContext', () => ({
    useEntitlement: () => mockUseEntitlement()
}))

// Mock Link
vi.mock('next/link', () => ({
    default: ({ children, href, className }: any) => (
        <a href={href} className={className}>
            {children}
        </a>
    ),
}))

describe('PremiumGate', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('renders loading state', () => {
        mockUseEntitlement.mockReturnValue({ loading: true, isPremium: false })
        const { container } = render(<PremiumGate>Content</PremiumGate>)
        // Loading state is an animate-pulse div
        // We look for a div with animate-pulse class.
        // container.firstChild might be it.
        expect(container.querySelector('.animate-pulse')).toBeInTheDocument()
    })

    it('renders children when premium', () => {
        mockUseEntitlement.mockReturnValue({ loading: false, isPremium: true })
        render(<PremiumGate><div>Secret Content</div></PremiumGate>)
        expect(screen.getByText('Secret Content')).toBeInTheDocument()
        expect(screen.queryByText(/upgrade to premium/i)).not.toBeInTheDocument()
    })

    it('renders default fallback when not premium', () => {
        mockUseEntitlement.mockReturnValue({ loading: false, isPremium: false })
        render(<PremiumGate><div>Secret Content</div></PremiumGate>)
        expect(screen.queryByText('Secret Content')).not.toBeInTheDocument()
        expect(screen.getByText(/premium feature/i)).toBeInTheDocument()
        expect(screen.getByRole('link', { name: /start 7-day free trial/i })).toBeInTheDocument()
    })

    it('renders custom fallback when provided', () => {
        mockUseEntitlement.mockReturnValue({ loading: false, isPremium: false })
        render(
            <PremiumGate fallback={<div>Custom Fallback</div>}>
                <div>Secret Content</div>
            </PremiumGate>
        )
        expect(screen.queryByText('Secret Content')).not.toBeInTheDocument()
        expect(screen.getByText('Custom Fallback')).toBeInTheDocument()
    })

    it('renders blur view when blur prop is true', () => {
        mockUseEntitlement.mockReturnValue({ loading: false, isPremium: false })
        render(
            <PremiumGate blur={true}>
                <div>Secret Content</div>
            </PremiumGate>
        )
        // Content is present but blurred
        expect(screen.getByText('Secret Content')).toBeInTheDocument()
        // And the overlay
        expect(screen.getByText(/unlock full access/i)).toBeInTheDocument()
        expect(screen.getByRole('link', { name: /upgrade to premium/i })).toBeInTheDocument()
    })
})
