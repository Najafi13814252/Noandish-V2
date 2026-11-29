import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

interface CourseTeacherProps {
  name: string
  avatar: string
}

function CourseTeacher({ name, avatar }: CourseTeacherProps) {
  return (
    <Card className="py-2! rounded-full">
      <CardContent className="px-2! flex justify-between items-center">
        <div className="flex items-center gap-x-2"> 
          <Avatar size="lg">
            <AvatarImage
              src={avatar}
              alt={name}
            />
            <AvatarFallback>{name}</AvatarFallback>
          </Avatar>

          <div className="flex flex-col gap-y-1">
            <p className="font-heading">{name}</p>
            <span className="text-xs text-muted-foreground">مدرس دوره</span>
          </div>
        </div>

        <HugeiconsIcon icon={ArrowLeft} className="text-primary"/>
      </CardContent>
    </Card>
  )
}

export default CourseTeacher