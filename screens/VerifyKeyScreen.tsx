import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Toast from "react-native-root-toast";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/StackNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "Verify">;

// Liste des clés valides (exemple)
const validKeys = ["ABCD-EFGH-IJKL", "1234-5678-9012"];

export default function VerifyKeyScreen({ navigation }: Props) {
  const [inputKey, setInputKey] = useState(""); // État pour stocker la clé entrée

  // Fonction pour afficher un toast
  const showToast = (message: string, type?: "success" | "error") => {
    Toast.show(message, {
      duration: Toast.durations.SHORT,
      position: Toast.positions.BOTTOM,
      shadow: true,
      animation: true,
      hideOnPress: true,
      backgroundColor: type === "success" ? "#4ade80" : type === "error" ? "#ef4444" : "#333",
      textColor: "#fff",
      opacity: 0.95,
      textStyle: { fontSize: 16, fontWeight: "bold" },
    });
  };

  // Fonction pour vérifier la clé entrée
  const verifyKey = () => {
    if (!inputKey) {
      showToast("Veuillez entrer une clé ❌", "error");
      return;
    }

    if (validKeys.includes(inputKey)) {
      showToast("Clé valide ✅", "success");
    } else {
      showToast("Clé invalide ❌", "error");
    }
  };

  return (
    <LinearGradient colors={["#ff9a9e", "#fad0c4"]} style={styles.container}>
      <Text style={styles.title}>Vérifier une Clé d’Activation</Text>

      {/* Input pour entrer la clé */}
      <TextInput
        style={styles.input}
        placeholder="Entrez votre clé"
        value={inputKey}
        onChangeText={setInputKey}
        placeholderTextColor="#666"
      />

      {/* Bouton pour vérifier la clé */}
      <TouchableOpacity style={styles.button} onPress={verifyKey}>
        <Text style={styles.buttonText}>Vérifier la clé</Text>
      </TouchableOpacity>

      {/* Bouton retour */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#6c63ff" }]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>Retour</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 26, color: "#fff", fontWeight: "bold", marginBottom: 40, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#fff",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingVertical: 12,
    paddingHorizontal: 20,
    width: "80%",
    borderRadius: 25,
    marginBottom: 20,
    color: "#fff",
    fontSize: 16,
  },
  button: {
    backgroundColor: "#4ade80",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginVertical: 10,
    width: "80%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});
