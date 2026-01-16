import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("PHP");
  const [result, setResult] = useState(null);



  const currencies = ["USD", "PHP", "EUR", "JPY", "GBP", "AUD", "CAD"];

  const convert = () => {
    if (!amount) return;

    if (from === to) {
      setResult(amount);
      return;
    }

    const rate = rates[from][to];
    const converted = parseFloat(amount) * rate;
    setResult(converted.toFixed(2));
  };

  const CurrencyButton = ({ label, type }) => (
    <TouchableOpacity
      style={[
        styles.currencyBtn,
        (type === "from" ? from : to) === label && styles.selected,
      ]}
      onPress={() => (type === "from" ? setFrom(label) : setTo(label))}
    >
      <Text>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Currency Converter</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter amount"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
      />

      <Text style={styles.section}>From</Text>
      <View style={styles.rowWrap}>
        {currencies.map((c) => (
          <CurrencyButton key={c} label={c} type="from" />
        ))}
      </View>

      <Text style={styles.section}>To</Text>
      <View style={styles.rowWrap}>
        {currencies.map((c) => (
          <CurrencyButton key={c} label={c} type="to" />
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={convert}>
        <Text style={styles.buttonText}>Convert</Text>
      </TouchableOpacity>

      {result && (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>
            {amount} {from} = {result} {to}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
    backgroundColor: "#f2f2f2",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  section: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 6,
  },
  rowWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  currencyBtn: {
    width: "30%",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#aaa",
    alignItems: "center",
    backgroundColor: "#fff",
    marginBottom: 8,
  },
  selected: {
    borderColor: "#2196F3",
    borderWidth: 2,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#2196F3",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  resultBox: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  resultText: {
    fontSize: 18,
    textAlign: "center",
  },
});
