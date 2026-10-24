import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

function ChapterActions() {
    return (
        <Card className="shadow-none!">
            <CardContent className="flex justify-between items-center">
                <Button size="lg">قبلی</Button>
                <Button size="lg">دیدم</Button>
                <Button size="lg">بعدی</Button>
            </CardContent>
        </Card>
    )
}

export default ChapterActions