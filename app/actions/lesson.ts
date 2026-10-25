'use server'

import { prisma } from "@/lib/prisma"

export async function lessonNavigation(lessonId: string, courseId: string) {
    const currentLesson = await prisma.lesson.findFirst({
        where: {
            id: lessonId,
            chapter: {
                courseId,
            },
        },
        select: {
            id: true,
        },
    })

    if (!currentLesson) {
        return {
            previousLessonId: null,
            nextLessonId: null,
        }
    }

    const lessons = await prisma.lesson.findMany({
        where: {
            chapter: {
                courseId,
            },
        },
        select: {
            id: true,
        },
        orderBy: [
            {
                chapter: {
                    position: "asc",
                },
            },
            {
                position: "asc",
            },
        ],
    })

    const currentIndex = lessons.findIndex(
        (lesson) => lesson.id === lessonId
    )

    if (currentIndex === -1) {
        return {
            previousLessonId: null,
            nextLessonId: null,
            currentIndex: -1
        }
    }

    return {
        currentIndex,
        previousLessonId:
            currentIndex > 0
                ? lessons[currentIndex - 1].id
                : null,

        nextLessonId:
            currentIndex < lessons.length - 1
                ? lessons[currentIndex + 1].id
                : null
    }
}