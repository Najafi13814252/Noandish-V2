import { Card, CardContent } from "@/components/ui/card"
import { Star, StarCircleIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

function CourseRate() {
    return (
        <Card className="py-4! rounded-full border-secondary/20 bg-secondary/10 dark:border-primary/20 dark:bg-primary/10">
            <CardContent className="flex justify-between items-center px-4!">
                <HugeiconsIcon icon={StarCircleIcon} className="size-10 text-secondary dark:text-primary"/>
                <div className="flex flex-col items-end gap-1">
                    <div className="flex flex-row-reverse items-end">
                        {Array.from({ length: 5 }).map((_, index) => {
                            const fill = Math.max(0, Math.min(1, Number(3.6) - index))

                            return (
                                <div key={index} className="relative" dir="ltr">
                                    <HugeiconsIcon
                                        icon={Star}
                                        className="size-5 text-yellow-400/30 fill-yellow-400/30"
                                    />

                                    <div
                                        className="absolute inset-0 overflow-hidden"
                                        style={{ width: `${fill * 100}%` }}
                                    >
                                        <HugeiconsIcon
                                            icon={Star}
                                            className="size-5 text-yellow-400 fill-yellow-400"
                                        />
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                    <p className="text-muted-foreground text-sm relative top-0.5">(138) 3.6</p>
                </div>
            </CardContent>
        </Card>
    )
}

export default CourseRate