import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import AuthForm from '../AuthForm'

// Mocks
const mockPush = vi.fn()
const mockReplace = vi.fn()
const mockSearchParams = { get: vi.fn() }

vi.mock('next/navigation', () => ({
    useRouter: () => ({
        push: mockPush,
        replace: mockReplace,
    }),
    useSearchParams: () => mockSearchParams,
}))

const mockSignInWithPassword = vi.fn()
const mockSignUp = vi.fn()
const mockFrom = vi.fn()
const mockInsert = vi.fn()

// Chain for supabase.from().insert()
mockFrom.mockReturnValue({
    insert: mockInsert
})

vi.mock('@/lib/supabase/client', () => ({
    getSupabaseBrowserClient: () => ({
        auth: {
            signInWithPassword: mockSignInWithPassword,
            signUp: mockSignUp,
        },
        from: mockFrom,
    }),
}))

vi.mock('@/lib/auth/mock', () => ({
    isDevelopment: false,
}))

describe('AuthForm', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        mockSearchParams.get.mockReturnValue(null) // Default redirect
        mockInsert.mockResolvedValue({}) // Default successful insert
    })

    it('renders sign in form correctly', () => {
        render(<AuthForm mode="signin" />)
        expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
        expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
        expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
    })

    it('renders sign up form correctly', () => {
        render(<AuthForm mode="signup" />)
        expect(screen.getByRole('button', { name: /create account/i })).toBeInTheDocument()
    })

    it('handles sign in submission successfully', async () => {
        mockSignInWithPassword.mockResolvedValue({
            data: { session: { user: { id: '123' } } },
            error: null,
        })

        render(<AuthForm mode="signin" />)

        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'test@example.com' } })
        fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password123' } })

        fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

        expect(screen.getByRole('button', { name: /working/i })).toBeDisabled()

        await waitFor(() => {
            expect(mockSignInWithPassword).toHaveBeenCalledWith({
                email: 'test@example.com',
                password: 'password123',
            })
        })

        await waitFor(() => {
            expect(mockReplace).toHaveBeenCalledWith('/app')
        })
    })

    it('handles sign in error', async () => {
        mockSignInWithPassword.mockResolvedValue({
            data: { session: null },
            error: { message: 'Invalid credentials' },
        })

        render(<AuthForm mode="signin" />)

        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'test@example.com' } })
        fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password123' } })
        fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

        await waitFor(() => {
            expect(screen.getByText(/sign in failed: invalid credentials/i)).toBeInTheDocument()
        })
    })

    it('handles sign up submission successfully', async () => {
        mockSignUp.mockResolvedValue({
            data: { user: { id: '123', email: 'test@example.com' }, session: { user: { id: '123' } } },
            error: null,
        })

        render(<AuthForm mode="signup" />)

        fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'test@example.com' } })
        fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password123' } })

        fireEvent.click(screen.getByRole('button', { name: /create account/i }))

        await waitFor(() => {
            expect(mockSignUp).toHaveBeenCalled()
        })

        // Check if it creates a profile (based on the code implementation)
        await waitFor(() => {
            expect(mockFrom).toHaveBeenCalledWith('profiles')
            expect(mockInsert).toHaveBeenCalledWith({
                user_id: '123',
                full_name: 'test',
            })
        })

        await waitFor(() => {
            expect(mockReplace).toHaveBeenCalledWith('/app')
        })
    })
})
