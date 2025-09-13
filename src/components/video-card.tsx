"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, Heart, Trash2, Edit3 } from "lucide-react"
import { formatNumber, formatDate } from "@/utils/formatters"
import DeleteConfirmationDialog from "./delete-confirmation-dialog"
import EditStatsDialog from "./edit-stats-dialog"
import type { VideoData } from "@/types/video"

interface VideoCardProps {
  video: VideoData
  onDelete: (videoId: number) => void
  onEdit: (videoId: number, playCount: number, likeCount: number) => void
}

export default function VideoCard({ video, onDelete, onEdit }: VideoCardProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [showEditDialog, setShowEditDialog] = useState(false)

  const getAccountColor = (account: string) => {
    switch (account) {
      case "@smile_media0":
        return "#ff0050" // ピンク
      case "@smilemedia2025":
        return "#00f2ea" // ブルー
      default:
        return "#ff0050"
    }
  }

  const handleDeleteClick = () => {
    setShowDeleteDialog(true)
  }

  const handleEditClick = () => {
    setShowEditDialog(true)
  }

  const handleConfirmDelete = () => {
    onDelete(video.id)
  }

  const handleConfirmEdit = (playCount: number, likeCount: number) => {
    onEdit(video.id, playCount, likeCount)
  }

  return (
    <>
      <Card
        className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
        style={{ backgroundColor: "#2a2a2a", borderColor: "#3a3a3a" }}
      >
        <CardContent className="p-0">
          {/* 上部セクション：アカウント名と投稿日 */}
          <div className="flex justify-between items-center p-4 pb-2">
            <span
              className="text-sm font-medium px-2 py-1 rounded-full"
              style={{
                backgroundColor: getAccountColor(video.account),
                color: "#000000",
              }}
            >
              {video.account}
            </span>
            <div className="flex items-center space-x-2">
              <span className="text-sm" style={{ color: "#e0e0e0" }}>
                {formatDate(video.postDate)}
              </span>
              <Button
                onClick={handleEditClick}
                variant="ghost"
                size="sm"
                className="p-1 h-auto hover:bg-blue-600/20"
                aria-label="統計情報を編集"
              >
                <Edit3 size={14} style={{ color: "#00f2ea" }} />
              </Button>
              <Button
                onClick={handleDeleteClick}
                variant="ghost"
                size="sm"
                className="p-1 h-auto hover:bg-red-600/20"
                aria-label="動画を削除"
              >
                <Trash2 size={14} style={{ color: "#ff4444" }} />
              </Button>
            </div>
          </div>

          {/* 中央セクション：サムネイル */}
          <div className="relative">
            <img src={video.thumbnail || "/placeholder.svg"} alt={video.title} className="w-full h-48 object-cover" />
          </div>

          {/* 下部セクション：タイトルと統計 */}
          <div className="p-4">
            <h3 className="font-bold text-lg mb-3 line-clamp-2" style={{ color: "#ffffff" }}>
              {video.title}
            </h3>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1">
                <Play size={16} style={{ color: "#00f2ea" }} fill="currentColor" />
                <span className="text-sm" style={{ color: "#e0e0e0" }}>
                  {formatNumber(video.playCount)}
                </span>
              </div>

              <div className="flex items-center space-x-1">
                <Heart size={16} style={{ color: "#ff0050" }} fill="currentColor" />
                <span className="text-sm" style={{ color: "#e0e0e0" }}>
                  {formatNumber(video.likeCount)}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <DeleteConfirmationDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleConfirmDelete}
        videoTitle={video.title}
      />

      <EditStatsDialog
        isOpen={showEditDialog}
        onClose={() => setShowEditDialog(false)}
        onConfirm={handleConfirmEdit}
        videoTitle={video.title}
        currentPlayCount={video.playCount}
        currentLikeCount={video.likeCount}
      />
    </>
  )
}
