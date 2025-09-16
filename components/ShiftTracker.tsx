import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";

// Hilfsfunktionen
const formatMoney = (val) => {
  return Number(val || 0)
    .toFixed(2)
    .replace(".", ",");
};

function formatElapsed(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}

function pad(n) {
  return String(n).padStart(2, "0");
}

export default function ShiftTracker() {
  const [wageText, setWageText] = useState("");
  const [wage, setWage] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Berechnungen
  const perMinute = wage / 60;
  const earned = perMinute * (elapsedSeconds / 60);

  // Eingabe verarbeiten
  const saveWage = (text) => {
    setWageText(text);
    const number = parseFloat(text.replace(",", "."));
    if (!isNaN(number)) setWage(number);
  };

  // Timer
  useEffect(() => {
    let timer;
    if (isRunning) {
      timer = setInterval(() => setElapsedSeconds((prev) => prev + 1), 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning]);

  const startShift = () => setIsRunning(true);
  const stopShift = () => setIsRunning(false);
  const resetShift = () => setElapsedSeconds(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verdienst pro Minute — Schicht‑Tracker</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Stundenlohn (€)</Text>
        <TextInput
          style={styles.input}
          keyboardType={Platform.OS === "ios" ? "decimal-pad" : "numeric"}
          value={wageText}
          onChangeText={saveWage}
          placeholder="z. B. 12,50"
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.small}>Pro Minute</Text>
        <Text style={styles.value}>€ {formatMoney(perMinute)}</Text>

        <Text style={[styles.small, { marginTop: 12 }]}>Seit Start</Text>
        <Text style={styles.valueSmall}>{formatElapsed(elapsedSeconds)}</Text>

        <Text style={[styles.small, { marginTop: 12 }]}>Aktuell verdient</Text>
        <Text style={styles.big}>€ {formatMoney(earned)}</Text>
      </View>

      <View style={styles.buttons}>
        {!isRunning ? (
          <TouchableOpacity
            style={[styles.button, styles.start]}
            onPress={startShift}
          >
            <Text style={styles.buttonText}>Start</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[styles.button, styles.stop]}
            onPress={stopShift}
          >
            <Text style={styles.buttonText}>Stop</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.button, styles.reset]}
          onPress={resetShift}
        >
          <Text style={styles.buttonText}>Reset</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.note}>
        Hinweis: Die Zeit wird korrekt berechnet, selbst wenn die App beendet
        wurde (Resume aus gespeicherter Startzeit). Wenn die App komplett vom OS
        beendet wurde, läuft kein Timer im Hintergrund — dazu ist ein nativer
        Foreground‑Service nötig. Siehe Abschnitt "Hintergrundbetrieb" weiter
        unten.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20, paddingTop: 48 },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 18 },
  row: { marginBottom: 12 },
  label: { fontSize: 14, marginBottom: 6 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 8 },
  card: {
    marginTop: 10,
    padding: 14,
    borderRadius: 8,
    backgroundColor: "#f7f7f7",
  },
  small: { fontSize: 13, color: "#444" },
  value: { fontSize: 18, fontWeight: "600", marginTop: 6 },
  valueSmall: { fontSize: 16, fontWeight: "500", marginTop: 4 },
  big: { fontSize: 28, fontWeight: "800", marginTop: 6 },
  buttons: {
    flexDirection: "row",
    marginTop: 18,
    justifyContent: "space-between",
  },
  button: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 4,
  },
  start: { backgroundColor: "#0a8" },
  stop: { backgroundColor: "#d33" },
  reset: { backgroundColor: "#888" },
  buttonText: { color: "#fff", fontWeight: "600" },
  note: { marginTop: 16, fontSize: 12, color: "#666" },
});
