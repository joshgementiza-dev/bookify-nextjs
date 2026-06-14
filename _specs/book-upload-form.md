# Book Upload Form

## Overview

A warm-toned, literary-aesthetic form on the `/add-book` route that lets users submit a new book. It collects a PDF file, an optional cover image, title, author, and a preferred AI voice assistant. On submit it shows a loading overlay while the upload processes.

The page already exists at `app/(public)/add-book/page.tsx` but is a stub — this spec replaces its contents with the full form.

---

## Route & File Targets

| File | Action |
|------|--------|
| `app/(public)/add-book/page.tsx` | Replace stub with form page |
| `components/BookUploadForm.tsx` | New — the form component |
| `components/LoadingOverlay.tsx` | New — full-screen loading overlay |

---

## Layout

- Outer container: `new-book-wrapper` (centred, `max-w-2xl`, `mt-12 mb-20`)
- Fields stacked with `space-y-8`
- Page heading above the form uses `page-title-xl` (IBM Plex Serif) — e.g. "Upload a New Book"

---

## Form Fields

### 1 — PDF File Upload

- Label: none (dropzone is self-labelling)
- Component: clickable `upload-dropzone` area
- Default state:
  - Icon: upload/file icon (`upload-dropzone-icon`)
  - Primary text: "Click to upload PDF" (`upload-dropzone-text`)
  - Hint: "PDF file (max 50MB)" (`upload-dropzone-hint`)
- Uploaded state (`upload-dropzone-uploaded`):
  - Replaces text with the filename
  - Shows a remove button (`upload-dropzone-remove`) with an × icon to clear the selection
- Validation: required; only `.pdf` MIME type; max 50 MB

### 2 — Cover Image Upload

- Same `upload-dropzone` structure as PDF field
- Icon: image/photo icon
- Primary text: "Click to upload cover image"
- Hint: "Leave empty to auto-generate from PDF"
- Uploaded state: shows image filename + remove button
- Validation: optional; `.jpg`, `.jpeg`, `.png`, `.webp` only; max 10 MB

### 3 — Title

- Label: "Title" (`form-label`)
- Input: `form-input` text field
- Placeholder: `ex: Rich Dad Poor Dad`
- Validation: required, min 2 characters, max 120 characters

### 4 — Author Name

- Label: "Author Name" (`form-label`)
- Input: `form-input` text field
- Placeholder: `ex: Robert Kiyosaki`
- Validation: required, min 2 characters, max 80 characters

### 5 — Voice Selector

- Label: "Choose Assistant Voice" (`form-label`)
- Two sub-groups with a group label each:
  - **Male Voices**: Dave, Daniel, Chris
  - **Female Voices**: Rachel, Sarah
- Each option is a radio card (`voice-selector-option`):
  - Displays voice name (bold) and a one-line description beneath it
  - Default state: `voice-selector-option-default`
  - Selected state: `voice-selector-option-selected` (warm tint + accent border)
- Options are laid out with `voice-selector-options` (flex, gap-4) within each group
- Validation: required (one voice must be selected)

#### Voice descriptions

| Voice | Description |
|-------|-------------|
| Dave | Warm and conversational |
| Daniel | Clear and professional |
| Chris | Calm and measured |
| Rachel | Friendly and approachable |
| Sarah | Bright and expressive |

---

## Submit Button

- Class: `form-btn`
- Label: "Begin Synthesis"
- Full width, `h-14`, brown background (`#663820`), white text, IBM Plex Serif, bold
- Disabled + shows spinner while submitting

---

## Loading Overlay

Shown while the form is submitting (`isSubmitting` state).

- Fixed full-screen backdrop: `loading-wrapper` (black/50 with blur)
- Inner card: `loading-shadow-wrapper` → `loading-shadow`
- Animated spinner: `loading-animation`
- Title: "Synthesising your book…" (`loading-title`)
- Optional progress items list: `loading-progress` / `loading-progress-item` / `loading-progress-status`
- Disappears when the async submit resolves or rejects

---

## Validation & Form Library

- Use **shadcn/ui `<Form>`** wrappers built on **react-hook-form**
- Schema validation via **zod**
- Field-level error messages render below the relevant field using shadcn `<FormMessage>`
- The zod schema must live in a co-located file or inside the component file — not in `lib/`

---

## Behaviour Notes

- The two file inputs are custom dropzones backed by hidden `<input type="file">` elements — do not use a third-party drag-and-drop library
- Clicking anywhere on the `upload-dropzone` div triggers the hidden file input
- Removing a selected file resets that field's value to `undefined`
- On successful submit, redirect the user to `/` (home page)
- On error, dismiss the overlay and show a toast or inline error — exact error handling pattern to be decided during implementation

---

## Design Constraints

- Use only CSS variables and the pre-built utility classes defined in `globals.css` — no hardcoded colour values except where the existing class already embeds one (e.g. `form-btn` uses `#663820`)
- Dark mode: CSS variables swap automatically; no additional dark-mode selectors needed
- Do not install new npm packages for this feature; react-hook-form and zod are already in the project
