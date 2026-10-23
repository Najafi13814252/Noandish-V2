// اجرا: npx tsx script.ts

import { prisma } from "./lib/prisma";

async function main() {
    // const teacher = await prisma.user.create({
    //     data: {
    //         name: 'وحید زمانی',
    //         email: 'zamani1234@gmail.com',
    //         password: 'zamani1234',
    //         role: 'TEACHER',
    //         teacher: {
    //             create: {
    //                 bio: ''
    //             }
    //         }
    //     },
    //     include: {
    //         teacher: true
    //     },
    // });
    // console.log("Created Teacher:", teacher);


    const chapter = await prisma.chapter.create({
        data: {
            title: 'معرفی دوره',
            courseId: 'ef386cfe-92db-49f0-b56e-34b9a0eed4bf',
            position: 0,
            lessons: {
                createMany: {
                    data: [
                        {
                            title: "مقدمه",
                            position: 0
                        },
                        {
                            title: "توصیه و نکات برای یادگیری بهتر",
                            position: 0
                        }
                    ]
                }
            }

        }, 
        include: {
            lessons: true
        }
    })
    console.log("Created chapter:", chapter);
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });