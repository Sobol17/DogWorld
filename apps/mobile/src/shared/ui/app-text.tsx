import { Text, type TextProps } from "react-native";
import { StyleSheet } from "react-native-unistyles";

export function AppText({ style, ...props }: TextProps) {
  return <Text {...props} style={[styles.text, style]} />;
}

const styles = StyleSheet.create((theme) => ({
  text: {
    color: theme.colors.text,
    fontFamily: theme.fontFamily,
  },
}));
