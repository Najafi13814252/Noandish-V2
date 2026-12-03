import { Suspense } from "react"
import ChapterVideo from "./_components/chapter-video"
import { getLesson } from "@/data/courses"
import ChapterActions from "./_components/chapter-actions"
import { lessonNavigation } from "@/app/actions/lesson"
import ChapterLessons from "./_components/chapter-lessons"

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

    const navigation = await lessonNavigation(lessonId, courseId)

    console.log(lessonId);


    return (
        <section className="w-full mt-4 space-y-4">

            {/* ویدئوی جلسه */}
            <div className="w-full">
                <ChapterVideo
                    videoUrl={lesson?.videoUrl ?? "/videoTest.mp4"}
                />
            </div>

            {/* اکشن‌ها و آکاردئون */}
            <div className="w-full flex gap-x-4 items-start">

                {/* اکشن‌های جلسه */}
                <div className="flex-1 min-w-0">
                    {lesson && (
                        <ChapterActions
                            title={lesson.title}
                            lessonId={lessonId}
                            courseId={courseId}
                            isFirst={!navigation.previousLessonId}
                            isLast={!navigation.nextLessonId}
                            currentIndex={navigation.currentIndex!}
                        />
                    )}
                </div>

                {/* آکاردئون جلسات */}
                <div className="w-1/3 shrink-0">
                    {lesson && (
                        <ChapterLessons
                            courseId={courseId}
                            currentLessonId={lessonId}
                            currentChapterId={lesson.chapter.id}
                        />
                    )}
                </div>

            </div>
        </section>
    )
}