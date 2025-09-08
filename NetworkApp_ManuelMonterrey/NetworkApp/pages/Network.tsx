import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import * as Network from "expo-network";

export default function NetworkScreen() {
  const [isConnected, setIsConnected] = useState<string>("Cargando...");
  const [type, setType] = useState<string>("Desconocido");
  const [ip, setIp] = useState<string>("");

  useEffect(() => {
    const fetchNetwork = async () => {
      const status = await Network.getNetworkStateAsync();
      setIsConnected(status.isConnected ? "Conectado ✅" : "Desconectado ❌");
      setType(status.type ?? "Desconocido");
      const ipAddress = await Network.getIpAddressAsync();
      setIp(ipAddress);
    };
    fetchNetwork();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Estado de la Red</Text>
      <Text style={styles.info}>Conexión: {isConnected}</Text>
      <Text style={styles.info}>Tipo: {type}</Text>
      <Text style={styles.info}>IP: {ip}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 15 },
  info: { fontSize: 16, marginBottom: 10 }
});
