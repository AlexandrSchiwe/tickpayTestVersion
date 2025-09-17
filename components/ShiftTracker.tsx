import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Platform,
} from "react-native";
import { styles } from "../components/ShiftTrackerStyles"; // external styles

// Helpers
const formatMoney = (val: number) =>
  Number(val || 0)
    .toFixed(2)
    .replace(".", ",");

function formatElapsed(sec: number) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
}
function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function ShiftTracker() {
  const [wageText, setWageText] = useState("");
  const [wage, setWage] = useState(0);

  const [isRunning, setIsRunning] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Wage calculation
  const perMinute = wage / 60;
  const earned = perMinute * (elapsedSeconds / 60);

  // Save wage from TextInput
  const saveWage = (text: string) => {
    setWageText(text);
    const number = parseFloat(text.replace(",", "."));
    if (!isNaN(number)) setWage(number);
  };

  // Start, stop, reset handlers
  const startShift = () => {
    if (!isRunning) {
      setStartTime(Date.now() - elapsedSeconds * 1000);
      setIsRunning(true);
    }
  };

  const stopShift = () => {
    setIsRunning(false);
  };

  const resetShift = () => {
    setIsRunning(false);
    setStartTime(null);
    setElapsedSeconds(0);
  };

  // Update elapsed time every second if running
  useEffect(() => {
    let interval: NodeJS.Timer;
    if (isRunning && startTime) {
      interval = setInterval(() => {
        const now = Date.now();
        const diff = Math.floor((now - startTime) / 1000);
        setElapsedSeconds(diff);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, startTime]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verdienst pro Minute — Schicht-Tracker</Text>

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
        Hinweis: Die Zeit wird durch die gespeicherte Startzeit berechnet. Auch
        wenn du die App schließt oder den Bildschirm sperrst, läuft die Zeit
        korrekt weiter. Wenn das Betriebssystem die App komplett beendet, wird
        der Timer gestoppt (für echten Hintergrundbetrieb wäre ein nativer
        Foreground-Service nötig).
      </Text>
    </View>
  );
}
