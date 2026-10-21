'use client';

import { signupAction } from '@/app/actions/auth';
import { Input } from '@/components/ui/input';
import { LoaderIcon, ViewIcon, ViewOffIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useActionState, useState } from 'react';
import Register from './register';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function SignupForm() {
    const [passType, setPassType] = useState<'password' | 'text'>('password')
    const [state, action, pending] = useActionState(signupAction, undefined)

    const handlePassType = () => {
        if (passType === 'password') {
            setPassType('text')
        } else {
            setPassType('password')
        }
    }

    return (
        <Card className='w-full max-w-sm p-4 border border-teal-200 dark:border-teal-800 shadow'>
            <Register footer='حساب کاربری دارید؟ ورود' title='ثبت‌نام' description='به صفحه ثبت‌نام نواندیش خوش‌آمدید' href='login'>
                <form action={action} className="flex flex-col items-center mx-auto gap-6">

                    {/* نام و نام‌خانوادگی */}
                    <div className='w-full flex flex-col items-start gap-1.5'>
                        <Input
                            id='name'
                            name='name'
                            defaultValue={state?.values?.name ?? ''}
                            type="text"
                            placeholder="نام و نام خانوادگی"
                        />
                        {state?.errors?.name && <p className='text-red-500 text-xs'>{state.errors.name}</p>}
                    </div>


                    {/* ایمیل */}
                    <div className='w-full flex flex-col items-start gap-1.5'>
                        <Input
                            id='email'
                            name='email'
                            defaultValue={state?.values?.email ?? ''}
                            type="text"
                            placeholder="ایمیل"
                        />
                        {state?.errors?.email && <p className='text-red-500 text-xs'>{state.errors.email}</p>}
                    </div>

                    {/* رمز عبور */}
                    <div className='w-full flex flex-col items-start gap-1.5 relative'>
                        <div className="flex items-center justify-between w-full">
                            <Input
                                id='password'
                                name='password'
                                type={passType}
                                placeholder="رمز عبور"
                            />
                            <HugeiconsIcon icon={passType === 'password' ? ViewIcon : ViewOffIcon} className='text-gray-500 text-xl cursor-pointer absolute left-2' onClick={handlePassType} />
                        </div>
                        {state?.errors?.password && <p className='text-red-500 text-xs'>{state.errors?.password}</p>}
                    </div>

                    {/* تکرار رمز عبور*/}
                    <div className='w-full flex flex-col items-start gap-1.5 relative'>
                        <div className="flex items-center justify-between w-full">
                            <Input
                                id='confirmPassword '
                                name='confirmPassword '
                                type={passType}
                                placeholder="تکرار رمز عبور"
                            />
                            <HugeiconsIcon icon={passType === 'password' ? ViewIcon : ViewOffIcon} className='text-gray-500 text-xl cursor-pointer absolute left-2' onClick={handlePassType} />
                        </div>
                        {state?.errors?.confirmPassword && <p className='text-red-500 text-xs'>{state.errors?.confirmPassword}</p>}
                    </div>

                    <Button className="w-full" type="submit">
                        {pending ? <HugeiconsIcon icon={LoaderIcon} className='mx-auto text-3xl animate-spin' /> : 'ثبت‌نام'}
                    </Button>
                </form>
            </Register>
        </Card>
    );
}