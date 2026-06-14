import BookUploadForm from '@/components/BookUploadForm'

export default function AddBookPage() {
  return (
    <main className="new-book">
      <div className="new-book-wrapper">
        <h1
          className="page-title-xl"
          style={{ fontFamily: "'IBM Plex Serif', serif" }}
        >
          Upload a New Book
        </h1>
        <BookUploadForm />
      </div>
    </main>
  )
}
