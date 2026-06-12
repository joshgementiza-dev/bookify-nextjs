import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const HeroSection = () => {

  const steps = [
  { number: 1, title: 'Upload PDF', description: 'Add your book file' },
  { number: 2, title: 'AI Processing', description: 'We analyze the content' },
  { number: 3, title: 'Voice Chat', description: 'Discuss with AI' },
]


  return (
       <section className="library-hero-card">

        <div className="library-hero-content">

          {/* Left: text + CTA */}
          <div className="library-hero-text">
            <h1 className="library-hero-title">Your Library</h1>
            <p className="library-hero-description">
              Convert your books into interactive AI conversations.
              Listen, learn, and discuss your favorite reads.
            </p>
            <Link href="/add-book" className="library-cta-primary">
              + Add new book
            </Link>

            
          </div>

          {/* Center: illustration (mobile) */}
          <div className="library-hero-illustration">
            <Image
              src="/assets/desktop-banner.png"
              alt="Books illustration"
              width={220}
              height={180}
              priority
            />
          </div>

          {/* Center: illustration (desktop) */}
          <div className="library-hero-illustration-desktop">
            <Image
              src="/assets/desktop-banner.png"
              alt="Books illustration"
              width={360}
              height={290}
              priority
            />
          </div>

          {/* Right: steps */}
          <div className="library-steps-card flex flex-col gap-4 w-full lg:w-auto lg:min-w-55">
            {steps.map((step) => (
              <div key={step.number} className="library-step-item">
                <span className="library-step-number">{step.number}</span>
                <div>
                  <p className="library-step-title">{step.title}</p>
                  <p className="library-step-description">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
  )
}

export default HeroSection