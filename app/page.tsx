import HeroSection from '@/components/HeroSection'
import { sampleBooks } from '@/lib/constants'
import Image from 'next/image'
import Link from 'next/link'


export default function Home() {
  return (
    <main className="container wrapper">
      
    <HeroSection />

    {
      sampleBooks.map((book) => (
        <div key={book._id} className="book-card">
          <Image
            src={book.coverUrl}
            alt={`${book.title} cover`}
            width={120}
            height={180}
            className="book-cover"
          />
          <div className="book-info">
            <h2 className="book-title">{book.title}</h2>
            <p className="book-author">by {book.author}</p>
            <p className="book-description">{book.description}</p>
          </div>
        </div>
      ))
    }
    </main>
  )
}
