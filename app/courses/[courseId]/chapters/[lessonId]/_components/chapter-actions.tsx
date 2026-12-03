"use client"

import { useRouter } from "next/navigation"
import { useTransition } from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, } from "@/components/ui/card"

import { lessonNavigation } from "@/app/actions/lesson"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowLeft, ArrowRight, Eye } from "@hugeicons/core-free-icons"

interface ChapterActionsProps {
    title: string
    lessonId: string
    courseId: string
    isFirst: boolean
    isLast: boolean
    currentIndex: number
}

function ChapterActions({ title, lessonId, courseId, isFirst, isLast, currentIndex }: ChapterActionsProps) {
    const router = useRouter()
    const [isPending, startTransition] = useTransition()

    function navigateLesson(direction: "previous" | "next") {
        startTransition(async () => {
            const navigation = await lessonNavigation(
                lessonId,
                courseId
            )

            const targetLessonId =
                direction === "previous"
                    ? navigation.previousLessonId
                    : navigation.nextLessonId

            if (!targetLessonId) return

            router.push(
                `/courses/${courseId}/chapters/${targetLessonId}`
            )
        })
    }

    return (
        <Card className="shadow-none!">
            <CardHeader>
                <div className="flex items-center gap-x-2">
                    <Button size="icon" variant="outline">{currentIndex + 1}</Button>
                    <CardTitle>{title}</CardTitle>
                </div>
            </CardHeader>

            <CardContent className="flex justify-between items-center">
                <Button
                    size="lg"
                    variant="outline"
                    disabled={isPending || isLast}
                    onClick={() => navigateLesson("next")}
                    className="disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    <HugeiconsIcon icon={ArrowRight} />
                    بعدی
                </Button>

                <Button size="lg" variant="outline">
                    <HugeiconsIcon icon={Eye} />
                    این ویدئو را کامل مشاهده کردم
                </Button>

                <Button
                    size="lg"
                    variant="outline"
                    disabled={isPending || isFirst}
                    onClick={() => navigateLesson("previous")}
                    className="disabled:opacity-40 disabled:cursor-not-allowed"
                >
                    قبلی
                    <HugeiconsIcon icon={ArrowLeft} />
                </Button>
            </CardContent>
        </Card>
    )
}

export default ChapterActions
