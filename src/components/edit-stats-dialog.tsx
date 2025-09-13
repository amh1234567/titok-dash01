"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle } from "lucide-react"

interface EditStatsDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (playCount: number, likeCount: number) => void
  videoTitle: string
  currentPlayCount: number
  currentLikeCount: number
}

export default function EditStatsDialog({
  isOpen,
  onClose,
  onConfirm,
  videoTitle,
  currentPlayCount,
  currentLikeCount,
}: EditStatsDialogProps) {
  const [step, setStep] = useState<"auth" | "edit">("auth")
  const [id, setId] = useState("")
  const [password, setPassword] = useState("")
  const [playCount, setPlayCount] = useState(currentPlayCount.toString())
  const [likeCount, setLikeCount] = useState(currentLikeCount.toString())
  const [error, setError] = useState("")

  const handleAuth = () => {
    if (id === "12345" && password === "12345") {
      setStep("edit")
      setError("")
    } else {
      setError("IDまたはパスワードが正しくありません")
    }
  }

  const handleEdit = () => {
    const newPlayCount = Number.parseInt(playCount)
    const newLikeCount = Number.parseInt(likeCount)

    if (isNaN(newPlayCount) || isNaN(newLikeCount) || newPlayCount < 0 || newLikeCount < 0) {
      setError("有効な数値を入力してください")
      return
    }

    onConfirm(newPlayCount, newLikeCount)
    handleClose()
  }

  const handleClose = () => {
    setStep("auth")
    setId("")
    setPassword("")
    setPlayCount(currentPlayCount.toString())
    setLikeCount(currentLikeCount.toString())
    setError("")
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md" style={{ backgroundColor: "#2a2a2a", borderColor: "#3a3a3a" }}>
        <DialogHeader>
          <DialogTitle style={{ color: "#ffffff" }}>
            {step === "auth" ? "認証が必要です" : "統計情報を編集"}
          </DialogTitle>
        </DialogHeader>

        {step === "auth" ? (
          <div className="space-y-4">
            <p className="text-sm" style={{ color: "#e0e0e0" }}>
              「{videoTitle}」の統計情報を編集するには認証が必要です。
            </p>

            <div className="space-y-2">
              <Label htmlFor="auth-id" style={{ color: "#ffffff" }}>
                ID
              </Label>
              <Input
                id="auth-id"
                type="text"
                value={id}
                onChange={(e) => setId(e.target.value)}
                placeholder="IDを入力"
                style={{
                  backgroundColor: "#1a1a1a",
                  borderColor: "#3a3a3a",
                  color: "#ffffff",
                }}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="auth-password" style={{ color: "#ffffff" }}>
                パスワード
              </Label>
              <Input
                id="auth-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="パスワードを入力"
                style={{
                  backgroundColor: "#1a1a1a",
                  borderColor: "#3a3a3a",
                  color: "#ffffff",
                }}
              />
            </div>

            {error && (
              <div className="flex items-center space-x-2 text-red-400 text-sm">
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            <div className="flex justify-end space-x-2">
              <Button
                onClick={handleClose}
                variant="outline"
                style={{
                  backgroundColor: "transparent",
                  borderColor: "#3a3a3a",
                  color: "#e0e0e0",
                }}
              >
                キャンセル
              </Button>
              <Button
                onClick={handleAuth}
                style={{
                  backgroundColor: "#00f2ea",
                  color: "#000000",
                }}
                className="hover:opacity-90"
              >
                認証
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm" style={{ color: "#e0e0e0" }}>
              「{videoTitle}」の統計情報を編集してください。
            </p>

            <div className="space-y-2">
              <Label htmlFor="play-count" style={{ color: "#ffffff" }}>
                再生数
              </Label>
              <Input
                id="play-count"
                type="number"
                value={playCount}
                onChange={(e) => setPlayCount(e.target.value)}
                min="0"
                style={{
                  backgroundColor: "#1a1a1a",
                  borderColor: "#3a3a3a",
                  color: "#ffffff",
                }}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="like-count" style={{ color: "#ffffff" }}>
                いいね数
              </Label>
              <Input
                id="like-count"
                type="number"
                value={likeCount}
                onChange={(e) => setLikeCount(e.target.value)}
                min="0"
                style={{
                  backgroundColor: "#1a1a1a",
                  borderColor: "#3a3a3a",
                  color: "#ffffff",
                }}
              />
            </div>

            {error && (
              <div className="flex items-center space-x-2 text-red-400 text-sm">
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            <div className="flex justify-end space-x-2">
              <Button
                onClick={handleClose}
                variant="outline"
                style={{
                  backgroundColor: "transparent",
                  borderColor: "#3a3a3a",
                  color: "#e0e0e0",
                }}
              >
                キャンセル
              </Button>
              <Button
                onClick={handleEdit}
                style={{
                  backgroundColor: "#00f2ea",
                  color: "#000000",
                }}
                className="hover:opacity-90"
              >
                更新
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
