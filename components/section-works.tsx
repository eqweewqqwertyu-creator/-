"use client"

import { useState } from "react"
import Image from "next/image"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { ArrowUpRight, ExternalLink } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const categories = ["全部", "网站", "App", "其他"]

const projects = [
  {
    title: "今天吃什么",
    category: "网站",
    description: "专治选择困难症。随机推荐今日餐食，动效流畅，支持多种菜系。一个简单有趣的小工具。",
    image: "/images/blender-works/coffee-cup.png",
    tags: ["Next.js", "React", "Framer Motion"],
    link: "/what-to-eat",
  },
  {
    title: "健身辅助App",
    category: "App",
    description: "这是一个通过完成健身动作来控制手机的 App。例如，你可以通过做动作来控制抖音下滑切换下一个视频，让运动过程更加有趣。",
    image: "/images/fitness-app/MuMu-20260223-132240-542.png",
    images: [
      "/images/fitness-app/MuMu-20260223-132240-542.png",
      "/images/fitness-app/MuMu-20260223-132259-987.png",
      "/images/fitness-app/MuMu-20260223-132310-094.png",
      "/images/fitness-app/MuMu-20260223-132326-276.png",
      "/images/fitness-app/MuMu-20260223-132342-387.png",
    ],
    tags: ["iOS", "SwiftUI", "HealthKit"],
  },
  {
    title: "Blender 建模作品集",
    category: "其他",
    description: "自学 Blender 期间的一些练习作品，从低多边形风格到写实渲染，记录了对光影和材质的探索过程。",
    image: "/images/blender-works/coin-station.png",
    images: [
      "/images/blender-works/coin-station.png",
      "/images/blender-works/small-car.png",
      "/images/blender-works/glowing-stump.png",
      "/images/blender-works/walking-robot.png",
      "/images/blender-works/three-brothers.png",
      "/images/blender-works/cartoon-character.png",
      "/images/blender-works/coffee-cup.png",
      "/images/blender-works/blocks.png",
      "/images/blender-works/grandma.png",
      "/images/blender-works/glowing-monkey.png",
    ],
    tags: ["Blender", "3D建模", "Cycles渲染"],
  },
]

export function SectionWorks() {
  const [active, setActive] = useState("全部")
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null)
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation(0.1)
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation(0.05)

  const filtered = active === "全部" ? projects : projects.filter((p) => p.category === active)

  return (
    <section id="works" className="border-t border-border px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-[980px]">
        {/* Header */}
        <div ref={headerRef}>
          <p
            className={`text-sm font-medium text-accent transition-all duration-700 ${
              headerVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            我的作品
          </p>
          <h2
            className={`mt-3 text-balance text-3xl font-bold tracking-tight text-foreground transition-all delay-100 duration-700 sm:text-5xl ${
              headerVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            做过的一些东西
          </h2>
          <p
            className={`mt-5 max-w-[480px] text-lg leading-relaxed text-muted-foreground transition-all delay-200 duration-700 ${
              headerVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            {'有课程作业、有自己想做的小工具、也有帮朋友做的项目。水平有限，但每个都是认真做的。'}
          </p>

          {/* Filter */}
          <div
            className={`mt-8 flex flex-wrap gap-2 transition-all delay-300 duration-700 ${
              headerVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300 ${
                  active === cat
                    ? "bg-foreground text-background"
                    : "border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div ref={gridRef} className="mt-12 grid gap-6 md:grid-cols-2">
          {filtered.map((project, i) => (
            <article
              key={project.title}
              onClick={() => setSelectedProject(project)}
              className={`group cursor-pointer transition-all duration-700 ${
                gridVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-zinc-900">
                {/* @ts-ignore */}
                {project.images && project.images.length === 4 ? (
                  <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-0.5">
                    {/* @ts-ignore */}
                    {project.images.map((img, idx) => (
                      <div key={idx} className="relative h-full w-full">
                        <Image
                          src={img}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-background/0 transition-colors duration-500 group-hover:bg-background/10" />
                <div className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-background/60 backdrop-blur-sm opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4 text-foreground" />
                </div>
              </div>

              {/* Content */}
              <div className="pt-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-accent">
                    {project.category}
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-bold text-foreground">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                  {project.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="max-w-5xl overflow-hidden rounded-[32px] border-none bg-[#0a0a0a] p-0 text-white shadow-2xl md:h-[600px] md:max-w-[1000px]">
          {selectedProject && (
            <div className="flex h-full flex-col md:flex-row">
              {/* Image Section - Carousel */}
              <div className="relative h-[300px] w-full bg-black md:h-full md:w-[65%]">
                {/* @ts-ignore */}
                {selectedProject.images ? (
                  <Carousel className="h-full w-full" opts={{ loop: true }}>
                    <CarouselContent className="h-full ml-0">
                      {/* @ts-ignore */}
                      {selectedProject.images.map((img, index) => (
                        <CarouselItem key={index} className="h-full pl-0">
                          <div className="relative h-full w-full">
                            <Image
                              src={img}
                              alt={`${selectedProject.title} - ${index + 1}`}
                              fill
                              className="object-contain"
                              priority
                            />
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-6 size-10 border-none bg-white/10 text-white hover:bg-white/20 hover:text-white" />
                    <CarouselNext className="right-6 size-10 border-none bg-white/10 text-white hover:bg-white/20 hover:text-white" />
                  </Carousel>
                ) : (
                  <div className="relative h-full w-full">
                    <Image
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      fill
                      className="object-contain"
                      priority
                    />
                  </div>
                )}
              </div>

              {/* Content Section */}
              <div className="flex flex-col bg-[#0a0a0a] p-8 md:w-[35%] md:justify-center md:p-12">
                <DialogHeader className="text-left">
                  <div className="mb-4">
                    <span className="text-sm font-medium text-gray-400">
                      {selectedProject.category}
                    </span>
                  </div>
                  <DialogTitle className="text-4xl font-bold tracking-tight text-white">
                    {selectedProject.title}
                  </DialogTitle>
                  <DialogDescription className="mt-6 text-base leading-relaxed text-gray-300">
                    {selectedProject.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="mt-8">
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {/* @ts-ignore */}
                  {selectedProject.link && (
                    <div className="mt-8">
                      <Button className="w-full bg-white text-black hover:bg-gray-200" size="lg" asChild>
                        <a href={selectedProject.link} target={selectedProject.link.startsWith("http") ? "_blank" : undefined}>
                          <ExternalLink className="mr-2 h-4 w-4" />
                          访问项目
                        </a>
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
