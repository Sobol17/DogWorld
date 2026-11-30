import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import { AppText } from "@/shared/ui/app-text";

export default function BootstrapRoute() {
  return (
    <View style={styles.container}>
      <AppText>DogWorld · Bootstrap</AppText>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.background,
  },
}));
