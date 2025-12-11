import type { ReactNode } from "react"
import { Squares } from "./ui/squares-background"

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="h-screen overflow-hidden relative">
      <div className="absolute inset-0 bg-black z-0" />

      <div className="absolute inset-0 z-10 opacity-40">
        <Squares
          direction="diagonal"
          speed={0.3}
          squareSize={60}
          borderColor="rgba(249, 115, 22, 0.2)"
          hoverFillColor="rgba(249, 115, 22, 0.1)"
        />
      </div>

      <div className="absolute inset-0 z-15 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "3s" }}
        />
      </div>

      <div className="relative z-20 h-full">{children}</div>
    </div>
  )
}
