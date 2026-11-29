import { getCourseById } from "@/data/courses"
import { Suspense } from "react"
import CourseDescription from "./_components/course-description"
import CourseOverview from "./_components/course-overview"
import CourseChapters from "./_components/course-chapters"
import CourseRate from "./_components/course-rate"
import CourseHero from "./_components/course-hero"
import { Card, CardContent } from "@/components/ui/card"
import CourseTeacher from "./_components/course-teacher"

function CoursePage({ params }: { params: Promise<{ courseId: string }> }) {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <Details params={params} />
        </Suspense>
    )
}

export default CoursePage

async function Details({ params }: { params: Promise<{ courseId: string }> }) {

    const { courseId } = await params
    const course = await getCourseById(courseId)

    return (
        <section className="mt-4 w-full flex flex-col gap-y-4">

            <CourseHero
                imageUrl={course?.imageUrl ?? ""}
                title={course?.title ?? ""}
                price={course?.price ?? 0}
            />

            <div className="w-full flex gap-x-4 px-4">
                {/* جزئیات دوره */}
                <Card className="w-3/4 ">
                    <CardContent className="space-y-12">
                        <CourseDescription description={course?.description ?? ""} />

                        <CourseChapters
                            courseId={courseId}
                            chapters={course.chapters ?? []}
                        />
                    </CardContent>
                </Card>

                {/* فروش و دیگر جزئیات دوره */}
                <div className="w-1/4 space-y-6">
                    <CourseRate />

                    <CourseOverview
                        duration={course.totalDuration ?? 0}
                        level={course.level?.name ?? 'فاقد تایین سطح'}
                    />

                    <CourseTeacher 
                    name={course.teacher.name ?? 'مدرس دوره'}
                    avatar={course.teacher.avatar ?? '/images/person.webp'}
                    />
                </div>
            </div>
        </section>
    )
}