import { cookies } from 'next/headers'
import 'server-only'
import { decrypt } from './session'
import { redirect } from 'next/navigation'
import { prisma } from './prisma'

export const verifySession = async () => {
    "use cache: private"

    const cookie = (await cookies()).get('session')?.value
    const session = await decrypt(cookie)

    if (!session?.userId) redirect('/login')

    return { isAuth: true, userId: session.userId as string, role: session.role as string }
}

export const getUser = async () => {
    "use cache: private"

    const { userId } = await verifySession()

    return prisma.user.findUnique({
        where: {
            id: userId
        },
        select: {
            name: true,
            email: true,
            role: true
        }
    })
}