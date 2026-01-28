import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import MealLogsClient from '../MealLogsClient'

// Mock Child Components
vi.mock('@/components/meals/EnhancedMealCard', () => ({
    default: ({ log, onEdit, onDelete }: any) => (
        <div data-testid={`meal-card-${log.id}`}>
            <span>{log.title}</span>
            <button onClick={() => onEdit(log)}>Edit</button>
            <button onClick={() => onDelete(log.id)}>Delete</button>
        </div>
    )
}))

vi.mock('@/components/meals/ImageUpload', () => ({
    default: () => <div data-testid="image-upload">Image Upload Mock</div>
}))

vi.mock('@/components/meals/MealDetailModal', () => ({
    default: () => <div data-testid="meal-detail-modal">Modal Mock</div>
}))

// Mock fetch
const mockFetch = vi.fn()
global.fetch = mockFetch

describe('MealLogsClient', () => {
    // Partial mock of MealLog
    const initialLogs: any[] = [
        { id: '1', title: 'Start Meal', meal_type: 'breakfast', notes: 'Yummy', logged_at: '2023-01-01T10:00:00', score: 90, image_url: null, image_path: null }
    ]

    beforeEach(() => {
        vi.clearAllMocks()
        // Default success for refresh
        mockFetch.mockResolvedValue({
            ok: true,
            json: async () => ({ data: [] })
        })
        // Mock scroll
        window.scrollTo = vi.fn()
    })

    it('renders initial logs', () => {
        render(<MealLogsClient initialLogs={initialLogs} />)
        expect(screen.getByText('Start Meal')).toBeInTheDocument()
        expect(screen.getByText('1 meals')).toBeInTheDocument()
    })

    it('validates form submission', async () => {
        render(<MealLogsClient initialLogs={[]} />)

        const saveBtn = screen.getByRole('button', { name: /save meal log/i })
        fireEvent.click(saveBtn)

        // Validation Error (Text depends on component implementation)
        expect(await screen.findByText('Title is required')).toBeInTheDocument()

        // Fill title
        fireEvent.change(screen.getByLabelText(/title/i), { target: { value: 'New Meal' } })
        fireEvent.click(saveBtn)

        // Should pass validation calling mockFetch
        await waitFor(() => {
            expect(mockFetch).toHaveBeenCalledWith('/api/meal-logs', expect.objectContaining({
                method: 'POST',
                body: expect.stringContaining('"title":"New Meal"')
            }))
        })
    })

    it('handles successful creation', async () => {
        // First call is POST, second call is refresh (implicit inside component submit logic: await refresh())
        // We set up mockFetch to handle multiple calls if needed, but resolvedValue returns promise which can be used multiple times if simple value.
        // But json() is called.
        // Let's use mockImplementation to return new response objects

        mockFetch
            .mockResolvedValueOnce({
                ok: true,
                json: async () => ({ data: null }) // POST response
            })
            .mockResolvedValueOnce({
                ok: true,
                json: async () => ({ data: [{ id: '2', title: 'Test Meal' }] }) // Refresh response
            })

        render(<MealLogsClient initialLogs={[]} />)

        fireEvent.change(screen.getByLabelText(/title/i), { target: { value: 'Test Meal' } })
        fireEvent.click(screen.getByRole('button', { name: /save meal log/i }))

        await waitFor(() => {
            expect(screen.getByText('Meal log saved successfully!')).toBeInTheDocument()
        })

        // Should update list
        // expect(screen.getByText('1 meals')).toBeInTheDocument() // If refresh worked and updated state
    })

    it('handles delete flow', async () => {
        render(<MealLogsClient initialLogs={initialLogs} />)


        const deleteBtn = screen.getByRole('button', { name: 'Delete' })
        fireEvent.click(deleteBtn)

        // Check confirmation modal
        expect(screen.getByText('Delete Meal Log?')).toBeInTheDocument()

        // Confirm delete - duplicate "Delete" text on screen now (one in card, one in modal)
        // Modal one is usually last or distinct container.
        // screen.getByRole('dialog') -> within...

        const dialog = screen.getByRole('dialog')
        const confirmBtn = within(dialog).getByRole('button', { name: 'Delete' })

        mockFetch.mockResolvedValueOnce({ ok: true, json: async () => ({}) }) // DELETE response

        fireEvent.click(confirmBtn)

        await waitFor(() => {
            expect(mockFetch).toHaveBeenCalledWith('/api/meal-logs/1', expect.objectContaining({ method: 'DELETE' }))
            expect(screen.getByText('Meal log deleted successfully!')).toBeInTheDocument()
        })
    })

    it('handles edit flow', async () => {
        render(<MealLogsClient initialLogs={initialLogs} />)

        // Click edit
        const editBtn = screen.getByText('Edit')
        fireEvent.click(editBtn)

        // Check form populated
        expect(screen.getByLabelText(/title/i)).toHaveValue('Start Meal')
        expect(screen.getByRole('button', { name: /update meal log/i })).toBeInTheDocument()

        // Update
        fireEvent.change(screen.getByLabelText(/title/i), { target: { value: 'Updated Meal' } })

        mockFetch.mockResolvedValueOnce({ ok: true, json: async () => ({}) }) // PUT response

        fireEvent.click(screen.getByRole('button', { name: /update meal log/i }))

        await waitFor(() => {
            expect(mockFetch).toHaveBeenCalledWith('/api/meal-logs/1', expect.objectContaining({
                method: 'PUT',
                body: expect.stringContaining('"title":"Updated Meal"')
            }))
            expect(screen.getByText('Meal log updated successfully!')).toBeInTheDocument()
        })
    })
})

// Helper shim for within if not imported
import { within } from '@testing-library/react'
