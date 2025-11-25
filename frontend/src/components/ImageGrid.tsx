import { ImageData } from '@/lib/api'
import { ImageCard } from './ImageCard'

interface ImageGridProps {
  images: ImageData[]
  onDelete: (id: string) => void
  loading: boolean
}

export function ImageGrid({ images, onDelete, loading }: ImageGridProps) {
  if (loading) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        加载中...
      </div>
    )
  }

  if (images.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        暂无图片，请上传您的第一张图片
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {images.map((image) => (
        <ImageCard key={image.id} image={image} onDelete={onDelete} />
      ))}
    </div>
  )
}
