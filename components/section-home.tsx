"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

export function SectionHome() {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const avatarRef = useRef<HTMLDivElement>(null)
  const tagsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const elements = [avatarRef.current, titleRef.current, subtitleRef.current, tagsRef.current]
    elements.forEach((el, i) => {
      if (el) {
        el.style.opacity = "0"
        el.style.transform = "translateY(24px)"
        setTimeout(() => {
          el.style.transition =
            "opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)"
          el.style.opacity = "1"
          el.style.transform = "translateY(0)"
        }, 300 + i * 150)
      }
    })
  }, [])

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-14"
    >
      <div className="mx-auto max-w-[680px] text-center">
        <div ref={avatarRef} className="mx-auto mb-8 h-32 w-32 overflow-hidden rounded-xl ring-2 ring-border">
          <Image
            src="/images/pixel-avatar.jpg"
            alt="我的头像"
            width={224}
            height={224}
            className="h-full w-full object-cover"
            priority
          />
        </div>

        <h1
          ref={titleRef}
          className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-[64px] lg:leading-[1.08]"
        >
          {'Hey, '}
          <span className="text-accent">{"I'm 枸杞子"}</span>
        </h1>

        <p
          ref={subtitleRef}
          className="mx-auto mt-5 max-w-[480px] text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl"
        >
          {'偶尔折腾一些好玩的,这里是我的小角落,随便看看吧:)'}
        </p>

        <div ref={tagsRef} className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {["写代码", "做建模", "瞎折腾", "打游戏"].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-secondary px-4 py-1.5 text-xs font-medium text-secondary-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-4">
          <button
            onClick={() =>
              document.getElementById("works")?.scrollIntoView({ behavior: "smooth" })
            }
            className="rounded-full bg-accent px-7 py-2.5 text-sm font-medium text-accent-foreground transition-all hover:brightness-110"
          >
            看看我做了啥
          </button>
          <button
            onClick={() =>
              document.getElementById("feedback")?.scrollIntoView({ behavior: "smooth" })
            }
            className="rounded-full border border-border px-7 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-secondary"
          >
            留言板
          </button>
          <a
            href="/chat"
            className="rounded-full border border-border bg-secondary px-7 py-2.5 text-sm font-medium text-foreground transition-all hover:brightness-95"
          >
            AI 助手
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <div className="flex h-8 w-5 items-start justify-center rounded-full border border-muted-foreground/30 p-1">
          <div className="h-1.5 w-1 animate-bounce rounded-full bg-muted-foreground" />
        </div>
      </div>
    </section>
  )
}
