import { StyleSheet } from "react-native-unistyles";

const themes = {
  light: {
    colors: { background: "#FFFBF5", text: "#2B1B16" },
    fontFamily: "Geologica",
  },
};

type AppThemes = typeof themes;

declare module "react-native-unistyles" {
  export interface UnistylesThemes extends AppThemes {}
}

StyleSheet.configure({ themes, settings: { initialTheme: "light" } });
