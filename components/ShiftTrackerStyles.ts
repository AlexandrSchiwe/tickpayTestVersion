import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    paddingTop: 48,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 18,
  },
  row: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
  },
  card: {
    marginTop: 10,
    padding: 14,
    borderRadius: 8,
    backgroundColor: "#f7f7f7",
  },
  small: {
    fontSize: 13,
    color: "#444",
  },
  value: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 6,
  },
  valueSmall: {
    fontSize: 16,
    fontWeight: "500",
    marginTop: 4,
  },
  big: {
    fontSize: 28,
    fontWeight: "800",
    marginTop: 6,
  },
  buttons: {
    flexDirection: "row",
    marginTop: 18,
    gap: 10,
  },
  button: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  start: {
    backgroundColor: "#0a8",
  },
  stop: {
    backgroundColor: "#d33",
  },
  reset: {
    backgroundColor: "#666",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  note: {
    marginTop: 20,
    fontSize: 12,
    color: "#666",
  },
});
