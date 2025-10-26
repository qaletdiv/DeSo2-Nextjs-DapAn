"use server"

import { cookies } from "next/headers"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function addReadingLogAction(formData) {
  const publicationId = formData.get("publicationId")
  const rating = Number.parseInt(formData.get("rating"))
  const status = formData.get("status")
  const notes = formData.get("notes")

  const cookieStore = await cookies()
  const token = cookieStore.get("accessToken")?.value

  if (!token) {
    redirect("/login")
  }

  try {
    const response = await fetch("http://localhost:8080/api/reading-logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        publicationId: Number.parseInt(publicationId),
        rating,
        status,
        notes,
      }),
    })

    if (!response.ok) {
      throw new Error("Failed to add reading log")
    }

    revalidatePath(`/library/${publicationId}`)
    redirect(`/library/${publicationId}`)
  } catch (error) {
    console.error("Error adding reading log:", error)
    throw error
  }
}
