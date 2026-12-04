
'use client'

import { useActionState, useState } from 'react'
import { Input } from '@/components/ui/input'
import { HugeiconsIcon } from '@hugeicons/react'
import { ViewIcon, ViewOffIcon } from '@hugeicons/core-free-icons'
import Register from './register'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { loginAction } from '@/app/actions/auth'


export default function LoginForm() {
  const [passType, setPassType] = useState<'password' | 'text'>('password')

  const [state, formAction, pending] = useActionState(
    loginAction,
    undefined
  )

  const handlePassType = () => {
    setPassType(prev => prev === 'password' ? 'text' : 'password')
  }

  return (
    <Card className='w-full max-w-sm p-4 border border-teal-200 dark:border-teal-800 shadow'>
      <Register
        footer='حساب کاربری ندارید؟ ثبت‌نام'
        title="ورود"
        description='به صفحه ورود نواندیش خوش‌ برگشتید'
        href='/signup'
      >
        <form
          action={formAction}
          className="flex flex-col items-center mx-auto gap-6"
        >
          {/* Email */}
          <div className='w-full flex flex-col items-start gap-1.5'>
            <Input
              id='email'
              name='email'
              type="email"
              placeholder="ایمیل"
              defaultValue={state?.values?.email}
              aria-invalid={!!state?.errors?.email}
              required
            />

            {state?.errors?.email && (
              <p className='text-red-500 text-xs'>
                {state.errors.email[0]}
              </p>
            )}
          </div>

          {/* Password */}
          <div className='w-full flex flex-col items-start gap-1.5 relative'>
            <Input
              id='password'
              name='password'
              type={passType}
              placeholder="رمز عبور را وارد کنید"
              aria-invalid={!!state?.errors?.password}
              required
            />

            <HugeiconsIcon
              icon={passType === 'password' ? ViewIcon : ViewOffIcon}
              className='text-gray-500 text-xl cursor-pointer absolute left-2 top-2'
              onClick={handlePassType}
            />

            {state?.errors?.password && (
              <p className='text-red-500 text-xs'>
                {state.errors.password[0]}
              </p>
            )}
          </div>

          {/* General Error */}
          {state?.message && (
            <p className='text-red-500 text-sm text-center'>
              {state.message}
            </p>
          )}

          <Button
            className="w-full"
            type="submit"
            disabled={pending}
          >
            {pending ? 'در حال ورود...' : 'ورود'}
          </Button>
        </form>
      </Register>
    </Card>
  )
}
