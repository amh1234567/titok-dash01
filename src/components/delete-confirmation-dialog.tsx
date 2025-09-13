"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AlertCircle } from "lucide-react"

interface DeleteConfirmationDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  videoTitle: string
}

export default function DeleteConfirmationDialog({
  isOpen,
  onClose,
  onConfirm,
  videoTitle,
}: DeleteConfirmationDialogProps) {
  const [id, setId] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (id === "12345" && password === "12345") {
      onConfirm()
      handleClose()
    } else {
      setError("IDまたはパスワードが正しくありません")
    }
  }

  const handleClose = () => {
    setId("")
    setPassword("")
    setError("")
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md" style={{ backgroundColor: "#2a2a2a", borderColor: "#3a3a3a" }}>
        <DialogHeader>
          <DialogTitle style={{ color: "#ffffff" }}>動画削除の確認</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-center space-x-2 p-3 rounded-lg" style={{ backgroundColor: "#1e1e1e" }}>
            <AlertCircle size={20} style={{ color: "#ff0050" }} />
            <p className="text-sm" style={{ color: "#e0e0e0" }}>
              「{videoTitle}」を削除しますか？
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="delete-id" style={{ color: "#ffffff" }}>
                ID
              </Label>
              <Input
                id="delete-id"
                type="text"
                value={id}
                onChange={(e) => setId(e.target.value)}
                placeholder="IDを入力してください"
                className="bg-[#1e1e1e] border-[#3a3a3a] text-white placeholder:text-gray-400"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="delete-password" style={{ color: "#ffffff" }}>
                パスワード
              </Label>
              <Input
                id="delete-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="パスワードを入力してください"
                className="bg-[#1e1e1e] border-[#3a3a3a] text-white placeholder:text-gray-400"
                required
              />
            </div>

            {error && (
              <p className="text-sm" style={{ color: "#ff0050" }}>
                {error}
              </p>
            )}

            <div className="flex justify-end space-x-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={handleClose}
                className="bg-transparent border-[#3a3a3a] text-white hover:bg-[#3a3a3a]"
              >
                キャンセル
              </Button>
              <Button type="submit" className="bg-[#ff0050] hover:bg-[#cc0040] text-white">
                削除
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
