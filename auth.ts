import { prisma } from "@/lib/prisma";
import { LoginFormSchema } from "./schemas/auth";
import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import bcrypt, { compare } from "bcryptjs";


export const { handlers, auth, signIn, signOut } = NextAuth({
    session: {
        strategy: "jwt",
    },

    providers: [
        Credentials({
            credentials: {
                email: {
                    label: "Email",
                    type: "email",
                },
                password: {
                    label: "Password",
                    type: "password",
                },
            },

            async authorize(credentials) {
                const parsed = LoginFormSchema.safeParse(credentials);

                if (!parsed.success) return null;

                const { email, password } = parsed.data;

                const user = await prisma.user.findUnique({
                    where: { email },
                });

                if (!user) return null;

                const isValidPassword = bcrypt.compare(password, user.password)


                if (!isValidPassword) return null;

                return {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                };
            },
        }),
    ],
})