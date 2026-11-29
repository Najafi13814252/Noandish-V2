import { Card, CardContent } from "@/components/ui/card"
import { formatDuration } from "@/lib/formatDuration"
import { CalendarSync, Chart02Icon, Clock, CustomerSupportIcon, Folder, Users } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

interface CourseOverviewProps {
    duration: number
    level: string
}


function CourseOverview({ duration, level }: CourseOverviewProps) {

    const overview = [
        { id: 1, title: 'زمان دوره', icon: Clock, value: formatDuration(duration) },
        { id: 2, title: 'سطح دوره', icon: Chart02Icon, value: level },
        { id: 3, title: 'پیش‌نیاز دوره', icon: Folder, value: 'ندارد' },
        { id: 4, title: 'وضعیت دوره', icon: CalendarSync, value: 'تکمیل شده' },
        { id: 5, title: 'پشتیبانی دوره', icon: CustomerSupportIcon, value: 'مادام‌العمر' },
    ]

    return (
        <Card>
            <CardContent className="space-y-4">
                <ul className="text-muted-foreground text-sm space-y-6">
                    {overview.map(item => (
                        <li className="flex items-center gap-x-2 justify-between" key={item.id}>
                            <div className="flex items-center gap-x-2">
                                <HugeiconsIcon icon={item.icon} className="size-4" />
                                <p>{item.title}: </p>
                            </div>

                            {item.value}
                        </li>
                    ))}
                </ul>

                <hr />

                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-x-2 text-muted-foreground">
                        <HugeiconsIcon icon={Users} className="size-4" />
                        <p>تعداد دانشجو:</p>
                    </div>

                    <p className="text-2xl font-bold text-primary">{1141}</p>
                </div>
            </CardContent>
        </Card>
    )
}

export default CourseOverview