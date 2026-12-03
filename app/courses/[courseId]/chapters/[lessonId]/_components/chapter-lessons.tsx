
import Link from "next/link"

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

import { Badge } from "@/components/ui/badge"
import { getCourseChapters } from "@/data/courses"

import { HugeiconsIcon } from "@hugeicons/react"
import {
    BookOpen,
    Lock,
    PlayCircleIcon,
    CheckmarkCircle02Icon,
    Clock01Icon,
} from "@hugeicons/core-free-icons"

type ChapterLessonsProps = {
    courseId: string
    currentLessonId: string
    currentChapterId: string
}

export default async function ChapterLessons({
    courseId,
    currentLessonId,
    currentChapterId,
}: ChapterLessonsProps) {

    const chapters = await getCourseChapters(courseId)

    const totalLessons = chapters.reduce(
        (total, chapter) => total + chapter.lessons.length,
        0
    )

    const formatDuration = (duration: number | null) => {
        if (duration === null) return null

        const minutes = Math.floor(duration / 60)
        const seconds = Math.floor(duration % 60)

        return `${minutes}:${String(seconds).padStart(2, "0")}`
    }

    return (
        <div
            className="rounded-2xl border bg-card overflow-hidden shadow-sm">
            {/* Header */}
            <div className="relative overflow-hidden p-5">
                <div className="absolute -left-8 -top-12 size-32 rounded-full bg-primary/5 blur-2xl" />

                <div className="relative">
                    <div className="flex items-center gap-3">
                        <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <HugeiconsIcon
                                icon={BookOpen}
                                className="size-5"
                            />
                        </div>

                        <div>
                            <h3 className="font-heading text-base">
                                محتوای دوره
                            </h3>
                            <p className="mt-1 text-xs text-muted-foreground">
                                مسیر یادگیری شما
                            </p>
                        </div>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                        <div className="rounded-xl border bg-background/70 p-3">
                            <p className="text-xs text-muted-foreground">
                                تعداد فصل‌ها
                            </p>
                            <p className="mt-1 text-lg font-bold tabular-nums">
                                {chapters.length}
                                <span className="mr-1 text-xs font-normal text-muted-foreground">
                                    فصل
                                </span>
                            </p>
                        </div>

                        <div className="rounded-xl border bg-background/70 p-3">
                            <p className="text-xs text-muted-foreground">
                                تعداد جلسات
                            </p>
                            <p className="mt-1 text-lg font-bold tabular-nums">
                                {totalLessons}
                                <span className="mr-1 text-xs font-normal text-muted-foreground">
                                    جلسه
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Chapters */}
            <div className="px-4 pb-4">
                <Accordion
                    defaultValue={[currentChapterId]}
                    className="w-full"
                >
                    {chapters.map((chapter, index) => {

                        const isCurrentChapter =
                            chapter.id === currentChapterId

                        return (
                            <AccordionItem
                                key={chapter.id}
                                value={chapter.id}
                                className="border-b last:border-0"
                            >
                                <AccordionTrigger className="gap-3 rounded-xl px-2 py-4 text-right hover:no-underline hover:bg-muted/50 [&>svg]:text-muted-foreground [&>svg]:size-4">
                                    <div className="flex min-w-0 flex-1 items-center gap-3">

                                        <div
                                            className={`flex size-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors ${isCurrentChapter
                                                ? "bg-primary text-primary-foreground"
                                                : "bg-muted text-muted-foreground"
                                                }`}
                                        >
                                            {String(index + 1).padStart(2, "0")}
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-semibold">
                                                {chapter.title}
                                            </p>

                                            <p className="mt-1 text-xs text-muted-foreground">
                                                {chapter.lessons.length} جلسه آموزشی
                                            </p>
                                        </div>
                                    </div>
                                </AccordionTrigger>

                                <AccordionContent className="pb-3">
                                    <div className="relative mr-5 space-y-1 border-r border-dashed border-border pr-3">

                                        {chapter.lessons.map((lesson, lessonIndex) => {

                                            const isActive =
                                                lesson.id === currentLessonId

                                            const duration = formatDuration(
                                                lesson.duration
                                            )

                                            return (
                                                <div
                                                    key={lesson.id}
                                                    className={`relative rounded-xl transition-all ${isActive
                                                        ? "bg-primary/10"
                                                        : "hover:bg-muted/70"
                                                        } ${lesson.isLock
                                                            ? "opacity-60"
                                                            : ""
                                                        }`}
                                                >
                                                    {isActive && (
                                                        <span className="absolute -right-4.25 top-3 h-6 w-1 rounded-r-2xl bg-primary" />
                                                    )}

                                                    <div className="flex items-center gap-3 px-3 py-3">

                                                        <div
                                                            className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${isActive
                                                                ? "bg-primary text-primary-foreground"
                                                                : "bg-muted text-muted-foreground"
                                                                }`}
                                                        >
                                                            <HugeiconsIcon
                                                                icon={
                                                                    lesson.isLock
                                                                        ? Lock
                                                                        : isActive
                                                                            ? PlayCircleIcon
                                                                            : CheckmarkCircle02Icon
                                                                }
                                                                className="size-4"
                                                            />
                                                        </div>

                                                        <div className="min-w-0 flex-1">
                                                            {lesson.isLock ? (
                                                                <span className="block truncate text-xs font-medium text-muted-foreground">
                                                                    {lesson.title}
                                                                </span>
                                                            ) : (
                                                                <Link
                                                                    href={`/courses/${courseId}/lessons/${lesson.id}`}
                                                                    className={`no-underline decoration-transparent block truncate text-xs font-medium transition-colors ${isActive
                                                                        ? "text-primary"
                                                                        : "hover:text-primary"
                                                                        }`}
                                                                >
                                                                    {lesson.title}
                                                                </Link>
                                                            )}

                                                            <div className="mt-1.5 flex items-center justify-between gap-2">
                                                                <div className="flex items-center gap-2">
                                                                    <span className="text-[10px] text-muted-foreground">
                                                                        جلسه {lessonIndex + 1}
                                                                    </span>

                                                                    {lesson.isFree && (
                                                                        <Badge
                                                                            variant="secondary"
                                                                            className="h-4 rounded px-1 text-[9px] text-emerald-600"
                                                                        >
                                                                            رایگان
                                                                        </Badge>
                                                                    )}
                                                                </div>

                                                                {duration && (
                                                                    <div className="flex shrink-0 items-center gap-1 text-muted-foreground">
                                                                        <HugeiconsIcon
                                                                            icon={Clock01Icon}
                                                                            className="size-3"
                                                                        />
                                                                        <span className="text-[10px] tabular-nums">
                                                                            {duration}
                                                                        </span>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        )
                    })}
                </Accordion>
            </div>
        </div>
    )
}
