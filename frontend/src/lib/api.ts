export interface ImageData {
  id: string
  original_name: string
  filename: string
  filepath: string
  mimetype: string
  size: number
  created_at: string
  url: string
}

const API_BASE = '/api'

export async function uploadImage(file: File): Promise<ImageData> {
  const formData = new FormData()
  formData.append('image', file)

  const response = await fetch(`${API_BASE}/images/upload`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || '上传失败')
  }

  const data = await response.json()
  return data.image
}

export async function getImages(): Promise<ImageData[]> {
  const response = await fetch(`${API_BASE}/images`)
  
  if (!response.ok) {
    throw new Error('获取图片列表失败')
  }

  return response.json()
}

export async function deleteImage(id: string): Promise<void> {
  const response = await fetch(`${API_BASE}/images/${id}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error || '删除失败')
  }
}
