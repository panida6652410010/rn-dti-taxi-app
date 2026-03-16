import { router } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";
const taxilogo = require("@/assets/images/taxi.png");
export default function Index() {
  useEffect(() => {
    setTimeout(() => {
      router.replace("/input");
    }, 3000);
  }, []);
  return (
    <View style={styles.container}>
      <Image source={taxilogo} style={styles.taxilogo} />
      <Text style={styles.appnameth}>TAXI METER</Text>
      <Text style={styles.appnameth}>THAI FARE CALCULATOR</Text>
      <ActivityIndicator
        size={"large"}
        color={"black"}
        style={{ marginTop: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  appnameen: {
    fontFamily: "Kanit_700Bold",
    fontSize: 20,
  },
  appnameth: {
    fontFamily: "Kanit_700Bold",
    fontSize: 20,
  },
  taxilogo: {
    width: 200,
    height: 200,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#D5B60A",
  },
});
