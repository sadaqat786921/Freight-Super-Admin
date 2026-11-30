import { LoginData1 } from "@/mock/Login"
import cn from "@/utils/cn"
import Button from "@/components/ui/Button"
import Text from "@/components/ui/Text"
import useLoginForm from "@/hooks/useLoginForm"

import Logo from "@/components/common/Logo"
import Field from "@/components/ui/Field"
import DesignInput from "@/components/ui/Input"

import type { Page } from "@/types/navigation"
import EyeIcon from "@/components/common/Login/EyeIcon"
import EyeOffIcon from "@/components/common/Login/EyeOffIcon"
export default function LoginView({
  onNavigate,
}: {
  onNavigate: (page: Page) => void
}) {
  const {
    showPass,
    setShowPass,
    email,
    setEmail,
    password,
    setPassword,
    submit,
    error,
    isLoading,
  } = useLoginForm()

  return (
    <div className="flex h-full">
      {/* Left panel */}
      <div
        className={cn(
          "hidden lg:flex flex-col justify-between shrink-0 p-10",
          "bg-sidebar!",
          "preserve-25",
        )}
      >
        <Logo />
        <div>
          <Text className={cn("text-white!", "preserve-39")}>
            AI-powered freight leads, delivered.
          </Text>
          <Text className={cn("preserve-27")}>
            Extria finds, qualifies, and enriches freight leads automatically —
            so your team can focus on closing.
          </Text>
        </div>
        <div className="flex gap-8">
          {LoginData1.map(([num, label]) => (
            <div key={label}>
              <Text className={cn("text-brand!", "preserve-40")}>{num}</Text>
              <Text className={cn("preserve-41")}>{label}</Text>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div
        className={cn(
          "flex-1 flex items-center justify-center p-8",
          "bg-white!",
        )}
      >
        <div className={cn("preserve-29")}>
          <div className="lg:hidden mb-8">
            <Logo dark />
          </div>

          <Text className={cn("text-heading!", "preserve-30")}>
            Welcome back
          </Text>
          <Text className={cn("text-muted!", "preserve-31")}>
            Sign in to your Extria admin account.
          </Text>

          <form onSubmit={submit} className="flex flex-col gap-4">
            <Field label="EMAIL ADDRESS">
              <DesignInput
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="albert@extria.com"
              />
            </Field>

            <div className="flex flex-col gap-[6px]">
              <div className="flex justify-between items-center">
                <Text className={cn("text-body!", "preserve-42")}>
                  PASSWORD
                </Text>
                <Button
                  type="button"
                  onClick={() => onNavigate("forgot-password")}
                  className={cn("text-brand!", "preserve-43")}
                >
                  Forgot password?
                </Button>
              </div>
              <DesignInput
                type={showPass ? "text" : "password"}
                value={password}
                onChange={setPassword}
                placeholder="••••••••"
                suffix={
                  <Button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className={cn("text-shade-9ca3af!", "preserve-44")}
                  >
                    {showPass ? <EyeOffIcon /> : <EyeIcon />}
                  </Button>
                }
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "var(--color-brand-hover)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "var(--color-brand)")
              }
              className={cn("bg-brand", "text-white!", "preserve-45")}
            >
              Log in
            </Button>
            {error && (
              <Text role="alert" className="text-danger text-sm">
                {error}
              </Text>
            )}
          </form>

          <Text className={cn("text-shade-9ca3af!", "preserve-46")}>
            Accounts are created by your administrator.
          </Text>
        </div>
      </div>
    </div>
  )
}
