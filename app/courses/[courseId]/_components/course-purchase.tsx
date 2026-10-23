import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ComputerVideoIcon, CustomerSupportIcon, FileUnlockedIcon, ShoppingBagAddIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

interface CoursePurchaseProps {
    title: string
    price: number
    discount: number
    lessonsCount: number
}

function CoursePurchase({ title, price, discount, lessonsCount }: CoursePurchaseProps) {
    return (
        <Card className="shadow-none! border border-primary/20 mt-9">
            <CardContent className="space-y-4">
                <p className="text-lg font-semibold">{title}</p>
                <hr />

                <ul className="text-muted-foreground text-sm space-y-2">
                    <li className="flex items-center gap-x-2">
                        <HugeiconsIcon icon={ComputerVideoIcon} className="size-4" />
                        <span>{lessonsCount} فایل ویدئوی آموزشی</span>
                    </li>
                    <li className="flex items-center gap-x-2">
                        <HugeiconsIcon icon={FileUnlockedIcon} className="size-4" />
                        دسترسی همیشگی به دوره
                    </li>
                    <li className="flex items-center gap-x-2">
                        <HugeiconsIcon icon={CustomerSupportIcon} className="size-4" />
                        پشتیبانی مادام‌العمر
                    </li>
                </ul>

                {discount > 0 ? (
                    <div></div>
                ) : (
                    <div className="flex flex-col items-end">
                        <p className="text-2xl font-semibold">{price.toLocaleString('fa-ir')}</p>
                        <span className="text-xs font-medium">تومان</span>
                    </div>
                )}

                <Button className="w-full" size="lg">
                    <HugeiconsIcon icon={ShoppingBagAddIcon} className="size-5" />
                    افزودن به سبد خرید
                </Button>
            </CardContent>
        </Card>
    )
}

export default CoursePurchase