export interface VideoData {
  id: number
  account: string
  title: string
  thumbnail: string
  playCount: number
  likeCount: number
  postDate: string
  url?: string
}

export interface AddVideoFormProps {
  onAddVideo: (video: VideoData) => void
}

export interface AutoFetchedData {
  title: string
  thumbnail: string
}

export interface FormData {
  url: string
  account: string
  playCount: string
  likeCount: string
}
