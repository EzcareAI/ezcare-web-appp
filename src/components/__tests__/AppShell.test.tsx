import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import AppShell from '../AppShell'

const mockPush = vi.fn()
const mockPathname = vi.fn()

vi.mock('next/navigation', () => ({
    useRouter: () => ({
        push: mockPush,
    }),
    usePathname: () => mockPathname(),
}))

// Mock Link since it's used
vi.mock('next/link', () => ({
    default: ({ children, href, className, ...props }: any) => (
        <a href={href} className={className} {...props}>
            {children}
        </a>
    ),
}))

describe('AppShell', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        mockPathname.mockReturnValue('/app')
    })

    it('renders children correctly', () => {
        render(<AppShell><div>Test Content</div></AppShell>)
        expect(screen.getByText('Test Content')).toBeInTheDocument()
        expect(screen.getByText('EZCare')).toBeInTheDocument()
    })

    it('highlights active navigation item', () => {
        mockPathname.mockReturnValue('/chat')
        render(<AppShell><div>Content</div></AppShell>)

        // Query by role link doesn't work well with custom Link mock if we don't ensure it renders an <a>
        // But our mock renders <a> so getByRole('link') should work.
        // However, the text is inside spans. getByRole('link', { name: "Chat" }) should work if text is accessible.

        const chatLink = screen.getByRole('link', { name: /chat/i })
        // Check if aria-current is page
        expect(chatLink).toHaveAttribute('aria-current', 'page')

        const homeLink = screen.getByRole('link', { name: /home/i })
        expect(homeLink).not.toHaveAttribute('aria-current')
    })

    it('opens and closes quick actions', () => {
        render(<AppShell><div>Content</div></AppShell>)

        // Open
        const quickActionsBtn = screen.getByLabelText(/quick actions/i)
        fireEvent.click(quickActionsBtn)

        expect(screen.getByText('Morning check-in')).toBeInTheDocument()

        // Close via Close button
        fireEvent.click(screen.getByRole('button', { name: /close/i }))
        expect(screen.queryByText('Morning check-in')).not.toBeInTheDocument()
    })

    it('navigates on quick action click', () => {
        render(<AppShell><div>Content</div></AppShell>)

        // Open
        fireEvent.click(screen.getByLabelText(/quick actions/i))

        // Click action
        // The quick action is a button
        const actionBtn = screen.getByText('Morning check-in').closest('button')!
        fireEvent.click(actionBtn)

        expect(mockPush).toHaveBeenCalledWith('/check-in/morning')
        // Modal should close
        expect(screen.queryByText('Morning check-in')).not.toBeInTheDocument()
    })
})
