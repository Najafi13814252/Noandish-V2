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


    const course = await prisma.course.create({
        data: {
            title: 'آموزش HTML',
            teacherId: 'ae4acef1-ac57-4576-9b07-b9338dad2f5c',
        },
        include: {
            teacher: {
                select: {
                    user: {
                        select: {
                            name: true
                        }
                    }
                }
            }
        }
    })
    console.log("Created Course:", course);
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