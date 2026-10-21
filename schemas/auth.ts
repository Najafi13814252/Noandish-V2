import * as z from 'zod'

export const SignupSchema = z.object({
    name: z
        .string('نام و نام‌خانوادگی نباید خالی باشد')
        .min(3, { error: 'نام حداقل باید شامل 3 حرف باشد' })
        .trim(),
    email: z.email({ error: 'لطفا یک ایمیل معتبر وارد کنید' }).trim(),
    password: z
        .string('رمز عبور نباید خالی باشد')
        .min(8, { error: 'رمز عبور حداقل باید شامل 8 کاراکتر باشد' })
        .regex(/[a-zA-Z0-9]/, { error: 'رمز عبور فقط میتواند شامل حروف و اعداد باشد' })
        .trim(),
    confirmPassword: z.string("تکرار رمز عبور را وارد کنید")
}).refine(data => data.password === data.confirmPassword, {
    error: 'تکرار رمز عبور با رمز عبور یکسان نیست',
    path: ['confirmPassword']
})

export const LoginSchema = z.object({
    email: z.email({ error: 'لطفا یک ایمیل معتبر وارد کنید' }).trim(),
    password: z
        .string('رمز عبور نباید خالی باشد')
        .min(8, { error: 'رمز عبور حداقل باید شامل 8 کاراکتر باشد' })
        .regex(/[a-zA-Z0-9]/, { error: 'رمز عبور فقط میتواند شامل حروف و اعداد باشد' })
        .trim()
})

export type SignupValues = z.infer<typeof SignupSchema>
export type LoginValues = z.infer<typeof LoginSchema>

export type ActionResult = {
    success: boolean
    message?: string
    errors?: Partial<Record<keyof SignupValues, string[]>>
    values?: {
        name?: string
        email?: string
    }
} | undefined