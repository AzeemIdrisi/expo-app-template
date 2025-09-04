import { useColorScheme as useRNColorScheme } from "react-native";
import { useGlobalStore } from "@/store/globalStore";

export function useColorScheme() {
  const { settings } = useGlobalStore();
  const systemColorScheme = useRNColorScheme();

  // If theme is set to 'system', use the device's color scheme
  // Otherwise use the manually selected theme
  if (settings.theme === "system") {
    return systemColorScheme;
  }

  return settings.theme;
}
