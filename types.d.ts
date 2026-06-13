
interface BookCardProps {
    _id: number
    author: string
    slug: string
    description: string
    createdAt: Date
    updatedAt: Date
  coverUrl: string
  coverColor: string
  title: string
  width?: number
  height?: number
  className?: string
}