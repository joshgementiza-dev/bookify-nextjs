'use client'

import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useRouter } from 'next/navigation'
import { Upload, ImageIcon, X } from 'lucide-react'

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'
import LoadingOverlay from '@/components/LoadingOverlay'
import { cn } from '@/lib/utils'

// ---------------------------------------------------------------------------
// Schema
// ---------------------------------------------------------------------------

const bookUploadSchema = z.object({
  pdfFile: z.instanceof(typeof window !== 'undefined' ? File : Object as unknown as typeof File, {
    message: 'A PDF file is required',
  }),
  coverImage: z
    .instanceof(typeof window !== 'undefined' ? File : Object as unknown as typeof File)
    .optional(),
  title: z.string().min(2, 'Title must be at least 2 characters').max(120),
  author: z.string().min(2, 'Author must be at least 2 characters').max(80),
  voice: z.enum(['dave', 'daniel', 'chris', 'rachel', 'sarah'], {
    message: 'Please select a voice',
  }),
})

type BookUploadValues = z.infer<typeof bookUploadSchema>

// ---------------------------------------------------------------------------
// Voice data
// ---------------------------------------------------------------------------

const VOICES = {
  male: [
    { id: 'dave' as const, name: 'Dave', description: 'Warm and conversational' },
    { id: 'daniel' as const, name: 'Daniel', description: 'Clear and professional' },
    { id: 'chris' as const, name: 'Chris', description: 'Calm and measured' },
  ],
  female: [
    { id: 'rachel' as const, name: 'Rachel', description: 'Friendly and approachable' },
    { id: 'sarah' as const, name: 'Sarah', description: 'Bright and expressive' },
  ],
}

// ---------------------------------------------------------------------------
// UploadDropzone
// ---------------------------------------------------------------------------

interface UploadDropzoneProps {
  value: File | undefined
  onChange: (file: File | undefined) => void
  accept: string
  maxSizeMB: number
  icon: React.ReactNode
  label: string
  hint: string
  error?: boolean
}

function UploadDropzone({
  value,
  onChange,
  accept,
  maxSizeMB,
  icon,
  label,
  hint,
  error,
}: UploadDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  function handleClick() {
    inputRef.current?.click()
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > maxSizeMB * 1024 * 1024) return
    onChange(file)
  }

  function handleRemove(e: React.MouseEvent) {
    e.stopPropagation()
    onChange(undefined)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div
      onClick={handleClick}
      className={cn(
        'upload-dropzone border-2 border-dashed border-[var(--border-medium)]',
        value && 'upload-dropzone-uploaded',
        error && 'border-red-400',
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={handleChange}
      />
      {value ? (
        <>
          <div className="upload-dropzone-icon">{icon}</div>
          <p className="upload-dropzone-text">{value.name}</p>
          <button
            type="button"
            onClick={handleRemove}
            className="upload-dropzone-remove mt-2"
            aria-label="Remove file"
          >
            <X className="w-4 h-4" />
          </button>
        </>
      ) : (
        <>
          <div className="upload-dropzone-icon">{icon}</div>
          <p className="upload-dropzone-text">{label}</p>
          <p className="upload-dropzone-hint">{hint}</p>
        </>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// VoiceCard
// ---------------------------------------------------------------------------

interface VoiceCardProps {
  voice: { id: string; name: string; description: string }
  selected: boolean
  onSelect: () => void
}

function VoiceCard({ voice, selected, onSelect }: VoiceCardProps) {
  return (
    <div
      role="radio"
      aria-checked={selected}
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => e.key === 'Enter' || e.key === ' ' ? onSelect() : undefined}
      className={cn(
        'voice-selector-option',
        selected ? 'voice-selector-option-selected' : 'voice-selector-option-default',
      )}
    >
      <div className="text-center">
        <p className="font-semibold text-[var(--text-primary)]">{voice.name}</p>
        <p className="text-sm text-(--text-secondary) mt-0.5">{voice.description}</p>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// BookUploadForm
// ---------------------------------------------------------------------------

export default function BookUploadForm() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<BookUploadValues>({
    resolver: zodResolver(bookUploadSchema),
    defaultValues: {
      title: '',
      author: '',
    },
  })

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async function onSubmit(_: BookUploadValues) {
    setIsSubmitting(true)
    try {
      // Stub: replace with real API call / Server Action
      await new Promise((resolve) => setTimeout(resolve, 2000))
      router.push('/')
    } catch (err) {
      console.error(err)
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

          {/* PDF Upload */}
          <FormField
            control={form.control}
            name="pdfFile"
            render={({ field, fieldState }) => (
              <FormItem>
                <FormControl>
                  <UploadDropzone
                    value={field.value as File | undefined}
                    onChange={field.onChange}
                    accept=".pdf,application/pdf"
                    maxSizeMB={50}
                    icon={<Upload className="w-full h-full" />}
                    label="Click to upload PDF"
                    hint="PDF file (max 50MB)"
                    error={!!fieldState.error}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Cover Image Upload */}
          <FormField
            control={form.control}
            name="coverImage"
            render={({ field, fieldState }) => (
              <FormItem>
                <FormControl>
                  <UploadDropzone
                    value={field.value as File | undefined}
                    onChange={field.onChange}
                    accept="image/jpeg,image/png,image/webp"
                    maxSizeMB={10}
                    icon={<ImageIcon className="w-full h-full" />}
                    label="Click to upload cover image"
                    hint="Leave empty to auto-generate from PDF"
                    error={!!fieldState.error}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Title */}
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <label className="form-label" htmlFor="title">Title</label>
                <FormControl>
                  <input
                    id="title"
                    className="form-input"
                    placeholder="ex: Rich Dad Poor Dad"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Author */}
          <FormField
            control={form.control}
            name="author"
            render={({ field }) => (
              <FormItem>
                <label className="form-label" htmlFor="author">Author Name</label>
                <FormControl>
                  <input
                    id="author"
                    className="form-input"
                    placeholder="ex: Robert Kiyosaki"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Voice Selector */}
          <FormField
            control={form.control}
            name="voice"
            render={({ field }) => (
              <FormItem>
                <label className="form-label">Choose Assistant Voice</label>
                <FormControl>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-(--text-secondary) mb-2">
                        Male Voices
                      </p>
                      <div className="voice-selector-options">
                        {VOICES.male.map((v) => (
                          <VoiceCard
                            key={v.id}
                            voice={v}
                            selected={field.value === v.id}
                            onSelect={() => field.onChange(v.id)}
                          />
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-(--text-secondary) mb-2">
                        Female Voices
                      </p>
                      <div className="voice-selector-options">
                        {VOICES.female.map((v) => (
                          <VoiceCard
                            key={v.id}
                            voice={v}
                            selected={field.value === v.id}
                            onSelect={() => field.onChange(v.id)}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <button type="submit" className="form-btn" disabled={isSubmitting}>
            Begin Synthesis
          </button>
        </form>
      </Form>

      <LoadingOverlay isOpen={isSubmitting} />
    </>
  )
}
