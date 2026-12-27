import { useMemo } from "react";
import {
  ForbiddenError,
  navigate,
  NotFoundError,
  RedirectError,
  refresh,
  useAddress,
} from "../router";

export function redirect(path: string): never {
  throw new RedirectError(path);
}
export function notFound(): never {
  throw new NotFoundError();
}
export function forbidden(): never {
  throw new ForbiddenError();
}

const router = {
  push: (path: string) => void navigate(path),
  replace: (path: string) => void navigate(path, { replace: true }),
  refresh: () => void refresh(),
};
export const useRouter = () => router;
export const usePathname = () => useAddress().split("?")[0];
export function useSearchParams() {
  const query = useAddress().split("?")[1] ?? "";
  return useMemo(() => new URLSearchParams(query), [query]);
}
