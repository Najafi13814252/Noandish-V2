'use server'

import { prisma } from "@/lib/prisma";
import { type ActionResult, SignupSchema } from "@/schemas/auth";
import z from "zod";
import bcrypt from "bcryptjs"
import { createSession } from "@/lib/session";
import { redirect } from "next/navigation";

export async function signupAction(_state: ActionResult, values: FormData): Promise<ActionResult> {
    const parsed = SignupSchema.safeParse({
        name: values.get('name'),
        email: values.get('email'),
        password: values.get('password'),
        confirmPassword: values.get('confirmPassword')
    })
    if (!parsed.success) {
        return {
            message: 'لطفاً خطاهای فرم را برطرف کنید.',
            errors: z.flattenError(parsed.error).fieldErrors,
            success: false,
            values: {
                name: String(values.get('name')),
                email: String(values.get('email'))
            }
        }
    }

    const { name, email, password } = parsed.data

    const existUser = await prisma.user.findUnique({
        where: {
            email
        }
    })
    if (existUser) {
        return {
            success: false,
            message: 'ثبت‌نام انجام نشد.',
            errors: {
                email: ['این ایمیل قبلاً ثبت شده است'],
            },
            values: {
                name: String(values.get('name')),
                email: String(values.get('email'))
            }
        }
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
            role: 'USER'
        }
    })

    await createSession(user.id)

    redirect('/')
}