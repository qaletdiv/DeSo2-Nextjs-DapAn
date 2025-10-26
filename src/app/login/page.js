"use client"

import { useActionState } from "react"
import styles from "./login.module.css"
import { loginUserAction } from "../auth/action"

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginUserAction, null)

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>Đăng Nhập</h1>
        <form action={formAction} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" name="email" required defaultValue="user@letdiv.com" />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="password">Mật khẩu:</label>
            <input type="password" id="password" name="password" required defaultValue="123456" />
          </div>
          {state?.error && <p className={styles.error}>{state.error}</p>}
          <button type="submit" disabled={isPending} className={styles.button}>
            {isPending ? "Đang đăng nhập..." : "Đăng Nhập"}
          </button>
        </form>
      </div>
    </div>
  )
}
