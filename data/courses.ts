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

    return courses.map(({teacher, ...course }) => {
        return {
            ...course,
            teacher: teacher.user
        }
    })
}

export type CourseType = Awaited<ReturnType<typeof getAllCourses>>[number]