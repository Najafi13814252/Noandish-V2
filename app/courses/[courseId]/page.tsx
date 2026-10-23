import { getCourseById } from "@/data/courses"
import { Suspense } from "react"
import CourseImageWithBreadcrumb from "./_components/course-image-with-breadcrumb"
import CourseDescription from "./_components/course-description"
import CourseOverview from "./_components/course-overview"
import CourseChapters from "./_components/course-chapters"
import CoursePurchase from "./_components/course-purchase"
import CourseRate from "./_components/course-rate"
// import CourseTeacher from "./_components/course-teacher"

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
        <section className="w-full flex gap-x-4 mt-4">
            {/* جزئیات دوره */}
            <div className="w-3/4 space-y-12">
                <CourseImageWithBreadcrumb
                    imageUrl={course?.imageUrl ?? ""}
                    title={course?.title ?? ""}
                />

                <CourseDescription description={course?.description ?? ""} />

                <CourseOverview
                    duration={course.totalDuration ?? 0}
                    level={course.level?.name ?? 'فاقد تایین سطح'}
                />

                <CourseChapters
                    courseId={courseId}
                    chapters={course.chapters ?? []}
                />
            </div>

            {/* فروش و دیگر جزئیات دوره */}
            <div className="w-1/4 space-y-6">
                <CoursePurchase
                    title={course?.title ?? ""}
                    price={course.price ?? 0}
                    discount={course.discount ?? 0}
                    lessonsCount={course.lessonsCount ?? 0}
                />

                <CourseRate />

                {/* <CourseTeacher
                    teacher={course.teacher}
                /> */}
            </div>
        </section>
    )
}