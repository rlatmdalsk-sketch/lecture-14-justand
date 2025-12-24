import { twMerge } from "tailwind-merge";
import { Link } from "react-router";
import { useThemeStore } from "../../stores/uesThemeStore.ts";
import { FiLogOut, FiMoon, FiSun } from "react-icons/fi";
import { useEffect } from "react";
import { useAuthStore } from "../../stores/useAuthStore.ts";
import Button from "./Button.tsx";

function NavBar() {
  const { isDark, toggleTheme } = useThemeStore();
  const { isAuthenticated, user, logout } = useAuthStore();

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) html.classList.add("dark");
    else html.classList.remove("dark");
  }, [isDark]);


  return (
    <header
      className={twMerge(
        ["sticky", "top-0", "z-10"],
        ["w-full", "h-16", "px-6"],
        ["flex", "justify-between", "items-center"],
        ["bg-background-paper", "border-b", "border-divider"],
      )}
    >
      <Link
        to={"/"}
        className={twMerge(
          ["text-xl", "font-bold", "text-primary-main"],
          "hover:text-primary-dark",
          "transition-colors",
        )}
      >
        MyTodo
      </Link>
      <div className={twMerge("flex", "items-center", "gap-2")}>
        <button
          onClick={toggleTheme}
          className={twMerge(
            ["p-2"],
            ["rounded-full", "transition"],
            ["hover:bg-divider"],
          )}
        >
          {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
        </button>
        {isAuthenticated ? (
          <>
            <span className={twMerge("text-sm", "font-medium", "hidden", "sm:block")}>
              {user?.name}
            </span>
              <Button variant="error" onClick={() => logout()}>
                  <FiLogOut />Logout
              </Button>
          </>
        ) : (
          <>
            <Link
              to={"/sign-in"}
              className={twMerge(
                ["text-sm", "font-medium"],
                ["px-3", "py-2"],
                "hover:text-primary-main",
              )}
            >
              Sign In
            </Link>
            <Link
              to={"/sign-up"}
              className={twMerge(
                ["px-3", "py-2"],
                ["text-sm","sm:text-lg", "font-medium", "text-primary-contrastText"],
                ["bg-primary-main", "rounded-md"],
                ["hover:bg-primary-dark"],
                "transition-colors",
              )}
            >
              Sing Up
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

export default NavBar;
