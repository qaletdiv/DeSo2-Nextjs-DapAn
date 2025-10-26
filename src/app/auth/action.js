"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export async function loginUserAction(prevState, formData) {
  const email = formData.get("email")
  const password = formData.get("password")

  const response = await fetch("http://localhost:8080/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })

  if (!response.ok) {
    return { error: "Tên đăng nhập hoặc mật khẩu không đúng." }
  }

  const data = await response.json()

  const cookieStore = await cookies()
  cookieStore.set("accessToken", data.accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 5 * 60 * 60,
  })

  return redirect("/library")  
}
