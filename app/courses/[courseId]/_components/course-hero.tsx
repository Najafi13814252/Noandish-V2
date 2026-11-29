
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
} from "@/components/ui/card"
import { Heart, Link, Share, ShoppingBagAddIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import Image from "next/image"

interface CourseHeroProps {
    imageUrl: string
    title: string
    price: number
}

function CourseHero({ imageUrl, title, price }: CourseHeroProps) {
    return (
        <div className="relative mx-auto px-4" dir="ltr">

            <Card className="py-0!">
                <CardContent className="flex flex-col-reverse gap-6 p-5 md:flex-row md:items-center md:gap-8 md:p-7">

                    {/* Course Information */}
                    <div
                        dir="rtl"
                        className="flex flex-1 flex-col justify-between gap-6"
                    >
                        {/* Title and Description */}
                        <div>
                            <h2 className="text-2xl font-heading text-slate-900 md:text-3xl dark:text-white">
                                {title}
                            </h2>

                            <p className="mt-5 text-sm leading-8 text-muted-foreground">
                                لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ،
                                و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه
                                روزنامه و مجله در ستون و سطرآنچنان که لازم است، و کاربردهای
                                متنوع با هدف بهبود ابزارهای کاربردی می‌باشد.
                            </p>
                        </div>

                        {/* Price and Button */}
                        <div className="flex flex-wrap items-center justify-between gap-5">
                            <div className="flex items-center gap-3">
                                <span className="text-xs text-slate-400">
                                    قیمت دوره:
                                </span>

                                <span className="text-xl font-extrabold text-primary">
                                    {price.toLocaleString("fa-IR")} تومان
                                </span>
                            </div>

                            <Button size="lg">
                                <HugeiconsIcon
                                    icon={ShoppingBagAddIcon}
                                    className="size-4"
                                />
                                افزودن به سبد خرید
                            </Button>
                        </div>
                    </div>

                    {/* Course Image */}
                    <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-2xl border border-slate-200 md:w-[40%]">
                        <Image
                            src={imageUrl}
                            alt={title}
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 40vw"
                            className="object-cover"
                        />
                    </div>

                </CardContent>
            </Card>

            {/* Floating Actions */}
            <div className="absolute right-4 top-1/2 z-10 hidden -translate-y-1/2 translate-x-1/2 flex-col items-center gap-5 rounded-full bg-white p-1 text-slate-400 shadow-md md:flex dark:bg-slate-900 dark:border dark:border-slate-800">

                <Button
                    size="icon"
                    variant="ghost"
                    aria-label="افزودن به علاقه‌مندی‌ها"
                    className="transition hover:text-red-500"
                >
                    <HugeiconsIcon icon={Heart} className="size-5" />
                </Button>

                <Button
                    size="icon"
                    variant="ghost"
                    aria-label="اشتراک‌گذاری"
                    className="transition hover:text-blue-500"
                >
                    <HugeiconsIcon icon={Share} className="size-5" />
                </Button>

                <Button
                    size="icon"
                    variant="ghost"
                    aria-label="کپی لینک دوره"
                    className="transition hover:text-blue-500"
                >
                    <HugeiconsIcon icon={Link} className="size-5" />
                </Button>

            </div>
        </div>
    )
}

export default CourseHero
