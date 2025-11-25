import { useState } from 'react'
import { Copy, Trash2, Check, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ImageData } from '@/lib/api'
import { formatFileSize, formatDate } from '@/lib/utils'

interface ImageCardProps {
  image: ImageData
  onDelete: (id: string) => void
}

export function ImageCard({ image, onDelete }: ImageCardProps) {
  const [copied, setCopied] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const copyUrl = async () => {
    const url = window.location.origin + image.filepath
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDelete = async () => {
    if (!confirm('确定要删除这张图片吗？')) return
    setDeleting(true)
    try {
      await onDelete(image.id)
    } finally {
      setDeleting(false)
    }
  }

  const openImage = () => {
    window.open(image.filepath, '_blank')
  }

  return (
    <Card className="overflow-hidden group">
      <div className="relative aspect-video bg-muted">
        <img
          src={image.filepath}
          alt={image.original_name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <Button size="icon" variant="secondary" onClick={copyUrl} title="复制链接">
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          </Button>
          <Button size="icon" variant="secondary" onClick={openImage} title="新窗口打开">
            <ExternalLink className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="destructive"
            onClick={handleDelete}
            disabled={deleting}
            title="删除"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <CardContent className="p-3">
        <p className="text-sm font-medium truncate" title={image.original_name}>
          {image.original_name}
        </p>
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>{formatFileSize(image.size)}</span>
          <span>{formatDate(image.created_at)}</span>
        </div>
      </CardContent>
    </Card>
  )
}
