import { useFonts } from "expo-font";
import { Slot } from "expo-router";

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Geologica: require("../../assets/Geologica.ttf"),
  });

  if (error) throw error;
  return loaded ? <Slot /> : null;
}
