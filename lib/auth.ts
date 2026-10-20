import jwt from "jsonwebtoken"
import { cookies } from "next/headers"

const secretKey = process.env.JWT_SECRET

export const createToken = (userId: string) => {
    return jwt.sign({ userId }, secretKey!, {
        expiresIn: '7d'
    })
}

export const getUser = async () => {
    const cookiesStore = await cookies()

    const token = cookiesStore.get('token')?.value

    if (!token) {
        return null
    }

    try {
        const payload = jwt.verify(token, )
    } catch (error) {
        
    }
}