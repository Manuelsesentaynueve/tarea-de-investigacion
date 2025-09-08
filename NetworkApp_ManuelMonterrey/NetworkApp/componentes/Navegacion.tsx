import React from "react";
import { View, Button } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function Navegacion() {
  const navigation = useNavigation<any>();

  return (
    <View style={{ flexDirection: "row", justifyContent: "space-around", padding: 10 }}>
      <Button title="Inicio" onPress={() => navigation.navigate("Home")} />
      <Button title="Red" onPress={() => navigation.navigate("Network")} />
    </View>
  );
}