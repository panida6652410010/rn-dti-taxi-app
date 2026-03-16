import { useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const car = require("@/assets/images/taxi.png");

function calculateDistanceFare(distanceKm: number): number {
  if (distanceKm <= 0) return 0;

  // ค่าโดยสารเริ่มต้นระยะแรกไม่เกิน 1 กม.
  let fare = 35;

  const chargeForRange = (start: number, end: number, rate: number) => {
    if (distanceKm > start) {
      const upper = Math.min(distanceKm, end);
      const kmInRange = upper - start;
      fare += kmInRange * rate;
    }
  };

  // 2 - 10 กม. (มากกว่า 1 ถึง 10)
  chargeForRange(1, 10, 6.5);
  // 10 - 20 กม.
  chargeForRange(10, 20, 7);
  // 20 - 40 กม.
  chargeForRange(20, 40, 8);
  // 40 - 60 กม.
  chargeForRange(40, 60, 8.5);
  // 60 - 80 กม.
  chargeForRange(60, 80, 9);

  // มากกว่า 80 กม.
  if (distanceKm > 80) {
    fare += (distanceKm - 80) * 10.5;
  }

  return fare;
}

export default function Input() {
  const [distanceKm, setDistanceKm] = useState("");
  const [trafficMinutes, setTrafficMinutes] = useState("");
  const [distanceFare, setDistanceFare] = useState(0);
  const [timeFare, setTimeFare] = useState(0);
  const totalFare = distanceFare + timeFare;

  const handleCalClick = () => {
    if (distanceKm === "" || trafficMinutes === "") {
      Alert.alert("คำเตือน", "กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    const distance = Number(distanceKm);
    const minutes = Number(trafficMinutes);

    if (Number.isNaN(distance) || Number.isNaN(minutes) || distance < 0 || minutes < 0) {
      Alert.alert("คำเตือน", "กรุณากรอกตัวเลขที่ถูกต้อง");
      return;
    }

    const newDistanceFare = distance === 0 ? 0 : calculateDistanceFare(distance);
    const newTimeFare = minutes * 3;

    setDistanceFare(newDistanceFare);
    setTimeFare(newTimeFare);
  };

  const handleReset = () => {
    setDistanceKm("");
    setTrafficMinutes("");
    setDistanceFare(0);
    setTimeFare(0);
  };
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1, backgroundColor: "#E5E7EB" }}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <View style={styles.headerContainer}>
          <Image source={car} style={styles.car} />
        </View>

        <Text style={styles.screenTitle}>คำนวณค่าแท็กซี่</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.inputTitle}>ระยะทาง (กิโลเมตร)</Text>
          <TextInput
            placeholder="0.0"
            keyboardType="numeric"
            style={styles.inputValue}
            value={distanceKm}
            onChangeText={setDistanceKm}
          />

          <Text style={styles.inputTitle}>เวลารถติด (นาที)</Text>
          <TextInput
            placeholder="0"
            keyboardType="numeric"
            style={styles.inputValue}
            value={trafficMinutes}
            onChangeText={setTrafficMinutes}
          />

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.btnCal} onPress={handleCalClick}>
              <Text style={styles.labelCal}>คำนวณราคา</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.btnReset} onPress={handleReset}>
              <Text style={styles.labelReset}>ล้างค่า</Text>
            </TouchableOpacity>
          </View>

          {/* Card แสดงค่าโดยสารโดยประมาณ */}
          <View style={styles.highlightCard}>
            <Text style={styles.highlightLabel}>ค่าโดยสารโดยประมาณ</Text>
            <Text style={styles.highlightValue}>{totalFare.toFixed(2)}</Text>
            <Text style={styles.highlightUnit}>บาท</Text>
          </View>

          <View style={styles.detailContainer}>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>ค่าโดยสารจากระยะทาง</Text>
              <Text style={styles.rowValue}>
                {distanceFare.toFixed(2)} บาท
              </Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.rowLabel}>ค่ารถติด (นาที)</Text>
              <Text style={styles.rowValue}>{timeFare.toFixed(2)} บาท</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  screenTitle: {
    fontFamily: "Kanit_700Bold",
    fontSize: 28,
    textAlign: "center",
    marginTop: 16,
    marginBottom: 8,
    color: "#EAB308",
  },
  headerContainer: {
    alignItems: "center",
    marginTop: 24,
  },
  highlightUnit: {
    fontFamily: "Kanit_400Regular",
    color: "#F9FAFB",
    fontSize: 16,
  },
  rowLabel: {
    fontFamily: "Kanit_400Regular",
    color: "#6B7280",
    fontSize: 16,
  },
  rowValue: { fontFamily: "Kanit_600SemiBold", fontSize: 18 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  detailContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    marginBottom: 30,
  },
  highlightCard: {
    backgroundColor: "#111827",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    elevation: 5,
  },
  highlightLabel: {
    fontFamily: "Kanit_400Regular",
    color: "#E5E7EB",
    fontSize: 18,
  },
  highlightValue: {
    fontFamily: "Kanit_700Bold",
    color: "#FACC15",
    fontSize: 40,
    marginVertical: 8,
  },
  btnCal: {
    backgroundColor: "#16A34A",
    padding: 15,
    marginTop: 25,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    flex: 1,
    marginRight: 8,
  },
  labelCal: {
    fontFamily: "Kanit_600SemiBold",
    fontSize: 20,
    color: "white",
  },
  btnReset: {
    padding: 15,
    marginTop: 25,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#DC2626",
    flexBasis: 110,
    paddingHorizontal: 18,
  },
  labelReset: {
    fontFamily: "Kanit_600SemiBold",
    fontSize: 20,
    color: "#DC2626",
  },
  buttonRow: {
    flexDirection: "row",
    marginTop: 4,
  },
  downPaymentSelect: {
    backgroundColor: "black",
  },
  downLabelSelect: {
    fontFamily: "Kanit_600SemiBold",
    fontSize: 16,
    color: "white",
  },
  monthPaymentSelect: {
    backgroundColor: "black",
  },
  monthLabelSelect: {
    fontFamily: "Kanit_600SemiBold",
    fontSize: 16,
    color: "white",
  },
  downLabel: {
    fontFamily: "Kanit_600SemiBold",
    fontSize: 16,
  },
  downPayment: {
    backgroundColor: "white",
    padding: 15,
    margin: 5,
    paddingVertical: 20,
    paddingHorizontal: 30,
    // width: 70,
    // height: 50,
    // alignItems: "center",
    // justifyContent: "center",
    borderRadius: 8,
  },
  moneyLabel: {
    fontFamily: "Kanit_600SemiBold",
    fontSize: 16,
  },
  moneyPayment: {
    backgroundColor: "white",
    padding: 15,
    margin: 5,
    paddingVertical: 20,
    paddingHorizontal: 30,
    // width: 70,
    // height: 50,
    // alignItems: "center",
    // justifyContent: "center",
    borderRadius: 8,
  },
  inputValue: {
    fontFamily: "Kanit_600SemiBold",
    padding: 15,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
    marginTop: 8,
  },
  car: {
    width: 120,
    height: 120,
    resizeMode: "contain",
  },
  inputContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    margin: 20,
    padding: 20,
  },
  inputTitle: {
    fontFamily: "Kanit_600SemiBold",
    fontSize: 18,
    marginTop: 10,
  },
});
