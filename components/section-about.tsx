"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Code, Palette, BookOpen, Gamepad2 } from "lucide-react"
import { ChatBox } from "@/components/chat-box"

const journey = [
  {
    year: "2024年",
    title: "日拱一卒 功不唐捐",
    detail: "日拱一卒 功不唐捐",
  },
  {
    year: "日拱一卒 功不唐捐",
    title: "日拱一卒 功不唐捐",
    detail: "日拱一卒 功不唐捐",
  },
  {
    year: "日拱一卒 功不唐捐",
    title: "日拱一卒 功不唐捐",
    detail: "日拱一卒 功不唐捐",
  },
]

const interests = [
  { icon: Code, label: "技术栈", desc: "React, Next.js, TypeScript, Tailwind" },
  { icon: Palette, label: "设计", desc: "Figma 爱好者，喜欢扒好看的网站" },
  { icon: BookOpen, label: "在学", desc: "最近在研究 Three.js 和动效" },
  { icon: Gamepad2, label: "摸鱼", desc: "打游戏、看番、逛 GitHub" },
]

export function SectionAbout() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation(0.1)
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation(0.05)
  const { ref: timelineRef, isVisible: timelineVisible } = useScrollAnimation(0.05)

  return (
    <section id="about" className="border-t border-border px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-[980px]">
        {/* Header */}
        <div ref={headerRef}>
          <p
            className={`text-sm font-medium text-accent transition-all duration-700 ${
              headerVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            关于我
          </p>
          <h2
            className={`mt-3 text-balance text-3xl font-bold tracking-tight text-foreground transition-all delay-100 duration-700 sm:text-5xl ${
              headerVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            {'一个普通但热爱折腾的大学生。'}
          </h2>
          <p
            className={`mt-5 max-w-[520px] text-lg leading-relaxed text-muted-foreground transition-all delay-200 duration-700 ${
              headerVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            {'没什么特别的背景，就是单纯觉得做东西很好玩。能把脑子里的想法变成真实可用的产品，这个过程让我上瘾。课余时间基本都在写代码或者学新东西。'}
          </p>
        </div>

        {/* Interests grid */}
        <div ref={contentRef} className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {interests.map((item, i) => (
            <div
              key={item.label}
              className={`rounded-2xl border border-border bg-card p-6 transition-all duration-700 ${
                contentVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <item.icon className="h-5 w-5 text-accent" />
              <p className="mt-4 text-sm font-semibold text-foreground">{item.label}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Journey */}
        <div ref={timelineRef} className="mt-20">
          <h3
            className={`text-lg font-semibold text-foreground transition-all duration-700 ${
              timelineVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            与我聊天
          </h3>
          <div
            className={`mt-6 mb-12 transition-all duration-700 delay-100 ${
              timelineVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            <ChatBox />
          </div>
          <h3
            className={`text-lg font-semibold text-foreground transition-all duration-700 delay-200 ${
              timelineVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            我的经历
          </h3>
          <div className="mt-8 flex flex-col gap-0">
            {journey.map((item, i) => (
              <div
                key={item.year}
                className={`flex gap-6 border-b border-border py-6 transition-all duration-700 ${
                  timelineVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
                style={{ transitionDelay: `${100 + i * 120}ms` }}
              >
                <span className="w-28 shrink-0 text-sm text-muted-foreground">{item.year}</span>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">{item.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
