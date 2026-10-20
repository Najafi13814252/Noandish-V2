import { type CourseType } from "@/data/courses"
import { Card } from "../ui/card"

import { BookOpen, Clock, GraduationCapIcon, Star } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import Image from "next/image"
import Link from "next/link"
import { formatDuration } from "@/lib/formatDuration"


function CourseCard({ id, imageUrl, title, discount, price, teacher}: CourseType) {
    return (
        <Card className="flex flex-col relative gap-2 border bg-white border-teal-200 shadow-teal-50 p-3 cursor-pointer transform transition-transform duration-200 hover:scale-105 dark:bg-gray-800 dark:border-gray-700 dark:shadow-none">

            {/* عکس دوره */}
            <Link href={`/courses/${id}`}>
                <Image src={imageUrl || '/images/img-1.webp'} width={400} height={250} className="w-full h-40 object-cover rounded-xl" loading="lazy" alt="Course_Image" />
            </Link>


            <section className="flex flex-col gap-5">
                {/* عنوان دوره */}

                <div className="flex items-center justify-between">
                    <Link href={`/courses/${id}`}>
                        <p className="text-lg font-bold text-gray-800 dark:text-white">{title}</p>
                    </Link>
                    {/* <WishlistButton courseId={id} isWishlisted={isWishlisted} /> */}
                </div>


                {/* جزئیات دوره */}
                <div className="flex gap-2 text-xs font-medium">
                    {/* <div className="flex items-center gap-1 whitespace-nowrap dark:text-gray-50">
                        <HugeiconsIcon className="text-sky-500 size-5" icon={BookOpen} />
                        <p>{73} درس</p>
                    </div> */}
                    <div className="flex items-center gap-1 whitespace-nowrap bg-green-500/9 px-2 py-1 rounded-full dark:text-gray-50">
                        <HugeiconsIcon className="text-green-500/50 size-4.5" icon={GraduationCapIcon} />
                        <p className="text-green-500">{(1124).toLocaleString('fa-ir')} دانشجو</p>
                    </div>
                    <div className="flex items-center gap-1 dark:text-gray-50 whitespace-nowrap bg-pink-500/9 px-2 py-1 rounded-full">
                        <HugeiconsIcon className="text-pink-500/50 size-4.5" icon={Clock} />
                        <p className="text-pink-500">{formatDuration(40000)}</p>
                    </div>
                </div>
            </section>

            {/* پروفایل معلم */}
            <section className="flex justify-between mt-6 items-center">
                <div className="flex items-center gap-1.5 text-gray-500 hover:text-teal-500 duration-200">
                    <img src={teacher.avatar ?? "/images/person.webp"} alt="teacher_profile" className="rounded-full w-7 h-7 object-cover" />
                    <span className="text-sm">{teacher.name ?? "علی احمدی"}</span>
                </div>

                <div className="flex gap-1">
                    <p className="text-gray-500 text-sm relative top-0.5">({3.6})</p>
                    <div className="flex flex-row-reverse items-end">
                        {Array.from({ length: 5 }).map((_, index) => {
                            const fill = Math.max(0, Math.min(1, Number(3.6) - index))

                            return (
                                <div key={index} className="relative" dir="ltr">
                                    <HugeiconsIcon
                                        icon={Star}
                                        className="size-4 text-gray-300 fill-gray-300"
                                    />

                                    <div
                                        className="absolute inset-0 overflow-hidden"
                                        style={{ width: `${fill * 100}%` }}
                                    >
                                        <HugeiconsIcon
                                            icon={Star}
                                            className="size-4 text-yellow-400 fill-yellow-400"
                                        />
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            <hr className="text-gray-200 dark:text-gray-700" />

            {/* قیمیت دوره */}
            <section className="flex justify-end items-center gap-1 dark:text-white">
                {discount !== 0 ? (
                    <div className="w-full flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <p className="text-sm bg-red-500 text-white font-medium p-1 rounded-md">{discount}%</p>
                            <p className="line-through text-gray-500">{price?.toLocaleString('fa-IR')}</p>
                        </div>
                        {discount === 100 ? (
                            <p className="text-xl font-heading text-teal-500 dark:text-white">رایگان!</p>
                        ) : (
                            <p className="text-xl font-medium">{(price! - (price! * discount! / 100)).toLocaleString('fa-IR')} <span className="text-sm font-normal text-gray-400">تومان </span></p>
                        )}
                    </div>
                ) : (
                    <p className="text-xl font-medium">{price?.toLocaleString('fa-IR')} <span className="text-sm font-normal text-gray-400">تومان </span></p>
                )}
            </section>
        </Card>
    )
}

export default CourseCard
