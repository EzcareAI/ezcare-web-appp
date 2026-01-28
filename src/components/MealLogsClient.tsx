"use client";

import { useState, useCallback } from "react";
import type { Database } from "@/lib/supabase/types";
import EnhancedMealCard from "@/components/meals/EnhancedMealCard";
import ImageUpload from "@/components/meals/ImageUpload";
import MealDetailModal from "@/components/meals/MealDetailModal";

type MealLog = Database["public"]["Tables"]["meal_logs"]["Row"];

type FormState = {
  title: string;
  meal_type: string;
  notes: string;
  logged_at: string;
  score: string;
  image_url: string | null;
  image_path: string | null;
};

type FormErrors = {
  title?: string;
  score?: string;
  notes?: string;
  general?: string;
};

type Props = {
  initialLogs: MealLog[];
};

function nowAsInputValue() {
  const date = new Date();
  const pad = (n: number) => n.toString().padStart(2, "0");
  const yyyy = date.getFullYear();
  const mm = pad(date.getMonth() + 1);
  const dd = pad(date.getDate());
  const hh = pad(date.getHours());
  const min = pad(date.getMinutes());
  return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
}

const initialFormState: FormState = {
  title: "",
  meal_type: "balanced",
  notes: "",
  logged_at: nowAsInputValue(),
  score: "",
  image_url: null,
  image_path: null,
};

