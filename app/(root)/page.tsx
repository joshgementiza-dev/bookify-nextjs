import HeroSection from '@/components/HeroSection'
import { sampleBooks } from '@/lib/constants'
import BookCard from '@/components/BookcCard'


export default function Home() {
  return (
    <main className="container wrapper">

      <HeroSection />

      {sampleBooks.map((book) => (
        <div key={book._id} className="book-card">
          <BookCard
            {...book}
          />
        </div>
      ))}
    </main>
  )
}
