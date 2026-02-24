"use client"

import { useState } from "react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Send, Mail, MessageSquare, User } from "lucide-react"

export function SectionFeedback() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation(0.1)
  const { ref: formRef, isVisible: formVisible } = useScrollAnimation(0.05)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="feedback" className="border-t border-border px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-[980px]">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* Left */}
          <div ref={headerRef}>
            <p
              className={`text-sm font-medium text-accent transition-all duration-700 ${
                headerVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              反馈
            </p>
            <h2
              className={`mt-3 text-balance text-3xl font-bold tracking-tight text-foreground transition-all delay-100 duration-700 sm:text-5xl ${
                headerVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              {'说点什么吧'}
            </h2>
            <p
              className={`mt-5 max-w-[400px] text-lg leading-relaxed text-muted-foreground transition-all delay-200 duration-700 ${
                headerVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              {'觉得哪里做得不错、哪里可以改进，或者就是想打个招呼，都可以留言给我。'}
            </p>

            {/* Contact info */}
            <div
              className={`mt-10 flex flex-col gap-4 transition-all delay-300 duration-700 ${
                headerVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary">
                  <Mail className="h-4 w-4 text-accent" />
                </div>
                <span className="text-sm text-muted-foreground">eqweewqqwertyu@163.com</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary">
                  <MessageSquare className="h-4 w-4 text-accent" />
                </div>
                <span className="text-sm text-muted-foreground">{'GitHub: @xiaoming'}</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div ref={formRef}>
            {submitted ? (
              <div
                className="flex h-full flex-col items-center justify-center rounded-2xl border border-border bg-card p-12 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                  <Send className="h-6 w-6 text-accent" />
                </div>
                <p className="mt-5 text-lg font-semibold text-foreground">收到啦~</p>
                <p className="mt-2 text-sm text-muted-foreground">谢谢你的反馈，我会认真看的!</p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className={`flex flex-col gap-5 rounded-2xl border border-border bg-card p-8 transition-all duration-700 ${
                  formVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
              >
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                    怎么称呼
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="你的名字"
                      className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-foreground">
                    邮箱 (选填)
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      id="email"
                      type="email"
                      placeholder="方便我回复你"
                      className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-foreground">
                    想说的话
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    placeholder="随便聊~"
                    className="w-full resize-none rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-full bg-accent py-2.5 text-sm font-medium text-accent-foreground transition-all hover:brightness-110"
                >
                  <Send className="h-4 w-4" />
                  发送
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
