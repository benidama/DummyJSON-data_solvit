import { useNavigate as useRouterNavigate } from "react-router-dom"

interface NavigateHook {
  push: (path: string) => void
  back: () => void
  replace: (path: string) => void
}

export const useNavigate = (): NavigateHook => {
  const navigate = useRouterNavigate()

  return {
    push: (path: string) => navigate(path),
    back: () => navigate(-1),
    replace: (path: string) => navigate(path, { replace: true }),
  }
}
