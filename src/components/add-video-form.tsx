"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, Loader2 } from "lucide-react"
import type { VideoData, AddVideoFormProps, AutoFetchedData, FormData } from "@/types/video"

const MOCK_TITLES = [
  "今日のメイクアップルーティン💄",
  "簡単！5分でできる朝ごはん🍳",
  "お部屋の模様替えビフォーアフター✨",
  "ダンスチャレンジに挑戦！🕺",
  "おすすめスキンケア商品紹介🧴",
] as const

export default function AddVideoForm({ onAddVideo }: AddVideoFormProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    url: "",
    account: "@smile_media0",
    playCount: "",
    likeCount: "",
  })
  const [autoFetchedData, setAutoFetchedData] = useState<AutoFetchedData>({
    title: "",
    thumbnail: "",
  })

  // メタデータ自動取得のシミュレーション
  const fetchVideoMetadata = async (url: string): Promise<void> => {
    setIsLoading(true)

    // 実際の実装では、サーバー側でog:タグやJSONデータを取得
    // ここではデモ用のシミュレーション
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const randomTitle = MOCK_TITLES[Math.floor(Math.random() * MOCK_TITLES.length)]
    const mockThumbnail = "/tiktok-thumbnail.png"

    setAutoFetchedData({
      title: randomTitle,
      thumbnail: mockThumbnail,
    })

    setIsLoading(false)
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault()

    if (!formData.url || !autoFetchedData.title || !formData.playCount || !formData.likeCount) {
      return
    }

    const newVideo: VideoData = {
      id: Date.now(),
      account: formData.account,
      title: autoFetchedData.title,
      thumbnail: autoFetchedData.thumbnail,
      playCount: Number.parseInt(formData.playCount, 10),
      likeCount: Number.parseInt(formData.likeCount, 10),
      postDate: new Date().toISOString().split("T")[0],
      url: formData.url,
    }

    onAddVideo(newVideo)

    // フォームリセット
    setFormData({
      url: "",
      account: "@smile_media0",
      playCount: "",
      likeCount: "",
    })
    setAutoFetchedData({
      title: "",
      thumbnail: "",
    })
    setIsOpen(false)
  }

  const handleInputChange =
    (field: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>): void => {
      setFormData((prev) => ({ ...prev, [field]: e.target.value }))
    }

  if (!isOpen) {
    return (
      <div className="mb-6">
        <Button onClick={() => setIsOpen(true)} className="bg-pink-600 hover:bg-pink-700 text-white">
          <Plus size={16} className="mr-2" />
          新しい動画を追加
        </Button>
      </div>
    )
  }

  return (
    <Card className="mb-6" style={{ backgroundColor: "#2a2a2a", borderColor: "#3a3a3a" }}>
      <CardHeader>
        <CardTitle style={{ color: "#ffffff" }}>新しい動画を追加</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="url" style={{ color: "#e0e0e0" }}>
              TikTok動画URL
            </Label>
            <div className="flex space-x-2">
              <Input
                id="url"
                type="url"
                placeholder="https://www.tiktok.com/@username/video/..."
                value={formData.url}
                onChange={handleInputChange("url")}
                className="flex-1 bg-gray-700 border-gray-600 text-white"
                required
              />
              <Button
                type="button"
                onClick={() => fetchVideoMetadata(formData.url)}
                disabled={!formData.url || isLoading}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isLoading ? <Loader2 size={16} className="animate-spin" /> : "取得"}
              </Button>
            </div>
          </div>

          {autoFetchedData.title && (
            <div className="p-3 rounded-lg" style={{ backgroundColor: "#1e1e1e" }}>
              <p className="text-sm mb-2" style={{ color: "#00f2ea" }}>
                自動取得されたデータ:
              </p>
              <p className="font-medium" style={{ color: "#ffffff" }}>
                {autoFetchedData.title}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="account" style={{ color: "#e0e0e0" }}>
                アカウント
              </Label>
              <select
                id="account"
                value={formData.account}
                onChange={handleInputChange("account")}
                className="w-full p-2 rounded-md bg-gray-700 border-gray-600 text-white"
              >
                <option value="@smile_media0">@smile_media0</option>
                <option value="@smilemedia2025">@smilemedia2025</option>
              </select>
            </div>

            <div>
              <Label htmlFor="playCount" style={{ color: "#e0e0e0" }}>
                再生数
              </Label>
              <Input
                id="playCount"
                type="number"
                placeholder="例: 150000"
                value={formData.playCount}
                onChange={handleInputChange("playCount")}
                className="bg-gray-700 border-gray-600 text-white"
                required
              />
            </div>

            <div>
              <Label htmlFor="likeCount" style={{ color: "#e0e0e0" }}>
                いいね数
              </Label>
              <Input
                id="likeCount"
                type="number"
                placeholder="例: 12000"
                value={formData.likeCount}
                onChange={handleInputChange("likeCount")}
                className="bg-gray-700 border-gray-600 text-white"
                required
              />
            </div>
          </div>

          <div className="flex space-x-2">
            <Button
              type="submit"
              disabled={!autoFetchedData.title || isLoading}
              className="bg-pink-600 hover:bg-pink-700"
            >
              動画を追加
            </Button>
            <Button
              type="button"
              onClick={() => setIsOpen(false)}
              variant="outline"
              className="border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              キャンセル
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
