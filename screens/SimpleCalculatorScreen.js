import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function Simplecalculator() {

  const Button = ({ title }) => (
    <TouchableOpacity style={styles.btn}>
      <Text style={styles.btnText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Simple Calculator</Text>

      <View style={styles.displayBox}>
        <Text style={styles.display}>0</Text>
      </View>

      <View style={styles.row}>
        <Button title="7" />
        <Button title="8" />
        <Button title="9" />
        <Button title="/" />
      </View>

      <View style={styles.row}>
        <Button title="4" />
        <Button title="5" />
        <Button title="6" />
        <Button title="*" />
      </View>

      <View style={styles.row}>
        <Button title="1" />
        <Button title="2" />
        <Button title="3" />
        <Button title="-" />
      </View>

      <View style={styles.row}>
        <Button title="0" />
        <Button title="." />
        <Button title="=" />
        <Button title="+" />
      </View>

      <TouchableOpacity style={styles.clearBtn}>
        <Text style={styles.clearText}>CLEAR</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  displayBox: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 15,
  },
  display: {
    fontSize: 28,
    textAlign: "right",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  btn: {
    backgroundColor: "#fff",
    padding: 18,
    width: "23%",
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
  },
  btnText: {
    fontSize: 20,
    fontWeight: "bold",
  },
  clearBtn: {
    backgroundColor: "#ff5252",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
  },
  clearText: {
    color: "white",
    fontWeight: "bold",
  },
});
