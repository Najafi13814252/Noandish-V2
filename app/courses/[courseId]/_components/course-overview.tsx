import { Card, CardContent } from "@/components/ui/card"
import { formatDuration } from "@/lib/formatDuration"
import { CalendarSync, Chart02Icon, Clock, PropertyNewIcon, Users } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

interface CourseOverviewProps {
    duration: number
    level: string
}


function CourseOverview({ duration, level }: CourseOverviewProps) {

    const overview = [
        { id: 1, title: 'تعداد دانشجو', icon: Users, value: '1141 نفر' },
        { id: 2, title: 'مدت زمان', icon: Clock, value: formatDuration(duration) },
        { id: 3, title: 'سطح دوره', icon: Chart02Icon, value: level },
        { id: 4, title: 'وضعیت دوره', icon: CalendarSync, value: 'تکمیل شده' }
    ]

    return (
        <div className="space-y-4">
            <span className="font-heading text-xl flex items-center gap-x-2 text-primary">
                <HugeiconsIcon icon={PropertyNewIcon} className="size-7 text-primary/50" />
                جزئیات
            </span>

            <div className="grid grid-cols-4 gap-x-8">
                {overview.map(item => (
                    <Card key={item.id} className="text-center border border-primary/20 shadow-none! dark:border-primary/20">
                        <CardContent className="flex flex-col gap-y-2">
                            <span className="text-muted-foreground text-sm">{item.title}</span>
                            <div className="flex items-center gap-x-2 justify-center font-semibold text-primary">
                                <HugeiconsIcon icon={item.icon} />
                                <span>{item.value}</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}

export default CourseOverview