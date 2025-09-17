import { Stack } from "expo-router";
import { View, Text, Image } from "react-native";
import "../assets/images/react-logo.png";
import "../assets/images/tickpay_logo.png";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerTitle: () => (
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Image
                source={require("../assets/images/tickpay_logo.png")}
                style={{ width: 32, height: 32, marginRight: 8 }}
                resizeMode="contain"
              />
              <Text style={{ fontSize: 22, fontWeight: "700" }}>Tickpay €</Text>
            </View>
          ),
          headerTitleAlign: "center",
        }}
      />
    </Stack>
  );
}
