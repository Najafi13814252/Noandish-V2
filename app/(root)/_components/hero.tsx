import Image from "next/image"
import Link from "next/link"

import { HugeiconsIcon } from "@hugeicons/react"
import { AssignmentsIcon, BookOpen01Icon, CheckIcon, Clock, Directions01Icon, MentoringIcon, MortarboardIcon } from "@hugeicons/core-free-icons"
import { buttonVariants } from "@/components/ui/button"

function Hero() {
  return (
    <section className="relative flex lg:flex-row flex-col-reverse items-center justify-between pr-20 rounded-lg font-dana overflow-hidden">
      <div className="text-center lg:text-right">
        <div className="px-4 py-2 shadow rounded-full flex items-center gap-x-2 w-fit bg-white mb-4 dark:bg-slate-800">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75"></span>
            <span className="relative inline-flex size-2.5 rounded-full bg-teal-500"></span>
          </span>
          <span className="text-sm text-muted-foreground">از 0 مطلق تا 100 قله کنار شما هستیم</span>
        </div>

        <p className="text-4xl text-teal-700 leading-16 font-heading dark:text-slate-200"> آموزش‌های تخصصی همراه با توسعه فردی<br />
          برای سازمان‌ها و شرکت‌ها <br /> با <span className="text-secondary dark:text-primary">بنیاد تعالی آموزش نو اندیش</span></p>
        <p className="text-base max-w-lg mx-auto lg:mx-0 text-muted-foreground leading-relaxed my-8 dark:text-gray-200">بهترین و بروزترین
          آموزش‌ها با بهترین و مجرب‌ترین اساتید ایران از مبتدی تا پیشرفته، کارمند تا فریلنسر همه باهم برای پیشرفت و
          تعالی</p>

        <div className="space-x-2">
          <Link href="/courses" className={buttonVariants({ className: "bg-secondary text-primary! hover:bg-yellow-300 dark:hover:bg-transparent hover:dark:bg-primary/20", size: "lg" })}>
            <HugeiconsIcon icon={BookOpen01Icon} className="size-6" />
            <span className="text-lg font-medium cursor-pointer">مشاهده دوره‌ها</span>
          </Link>

          <Link href="/courses" className={buttonVariants({ className: "text-primary! border-secondary! bg-background! hover:bg-secondary/5! dark:border-none! dark:text-teal-500! dark:bg-teal-500/10! hover:dark:bg-teal-500/20!", size: "lg" })}>
            <HugeiconsIcon icon={Directions01Icon} className="size-6" />
            <span className="text-lg font-medium cursor-pointer">مسیر یادگیری</span>
          </Link>
        </div>

        {/* overview */}
        <div className="flex items-center gap-20 mt-8">
          <div className="flex items-center gap-x-2">
            <HugeiconsIcon icon={MortarboardIcon} className="size-8 text-secondary dark:text-primary" />
            <div className="flex flex-col items-start">
              <span className="text-xl font-medium text-primary dark:text-teal-500">+350هزار</span>
              <span className="text-muted-foreground">
                دانشجو
              </span>
            </div>
          </div>
          <div className="flex items-center gap-x-2">
            <HugeiconsIcon icon={Clock} className="size-8 text-secondary dark:text-primary" />
            <div className="flex flex-col items-start">
              <span className="text-xl font-medium text-primary dark:text-teal-500">+5000</span>
              <span className="text-muted-foreground">
                ساعت آموزش
              </span>
            </div>
          </div>
          <div className="flex items-center gap-x-2">
            <HugeiconsIcon icon={AssignmentsIcon} className="size-8 text-secondary dark:text-primary" />
            <div className="flex flex-col items-start">
              <span className="text-xl font-medium text-primary dark:text-teal-500">+170</span>
              <span className="text-muted-foreground">
                دوره تخصصی
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* تصویر شاخص */}
      <div className="relative">
        <Image
          src="/hero.avif"
          alt="Hero_Image"
          width={640}
          height={640}
        />

        <div className="absolute top-8 left-24 z-20 bg-white/10 shadow backdrop-blur-sm rounded-2xl w-fit p-4 flex items-center gap-2 dark:bg-background/10 dark:backdrop-blur-2xl">
          <HugeiconsIcon
            icon={CheckIcon}
            className="bg-teal-100/50 text-teal-500 p-2 rounded-full size-10 dark:bg-teal-500/50 dark:text-white"
          />

          <div className="flex flex-col items-start gap-2">
            <span className="text-sm font-bold">پروژه واقعی</span>
            <span className="text-xs text-muted-foreground">
              برای رزومه قوی‌تر
            </span>
          </div>
        </div>

        <div className="absolute bottom-60 -right-8 z-20 bg-white/10 shadow backdrop-blur-sm rounded-2xl w-fit p-4 flex items-center gap-2 dark:bg-background/10 dark:backdrop-blur-2xl">
          <HugeiconsIcon
            icon={MentoringIcon}
            className="bg-yellow-100/50 text-yellow-400 p-2 rounded-full size-10 dark:bg-yellow-300/80 dark:text-white"
          />

          <div className="flex flex-col items-start gap-2">
            <span className="text-sm font-bold">منتور</span>
            <span className="text-xs text-muted-foreground">
              تا قله کنار همیم
            </span>
          </div>
        </div>
      </div>

    </section>
  )
}

export default Hero