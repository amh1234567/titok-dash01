"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface LoginFormProps {
  onLogin: (username: string, password: string) => void
  error?: string
}

export default function LoginForm({ onLogin, error }: LoginFormProps) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onLogin(username, password)
  }

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#1e1e1e" }}>
      <Card className="w-full max-w-md" style={{ backgroundColor: "#2a2a2a", borderColor: "#3a3a3a" }}>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold" style={{ color: "#ffffff" }}>
            TikTokダッシュボード
          </CardTitle>
          <p className="text-sm" style={{ color: "#e0e0e0" }}>
            ログインしてダッシュボードにアクセス
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username" style={{ color: "#ffffff" }}>
                ユーザーID
              </Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                placeholder="ユーザーIDを入力"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" style={{ color: "#ffffff" }}>
                パスワード
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                placeholder="パスワードを入力"
              />
            </div>
            {error && (
              <div className="text-sm p-2 rounded" style={{ color: "#ff0050", backgroundColor: "#2d1b1b" }}>
                {error}
              </div>
            )}
            <Button
              type="submit"
              className="w-full font-medium"
              style={{ backgroundColor: "#ff0050", color: "#ffffff" }}
            >
              ログイン
            </Button>
          </form>
          <div className="mt-4 text-xs text-center" style={{ color: "#e0e0e0" }}>
            デモ用: admin / password
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
