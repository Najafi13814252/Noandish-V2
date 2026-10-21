import 'server-only'
import { jwtVerify, SignJWT } from "jose"
import { cookies } from 'next/headers';

const encodedKey = new TextEncoder().encode(process.env.AUTH_SECRET)

type SessionPayloadType = { userId: string; role?: string; expiresAt: Date }

export async function encrypt(payload: SessionPayloadType) {
    return new SignJWT(payload)
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('7d')
        .sign(encodedKey)
}

export async function decrypt(session: string | undefined = '') {
    try {
        const { payload } = await jwtVerify(session, encodedKey, {
            algorithms: ['HS256'],
        })
        return payload
    } catch {
        return null
    }
}

export async function createSession(userId: string, role = 'user') {
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    const session = await encrypt({ userId, role, expiresAt });

    (await cookies()).set('token', session, {
        httpOnly: true,
        secure: true,
        sameSite: 'lax',
        expires: expiresAt,
        path: '/',
    })
}

export async function deleteSession() {
    ; (await cookies()).delete('token')
}