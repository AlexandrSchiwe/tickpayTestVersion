import { Text, View } from "react-native";
import ShiftTracker from "../components/ShiftTracker";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Tickpay €</Text>
      <ShiftTracker />
    </View>
  );
}
