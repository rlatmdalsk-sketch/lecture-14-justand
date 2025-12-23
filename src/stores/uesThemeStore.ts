import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ThemeStore {
  isDark: boolean;
  toggleTheme: VoidFunction;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    set => ({
      isDark: false,
      // 지금 현재 값을 받아서 그 중 isDark의 값을 현재값의 반대로 저장하라
      toggleTheme: () =>set(state => ({isDark: !state.isDark}))
    }),
    {name: "theme-storage"},
  )
)