import { prisma } from "@/lib/prisma";

export async function getAllCourses() {
    "use cache"
    const courses = await prisma.course.findMany({
        select: {
            id: true,
            imageUrl: true,
            title: true,
            price: true,
            discount: true,
            teacher: {
                select: {
                    user: {
                        select: {
                            name: true,
                            avatar: true
                        }
                    }
                }
            }
        },

    })

    return courses.map(({ teacher, ...course }) => {
        return {
            ...course,
            teacher: teacher.user
        }
    })
}

export async function getCourseById(courseId: string) {
    "use cache"

    const course = await prisma.course.findUnique({
        where: {
            id: courseId
        },
        select: {
            id: true,
            imageUrl: true,
            title: true,
            price: true,
            discount: true,
            description: true,
            teacher: {
                select: {
                    bio: true,
                    expertise: true,
                    user: {
                        select: {
                            name: true,
                            avatar: true
                        }
                    }
                }
            },
            category: {
                select: {
                    name: true
                }
            },
            level: {
                select: {
                    name: true
                }
            },
            chapters: {
                select: {
                    id: true,
                    title: true,
                    lessons: {
                        select: {
                            id: true,
                            title: true,
                            duration: true,
                            isFree: true
                        }
                    }
                }
            }
        }
    })

    const lessons = course?.chapters.flatMap((c) => c.lessons)
    const chapters = course?.chapters.flatMap((c) => {
        return {
            id: c.id,
            title: c.title,
            lessons: c.lessons,
        }
    })

    return {
        ...course,
        teacher: {
            name: course?.teacher.user.name,
            avatar: course?.teacher.user.avatar
        },
        lessonsCount: lessons?.length,
        chapters,
        totalDuration: lessons?.reduce((sum, l) => sum + (l.duration ?? 0), 0), // ثانیه
    }
}

export async function getLesson(lessonId: string) {
    "use cache"
    const lesson = await prisma.lesson.findUnique({
        where: {
            id: lessonId
        },
        select: {
            id: true,
            duration: true,
            isFree: true,
            isLock: true,
            title: true,
            videoUrl: true,
            posterUrl: true,
            chapter: {
                select: {
                    id: true,
                    title: true
                }
            }
        }
    })

    return lesson

}

export async function getCourseChapters(courseId: string) {
    "use cache"

    const chapters = await prisma.chapter.findMany({
        where: {
            courseId
        },
        orderBy: {
            position: "asc"
        },
        select: {
            id: true,
            title: true,
            position: true,
            lessons: {
                orderBy: {
                    position: "asc"
                },
                select: {
                    id: true,
                    title: true,
                    duration: true,
                    isFree: true,
                    isLock: true,
                    position: true
                }
            }
        }
    })

    return chapters
}

export type CourseType = Awaited<ReturnType<typeof getAllCourses>>[number]
export type CourseByIdType = Awaited<ReturnType<typeof getCourseById>>