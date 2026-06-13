'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'


export default function BookCard(bookProps: BookCardProps) {

  return (
    <Link href={`/books/${bookProps.slug}`} className={`book-card ${bookProps.className || ''}`} style={{ backgroundColor: bookProps.coverColor }}>
   asdasd
    </Link>
  )

}
