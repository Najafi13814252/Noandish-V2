'use server'

import { prisma } from "@/lib/prisma";
import { type ActionResult, LoginSchema, SignupSchema } from "@/schemas/auth";
import z from "zod";
import bcrypt from "bcryptjs"
import { createSession } from "@/lib/auth/session";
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


export async function loginAction(_state: ActionResult, values: FormData): Promise<ActionResult> {

    const email = String(values.get('email') ?? '')

    // Validation
    const parsed = LoginSchema.safeParse({
        email,
        password: values.get('password'),
    })

    if (!parsed.success) {
        return {
            success: false,
            message: 'لطفاً اطلاعات ورود را بررسی کنید.',
            errors: z.flattenError(parsed.error).fieldErrors,
            values: { email },
        }
    }

    const { email: normalizedEmail, password } = parsed.data

    // Find User
    const user = await prisma.user.findUnique({
        where: { email: normalizedEmail },
    })

    if (!user) {
        return {
            success: false,
            message: 'ایمیل یا رمز عبور اشتباه است.',
        }
    }

    // Compare Password
    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    )

    if (!isPasswordValid) {
        return {
            success: false,
            message: 'ایمیل یا رمز عبور اشتباه است.',
        }
    }

    // Create Session
    await createSession(user.id)

    redirect('/')
}