export default function MealLogsClient({ initialLogs }: Props) {
  const [logs, setLogs] = useState<MealLog[]>(initialLogs);
  const [form, setForm] = useState<FormState>({ ...initialFormState, logged_at: nowAsInputValue() });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [userId] = useState("demo-user-123");
  const [selectedMeal, setSelectedMeal] = useState<MealLog | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Clear success message after 3 seconds
  const showSuccess = useCallback((message: string) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(null), 3000);
  }, []);

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.title.trim()) {
      newErrors.title = "Title is required";
    } else if (form.title.length > 200) {
      newErrors.title = "Title must be less than 200 characters";
    }

    if (form.score) {
      const scoreNum = parseInt(form.score, 10);
      if (isNaN(scoreNum) || scoreNum < 0 || scoreNum > 100) {
        newErrors.score = "Score must be between 0 and 100";
      }
    }

    if (form.notes.length > 1000) {
      newErrors.notes = "Notes must be less than 1000 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const refresh = async (): Promise<boolean> => {
    try {
      const res = await fetch("/api/meal-logs", { cache: "no-store" });
      if (!res.ok) {
        throw new Error("Failed to fetch");
      }
      const payload = await res.json();
      setLogs(payload.data ?? []);
      return true;
    } catch (error) {
      console.error('Error refreshing meal logs:', error);
      setErrors({ general: "Could not refresh meal logs. Please check your connection." });
      return false;
    }
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setErrors({});
    setLoading(true);

    const payload = {
      title: form.title.trim(),
      meal_type: form.meal_type,
      notes: form.notes.trim() || null,
      logged_at: form.logged_at ? new Date(form.logged_at).toISOString() : undefined,
      score: form.score ? parseInt(form.score, 10) : null,
      image_url: form.image_url,
      image_path: form.image_path,
    };

    const endpoint = editingId ? `/api/meal-logs/${editingId}` : "/api/meal-logs";
    const method = editingId ? "PUT" : "POST";

    try {
      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message ?? "Unable to save meal log.");
      }

      await refresh();
      showSuccess(editingId ? "Meal log updated successfully!" : "Meal log saved successfully!");
      resetForm();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to save meal log. Please try again.";
      setErrors({ general: message });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({ ...initialFormState, logged_at: nowAsInputValue() });
    setErrors({});
  };

  const startEdit = (log: MealLog) => {
    setEditingId(log.id);
    setForm({
      title: log.title,
      meal_type: log.meal_type ?? "balanced",
      notes: log.notes ?? "",
      logged_at: log.logged_at ? log.logged_at.slice(0, 16) : nowAsInputValue(),
      score: log.score?.toString() ?? "",
      image_url: log.image_url ?? null,
      image_path: log.image_path ?? null,
    });
    setErrors({});
    // Scroll to form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteLog = async (id: string) => {
    setLoading(true);
    setErrors({});

    try {
      const res = await fetch(`/api/meal-logs/${id}`, { method: "DELETE" });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message ?? "Unable to delete meal log.");
      }

      await refresh();
      showSuccess("Meal log deleted successfully!");
      setDeleteConfirmId(null);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to delete meal log. Please try again.";
      setErrors({ general: message });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (id: string) => {
    setDeleteConfirmId(id);
  };

  const confirmDelete = () => {
    if (deleteConfirmId) {
      deleteLog(deleteConfirmId);
    }
  };

  return (
    <div className="space-y-4">
      {/* Success Message */}
      {successMessage && (
        <div className="rounded-xl bg-green-50 border border-green-200 p-4 flex items-center gap-3">
          <svg className="w-5 h-5 text-green-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <p className="text-sm text-green-800">{successMessage}</p>
        </div>
      )}

      {/* General Error Message */}
      {errors.general && (
        <div className="rounded-xl bg-red-50 border border-red-200 p-4 flex items-center gap-3">
          <svg className="w-5 h-5 text-red-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-red-800">{errors.general}</p>
        </div>
      )}

      {/* Form */}
      <form onSubmit={submit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm" noValidate>
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-slate-900">
            {editingId ? "Edit Meal Log" : "Log a New Meal"}
          </h3>
          {editingId && (
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
              Editing
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="meal-title" className="text-sm font-medium text-slate-700">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            id="meal-title"
            required
            value={form.title}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, title: e.target.value }));
              if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
            }}
            placeholder="e.g., Salmon with vegetables"
            maxLength={200}
            className={`h-11 rounded-lg border px-3 text-sm outline-none transition-colors ${errors.title
                ? 'border-red-300 focus:border-red-500 bg-red-50'
                : 'border-slate-200 focus:border-[#00BCD4]'
              }`}
            aria-invalid={!!errors.title}
            aria-describedby={errors.title ? "title-error" : undefined}
          />
          {errors.title && (
            <p id="title-error" className="text-xs text-red-600">{errors.title}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-slate-700">Meal Image</label>
          <ImageUpload
            userId={userId}
            currentImageUrl={form.image_url}
            currentImagePath={form.image_path}
            onImageChange={(url, path) => setForm((prev) => ({ ...prev, image_url: url, image_path: path }))}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="meal-type" className="text-sm font-medium text-slate-700">Meal Type</label>
            <select
              id="meal-type"
              value={form.meal_type}
              onChange={(e) => setForm((prev) => ({ ...prev, meal_type: e.target.value }))}
              className="h-11 rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-[#00BCD4] transition-colors"
            >
              <option value="breakfast">🌅 Breakfast</option>
              <option value="lunch">☀️ Lunch</option>
              <option value="dinner">🌙 Dinner</option>
              <option value="snack">🍎 Snack</option>
              <option value="balanced">🥗 Balanced</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="logged-at" className="text-sm font-medium text-slate-700">Date & Time</label>
            <input
              id="logged-at"
              type="datetime-local"
              value={form.logged_at}
              onChange={(e) => setForm((prev) => ({ ...prev, logged_at: e.target.value }))}
              className="h-11 rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-[#00BCD4] transition-colors"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="meal-score" className="text-sm font-medium text-slate-700">
            Nutrition Score <span className="text-slate-400">(0-100, optional)</span>
          </label>
          <div className="relative">
            <input
              id="meal-score"
              type="number"
              min="0"
              max="100"
              value={form.score}
              onChange={(e) => {
                setForm((prev) => ({ ...prev, score: e.target.value }));
                if (errors.score) setErrors((prev) => ({ ...prev, score: undefined }));
              }}
              placeholder="85"
              className={`h-11 w-full rounded-lg border px-3 text-sm outline-none transition-colors ${errors.score
                  ? 'border-red-300 focus:border-red-500 bg-red-50'
                  : 'border-slate-200 focus:border-[#00BCD4]'
                }`}
              aria-invalid={!!errors.score}
              aria-describedby={errors.score ? "score-error" : "score-hint"}
            />
            {form.score && !errors.score && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <span className={`text-xs font-medium px-2 py-1 rounded ${parseInt(form.score) >= 80 ? 'bg-green-100 text-green-700' :
                    parseInt(form.score) >= 60 ? 'bg-yellow-100 text-yellow-700' :
                      parseInt(form.score) >= 40 ? 'bg-orange-100 text-orange-700' :
                        'bg-red-100 text-red-700'
                  }`}>
                  {parseInt(form.score) >= 80 ? 'Excellent' :
                    parseInt(form.score) >= 60 ? 'Good' :
                      parseInt(form.score) >= 40 ? 'Fair' : 'Needs work'}
                </span>
              </div>
            )}
          </div>
          {errors.score ? (
            <p id="score-error" className="text-xs text-red-600">{errors.score}</p>
          ) : (
            <p id="score-hint" className="text-xs text-slate-500">
              Rate the nutritional quality of this meal
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="meal-notes" className="text-sm font-medium text-slate-700">
            Notes <span className="text-slate-400">(optional)</span>
          </label>
          <textarea
            id="meal-notes"
            value={form.notes}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, notes: e.target.value }));
              if (errors.notes) setErrors((prev) => ({ ...prev, notes: undefined }));
            }}
            placeholder="How did this meal make you feel? Any ingredients to note?"
            maxLength={1000}
            className={`min-h-20 rounded-lg border px-3 py-2 text-sm outline-none resize-none transition-colors ${errors.notes
                ? 'border-red-300 focus:border-red-500 bg-red-50'
                : 'border-slate-200 focus:border-[#00BCD4]'
              }`}
            aria-invalid={!!errors.notes}
          />
          {errors.notes && (
            <p className="text-xs text-red-600">{errors.notes}</p>
          )}
          <p className="text-xs text-slate-500">{form.notes.length}/1000 characters</p>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="h-11 flex-1 rounded-xl bg-[#00BCD4] hover:bg-[#00ACC1] text-white font-semibold transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span>Saving...</span>
              </>
            ) : (
              <span>{editingId ? "Update Meal Log" : "Save Meal Log"}</span>
            )}
          </button>
          {editingId && (
            <button
              type="button"
              className="h-11 rounded-xl border border-slate-300 px-6 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Meal Logs List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-slate-900">Recent Logs</h3>
          <span className="text-sm text-slate-500">{logs.length} meals</span>
        </div>

        {logs.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 p-8 text-center">
            <div className="text-4xl mb-3">🍽️</div>
            <h4 className="font-semibold text-slate-900 mb-1">No meals logged yet</h4>
            <p className="text-sm text-slate-600 mb-4">
              Start tracking your meals to monitor your nutrition and improve your health score.
            </p>
            <div className="text-xs text-slate-500">
              Use the form above to log your first meal
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {logs.map((log) => (
              <EnhancedMealCard
                key={log.id}
                log={log}
                onEdit={startEdit}
                onDelete={handleDeleteClick}
                onOpenDetail={setSelectedMeal}
                loading={loading}
              />
            ))}
          </div>
        )}
      </div>

      {/* Meal Detail Modal */}
      {selectedMeal && (
        <MealDetailModal
          meal={selectedMeal}
          onClose={() => setSelectedMeal(null)}
          onEdit={startEdit}
          onDelete={handleDeleteClick}
        />
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setDeleteConfirmId(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
        >
          <div
            className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center mb-4">
              <div className="mx-auto w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-3">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <h3 id="delete-modal-title" className="text-lg font-semibold text-slate-900">Delete Meal Log?</h3>
            </div>
            <p className="text-sm text-slate-600 mb-6 text-center">
              This action cannot be undone. The meal log and any associated images will be permanently deleted.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setDeleteConfirmId(null)}
                className="flex-1 h-11 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={loading}
                className="flex-1 h-11 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    <span>Deleting...</span>
                  </>
                ) : (
                  <span>Delete</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
