import { Suspense } from "react"
import ChapterVideo from "./_components/chapter-video"
import { getLesson } from "@/data/courses"
import ChapterActions from "./_components/chapter-actions"

function ChapterPage({ params }: { params: Promise<{ lessonId: string, courseId: string }> }) {
    return (
        <Suspense fallback={<p>lOADING...</p>}>
            <Lessons params={params} />
        </Suspense>
    )
}

export default ChapterPage

async function Lessons({ params }: { params: Promise<{ lessonId: string, courseId: string }> }) {

    const { lessonId, courseId } = await params

    const lesson = await getLesson(lessonId)

    return (
        <section className="w-full flex gap-x-4 mt-4">
            {/* ویدئوی جلسه */}
            <div className="w-3/4 space-y-12">
                <ChapterVideo
                    videoUrl={lesson?.videoUrl ?? '/videoTest.mp4'}
                />
                
                <ChapterActions />
            </div>

            {/* آکاردئون جلسات */}
            <div className="w-1/4">

            </div>
        </section>
    )
}