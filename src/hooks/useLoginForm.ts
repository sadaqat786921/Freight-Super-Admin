import { useState } from "react"
import { useForm } from "react-hook-form"
import { useLocation, useNavigate } from "react-router"
import { useLoginMutation } from "@/services/authApi"
import { useAppDispatch } from "@/hooks/store"
import { signedIn } from "@/store/authSlice"
import { loginSchema, type LoginValues } from "@/validations/login"
import { routes } from "@/router/routes"

export default function useLoginForm() {
  const form = useForm<LoginValues>({
    defaultValues: { email: "", password: "" },
  })
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState("")
  const [login, { isLoading }] = useLoginMutation()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const submit = form.handleSubmit(async (values) => {
    const parsed = loginSchema.safeParse(values)
    if (!parsed.success) {
      setError(parsed.error.issues[0].message)
      return
    }
    setError("")
    try {
      const result = await login(parsed.data).unwrap()
      dispatch(signedIn(result))
      const from = (location.state as { from?: string } | null)?.from
      navigate(
        from?.startsWith("/") && !from.startsWith("//")
          ? from
          : routes.dashboard,
        { replace: true },
      )
    } catch {
      setError("Unable to sign in. Please try again.")
    }
  })
  return {
    email: form.watch("email"),
    password: form.watch("password"),
    setEmail: (value: string) => form.setValue("email", value),
    setPassword: (value: string) => form.setValue("password", value),
    showPass,
    setShowPass,
    submit,
    error,
    isLoading,
  }
}
