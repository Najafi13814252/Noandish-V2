"use server"


import { getUser } from "@/lib/auth/dal"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

async function getOrCreateCart(userId: string) {
    const cart = await prisma.cart.findUnique({
        where: { userId },
        select: { id: true },
    })

    if (cart) {
        return cart
    }

    return prisma.cart.create({
        data: { userId },
        select: { id: true },
    })
}

export async function addCourseToCart(courseId: string) {
    const user = await getUser()

    if (!user) {
        throw new Error("برای افزودن به سبد خرید ابتدا وارد حساب خود شوید.")
    }

    const cart = await getOrCreateCart(user.id)

    const existing = await prisma.cartItem.findUnique({
        where: {
            cartId_courseId: { cartId: cart.id, courseId },
        },
    })

    if (existing) {
        return false
    }

    await prisma.cartItem.create({
        data: {
            cartId: cart.id,
            courseId,
        },
    })

    revalidatePath("/cart")

    return true
}

export async function removeCourseFromCart(courseId: string) {
    const user = await getUser()

    if (!user) {
        throw new Error("برای حذف از سبد خرید ابتدا وارد حساب خود شوید.")
    }

    const cart = await prisma.cart.findUnique({
        where: { userId: user.id },
        select: { id: true },
    })

    if (!cart) {
        return false
    }

    const item = await prisma.cartItem.findUnique({
        where: {
            cartId_courseId: { cartId: cart.id, courseId },
        },
    })

    if (!item) {
        return false
    }

    await prisma.cartItem.delete({ where: { id: item.id } })

    revalidatePath("/cart")

    return true
}

export async function isCourseInCart(courseId: string) {
    const user = await getUser()

    if (!user) {
        return false
    }

    const item = await prisma.cartItem.findFirst({
        where: {
            courseId,
            cart: { userId: user.id },
        },
    })

    return item !== null
}

export async function getCartCount() {
    const user = await getUser()

    if (!user) {
        return 0
    }

    return prisma.cartItem.count({
        where: {
            cart: { userId: user.id },
        },
    })
}

export async function getCartCourses() {
    const user = await getUser()

    if (!user) {
        return []
    }

    const cart = await prisma.cart.findUnique({
        where: { userId: user.id },
        include: {
            items: {
                orderBy: { createdAt: "desc" },
                include: {
                    course: {
                        include: { teacher: true },
                    },
                },
            },
        },
    })

    return cart?.items.map((item) => item.course) ?? []
}
