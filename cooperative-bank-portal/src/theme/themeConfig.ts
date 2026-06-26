import { theme } from "antd";
import type { ThemeConfig } from "antd";

export const getThemeConfig = (isDark: boolean): ThemeConfig => ({
  algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
  token: {
    colorPrimary: "#185FA5",
    fontFamily: "'Inter', sans-serif",
  },

  components: {
    Card: {
      colorBgContainer: isDark ? "#1e1e1e" : "#ffffff",
      colorBorderSecondary: isDark ? '#303030' : "#f0f0f0",
      borderRadius: 12,
    },
    Button: {
      borderRadius: 8,
      fontWeight: 500,
    },
    Table: {
      colorBgContainer: isDark ? "#1e1e1e" : "#ffffff",
      headerBg: isDark ? "#252525" : "#fafafa",
    },
    Input: {
      colorBgContainer: isDark ? "#1e1e1e" : "#ffffff",
      borderRadius: 8,
    },
    Select: {
      colorBgContainer: isDark ? "#1e1e1e" : "#ffffff",
    },
    Menu: {
      colorItemBg: isDark ? "#141414" : "#ffffff",
      colorItemText: isDark ? "#e0e0e0" : "#000000",
      colorItemTextSelected: "#185FA5",
      colorItemBgSelected: isDark ? "#1a2f45" : "#e6f4ff",
    },
  },
});
