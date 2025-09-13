"use client"

import { useState } from "react"
import VideoCard from "@/components/video-card"
import AddVideoForm from "@/components/add-video-form"
import type { VideoData } from "@/types/video"

// サンプルデータ
const initialMockVideos: VideoData[] = [
  {
    id: 1,
    account: "@smile_media0",
    title: "朝のルーティン✨モーニングコーヒーの作り方",
    thumbnail: "/summer-memories-video-thumbnail.jpg",
    playCount: 245000,
    likeCount: 18500,
    postDate: "2024-01-15",
  },
  {
    id: 2,
    account: "@smilemedia2025",
    title: "おすすめカフェ巡り",
    thumbnail: "/cafe-tour-video-thumbnail.jpg",
    playCount: 89000,
    likeCount: 6200,
    postDate: "2024-01-14",
  },
  {
    id: 3,
    account: "@smile_media0",
    title: "簡単！10分でできるヘルシーランチレシピ🥗",
    thumbnail: "/diy-interior-tutorial-thumbnail.jpg",
    playCount: 156000,
    likeCount: 12300,
    postDate: "2024-01-13",
  },
  {
    id: 4,
    account: "@smilemedia2025",
    title: "ペットと過ごす日常",
    thumbnail: "/pet-daily-life-video-thumbnail.jpg",
    playCount: 203000,
    likeCount: 15600,
    postDate: "2024-01-12",
  },
  {
    id: 5,
    account: "@smile_media0",
    title: "プチプラコスメで完璧メイク💄トレンドカラー紹介",
    thumbnail: "/cooking-recipe-thumbnail.png",
    playCount: 189000,
    likeCount: 24900,
    postDate: "2024-01-11",
  },
  {
    id: 6,
    account: "@smilemedia2025",
    title: "ファッションコーディネート",
    thumbnail: "/fashion-coordination-video-thumbnail.jpg",
    playCount: 134000,
    likeCount: 9800,
    postDate: "2024-01-10",
  },
  {
    id: 7,
    account: "@smile_media0",
    title: "お部屋の模様替え🏠インテリアのコツ教えます",
    thumbnail: "/summer-memories-video-thumbnail.jpg",
    playCount: 167000,
    likeCount: 13400,
    postDate: "2024-01-09",
  },
  {
    id: 8,
    account: "@smile_media0",
    title: "夜のスキンケアルーティン✨美肌の秘訣",
    thumbnail: "/cafe-tour-video-thumbnail.jpg",
    playCount: 298000,
    likeCount: 31200,
    postDate: "2024-01-08",
  },
]

export default function TikTokDashboard() {
  const [videos, setVideos] = useState<VideoData[]>(initialMockVideos)

  const handleAddVideo = (newVideo: VideoData): void => {
    setVideos((prev) => [newVideo, ...prev])
  }

  const handleDeleteVideo = (videoId: number): void => {
    setVideos((prev) => prev.filter((video) => video.id !== videoId))
  }

  const handleEditVideo = (videoId: number, playCount: number, likeCount: number): void => {
    setVideos((prev) => prev.map((video) => (video.id === videoId ? { ...video, playCount, likeCount } : video)))
  }

  // 新しい順にソート
  const sortedVideos = [...videos].sort((a, b) => new Date(b.postDate).getTime() - new Date(a.postDate).getTime())

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#1e1e1e" }}>
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold" style={{ color: "#ffffff" }}>
            TikTok動画管理ダッシュボード
          </h1>
        </div>

        <AddVideoForm onAddVideo={handleAddVideo} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedVideos.map((video) => (
            <VideoCard key={video.id} video={video} onDelete={handleDeleteVideo} onEdit={handleEditVideo} />
          ))}
        </div>
      </div>
    </div>
  )
}
