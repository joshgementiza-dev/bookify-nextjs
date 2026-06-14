# Book Upload Form — Implementation Plan

## Context

The `/add-book` route currently renders a stub. This plan replaces it with a fully-functioning book upload form using the pre-built CSS utility classes already defined in `globals.css`. The form collects a PDF file, optional cover image, title, author, and voice selection, then shows a loading overlay on submit.

---

## Key Finding: Missing Dependencies

The spec states react-hook-form and zod are already installed — **they are not**. `package.json` only has `shadcn@^4.11.0` and `@base-ui/react`. Running `npx shadcn add form` will install react-hook-form, zod, @hookform/resolvers, and the shadcn Form component wrappers in one step.

---

## Files to Touch

| File | Action |
|------|--------|
| `components/BookUploadForm.tsx` | Create — main form (client component) |
| `components/LoadingOverlay.tsx` | Create — loading overlay (client component) |
| `app/(public)/add-book/page.tsx` | Replace stub with page layout + `<BookUploadForm>` |
| `components/ui/form.tsx` (auto-generated) | Created by `npx shadcn add form` |

---

## Step-by-Step Plan

### Step 1 — Install shadcn Form component

```
npx shadcn add form
```

This auto-installs: react-hook-form, zod, @hookform/resolvers, and generates `components/ui/form.tsx`.

**Confirmed by user:** use `npx shadcn add form` (not manual installs).

---

### Step 2 — Create `components/LoadingOverlay.tsx`

A `'use client'` component that accepts an `isOpen: boolean` prop and conditionally renders a fixed full-screen overlay using the existing CSS classes:

- `loading-wrapper` — fixed backdrop (black/50 blur)
- `loading-shadow-wrapper` + `loading-shadow` — centred white card
- `loading-animation` — spinning lucide-react `Loader2` icon
- `loading-title` — "Synthesising your book…"
- `loading-progress` / `loading-progress-item` / `loading-progress-status` — optional progress rows (e.g. "Uploading PDF", "Generating cover")

Returns `null` when `isOpen` is false.

---

### Step 3 — Create `components/BookUploadForm.tsx`

One `'use client'` file containing:

#### Zod schema (top of file)

```
pdfFile    — z.instanceof(File, { message: 'PDF is required' })
coverImage — z.instanceof(File).optional()
title      — z.string().min(2).max(120)
author     — z.string().min(2).max(80)
voice      — z.enum(['dave','daniel','chris','rachel','sarah'])
```

#### Voice data constant (top of file)

Two groups: Male (Dave, Daniel, Chris) and Female (Rachel, Sarah), each with a short description string.

#### `UploadDropzone` — inner sub-component (not exported)

Props: `value`, `onChange`, `accept`, `maxSizeMB`, `icon` (ReactNode), `label`, `hint`

Behaviour:
- Renders a `<div className="upload-dropzone ...">` wrapping a hidden `<input type="file">`
- Clicking the div triggers the hidden input via a ref
- When a file is selected, switches to `upload-dropzone-uploaded` state and shows filename + an `upload-dropzone-remove` ×-button
- Remove button calls `onChange(undefined)` and resets the hidden input value

#### `VoiceCard` — inner sub-component (not exported)

Props: `voice` (id, name, description), `selected: boolean`, `onSelect: () => void`

Renders a `<div>` with `voice-selector-option` + conditionally `voice-selector-option-selected` or `voice-selector-option-default`. Clicking calls `onSelect()`.

#### `BookUploadForm` — default export

- `useForm` with zodResolver and the schema above
- `useRouter` from `next/navigation` for redirect on success
- Local `isSubmitting` state drives `<LoadingOverlay>`
- On submit: set `isSubmitting = true`, await a 2-second simulated delay (`setTimeout` wrapped in a Promise), then redirect to `/` via `router.push('/')`. On unexpected error, clear `isSubmitting` and log the error. **Confirmed by user: stub only — no Server Action yet.**

Form JSX structure:
```
<Form>                           ← shadcn FormProvider wrapper
  <form className="space-y-8">
    <FormField name="pdfFile">   ← uses Controller internally
      <UploadDropzone ... />
    </FormField>
    <FormField name="coverImage">
      <UploadDropzone ... />
    </FormField>
    <FormField name="title">
      <label className="form-label">Title</label>
      <input className="form-input" placeholder="ex: Rich Dad Poor Dad" />
      <FormMessage />
    </FormField>
    <FormField name="author">
      <label className="form-label">Author Name</label>
      <input className="form-input" placeholder="ex: Robert Kiyosaki" />
      <FormMessage />
    </FormField>
    <FormField name="voice">
      <label className="form-label">Choose Assistant Voice</label>
      Male Voices group:
        <div className="voice-selector-options">
          {VOICES.male.map(v => <VoiceCard ... />)}
        </div>
      Female Voices group:
        <div className="voice-selector-options">
          {VOICES.female.map(v => <VoiceCard ... />)}
        </div>
      <FormMessage />
    </FormField>
    <button type="submit" className="form-btn" disabled={isSubmitting}>
      Begin Synthesis
    </button>
  </form>
</Form>
<LoadingOverlay isOpen={isSubmitting} />
```

---

### Step 4 — Update `app/(public)/add-book/page.tsx`

Replace the stub with a Server Component page that provides the layout and delegates interaction to the client form:

```tsx
export default function AddBookPage() {
  return (
    <main className="new-book">
      <div className="new-book-wrapper">
        <h1 style={{ fontFamily: 'IBM Plex Serif, serif' }} className="page-title-xl">
          Upload a New Book
        </h1>
        <BookUploadForm />
      </div>
    </main>
  )
}
```

This keeps the page itself as a Server Component — the client boundary lives inside `BookUploadForm`.

---

## Utilities to Reuse

- `cn()` from `@/lib/utils` — class merging where conditional classes are needed
- lucide-react icons — `Upload`, `ImageIcon`, `X`, `Loader2` (all already installed)
- shadcn `<Form>`, `<FormField>`, `<FormItem>`, `<FormControl>`, `<FormMessage>` from `@/components/ui/form`

---

## Verification

1. `npm run dev` → navigate to `/add-book`
2. Confirm form renders with all 5 fields
3. Upload a PDF → dropzone switches to filename + remove button; click × → resets
4. Upload a cover image → same behaviour; leave empty → no error on submit
5. Try submitting empty form → zod validation errors appear under each required field
6. Select a voice card → selected state (warm tint + accent border) applies
7. Fill all fields and submit → loading overlay appears, then redirect to `/`
8. `npm run build` → no TypeScript or ESLint errors
