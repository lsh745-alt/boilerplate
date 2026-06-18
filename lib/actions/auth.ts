"use server"

import { AuthError } from "next-auth"

import { signIn } from "@/lib/auth"

export type LoginState = { error: string } | undefined

export async function loginAction(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  try {
    await signIn("credentials", {
      email: formData.get("email") as string,
      password: formData.get("password") as string,
      redirectTo: "/issues",
    })
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Email or password is incorrect." }
    }
    throw error
  }
}
