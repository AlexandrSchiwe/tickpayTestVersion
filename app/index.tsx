import { Text, View } from "react-native";
import ShiftTracker from "../components/ShiftTracker";
import { Stack } from "expo-router";

export default function Index() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <ShiftTracker />
    </View>
  );
}
