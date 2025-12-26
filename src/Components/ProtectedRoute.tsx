import type { ReactNode } from "react";
import { Navigate } from "react-router";
import { useAuthStore } from "../stores/useAuthStore.ts";

type Props = {
  children: ReactNode;
}

function ProtectedRoute({children}: Props) {
  const {isAuthenticated} = useAuthStore();
  if( !isAuthenticated ) return <Navigate to={"/sign-in"} />
  return <>{children}</>;
}

export default ProtectedRoute;