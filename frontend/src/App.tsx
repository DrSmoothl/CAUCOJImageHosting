import { useState, useEffect, useCallback } from 'react'
import { ImageUploader } from '@/components/ImageUploader'
import { ImageGrid } from '@/components/ImageGrid'
import { getImages, uploadImage, deleteImage, ImageData } from '@/lib/api'
import { Image } from 'lucide-react'

function App() {
  const [images, setImages] = useState<ImageData[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)

  const fetchImages = useCallback(async () => {
    try {
      const data = await getImages()
      setImages(data)
    } catch (error) {
      console.error('获取图片列表失败:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchImages()
  }, [fetchImages])

  const handleUpload = async (file: File) => {
    setUploading(true)
    try {
      const newImage = await uploadImage(file)
      setImages(prev => [newImage, ...prev])
    } catch (error) {
      alert(error instanceof Error ? error.message : '上传失败')
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      await deleteImage(id)
      setImages(prev => prev.filter(img => img.id !== id))
    } catch (error) {
      alert(error instanceof Error ? error.message : '删除失败')
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2">
            <Image className="h-6 w-6" />
            <h1 className="text-xl font-bold">图床服务</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        <section>
          <h2 className="text-lg font-semibold mb-4">上传图片</h2>
          <ImageUploader onUpload={handleUpload} uploading={uploading} />
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-4">
            图片列表 {!loading && `(${images.length})`}
          </h2>
          <ImageGrid images={images} onDelete={handleDelete} loading={loading} />
        </section>
      </main>

      <footer className="border-t mt-auto">
        <div className="container mx-auto px-4 py-4 text-center text-sm text-muted-foreground">
          简易图床服务 © {new Date().getFullYear()}
        </div>
      </footer>
    </div>
  )
}

export default App
