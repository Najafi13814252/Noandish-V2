import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent } from "@/components/ui/card"

function QuestionAccordion() {
    return (
        <section className="flex flex-col justify-center gap-10 text-gray-800 w-full rounded-4xl py-10 px-4 md:px-8">
            <div className="flex flex-col items-center gap-2">
                <span className="font-heading text-primary text-2xl text-center dark:text-white">سوال‌هایی که احتمالاً داری</span>
                <p className="text-lg text-gray-500 text-center dark:text-gray-300">اگه سوال دیگه‌ای داری، به پشتیبانی پیام بده</p>
            </div>

            <div className="flex justify-center items-center">
                <Accordion className="max-w-4xl relative p-2 border-none space-y-4">
                    <AccordionItem value="shipping" className="border border-primary/20 rounded-2xl bg-primary/8 dark:text-white">
                        <AccordionTrigger className="text-base">ما چه فرقی با بقیه آموزشگاه‌ها داریم؟</AccordionTrigger>
                        <AccordionContent className="dark:text-muted-foreground">
                            سه تا چیز که می‌تونی قبل از پول دادن چکشون کنی. اول اینکه مسیرت رو بر اساس جایی که الان هستی می‌چینیم، نه یه نقشه‌ی آماده که به همه می‌دن — برای همین جلسه‌ی اولش رایگانه، بیا حرف بزن و خودت ببین. دوم اینکه فیدبک روی کد خودت می‌گیری، نه روی یه تمرین فرضی که جوابش از قبل معلومه. سوم هم مدرک دانشگاه صنعتی شیرازه که با اسم یه دانشگاه واقعی صادر می‌شه، نه یه گواهی داخلی. چیزی هم که نداریم بگیم: تضمین استخدام نمی‌دیم و عدد و رقم اغراق‌آمیز نمی‌ذاریم جلوت.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="returns" className="border border-primary/20 rounded-2xl bg-primary/8 dark:text-white">
                        <AccordionTrigger className="text-base">بعد از خرید تا کی دوره به دستم میرسه؟</AccordionTrigger>
                        <AccordionContent className="dark:text-muted-foreground">
                            تا هر وقت که بخوای. با خرید هر دوره دسترسیت مادام‌العمره و به‌روزرسانی‌های بعدی همون دوره هم رایگان برات فعال می‌شه؛ لازم نیست دوباره چیزی بدی.

                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="support" className="border border-primary/20 rounded-2xl bg-primary/8 dark:text-white">
                        <AccordionTrigger className="text-base">وقت ندارم، اصلا میرسم؟</AccordionTrigger>
                        <AccordionContent className="dark:text-muted-foreground">
                            اگه هفته‌ای چند ساعت هم نمی‌تونی بذاری، هیچ دوره‌ای معجزه نمی‌کنه و ترجیح می‌دیم همین الان بگیم. ولی برای اکثر آدم‌ها مشکل نداشتنِ وقت نیست، هدر رفتنشه — سه ماه بین ده تا آموزش نصفه‌کاره چرخیدن. وقتی مسیر مشخص باشه، همون چند ساعت در هفته صرف چیز درست می‌شه. ویدیوها هم سر جاشون می‌مونن و هر وقت تونستی می‌بینی؛ جلسه‌های منتورینگ هم با هماهنگی خودت تنظیم می‌شه.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </section>
    )
}

export default QuestionAccordion