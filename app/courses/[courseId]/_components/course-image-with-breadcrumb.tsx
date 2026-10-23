import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { Card } from "@/components/ui/card"
import Image from "next/image"

interface CourseImageWithBreadcrumbProps {
    imageUrl: string
    title: string
}

function CourseImageWithBreadcrumb({ imageUrl, title }: CourseImageWithBreadcrumbProps) {
    return (
        <div className="space-y-4">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/">خانه</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/courses">دوره‌ها</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbPage className="text-primary">{title}</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>

            <Card className="relative h-96 w-full aspect-video shadow-none!">
                <Image src={imageUrl} className="object-cover" fill alt={title}/>
            </Card>
        </div>
    )
}

export default CourseImageWithBreadcrumb