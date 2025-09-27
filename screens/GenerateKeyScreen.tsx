import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient"; // Pour le dégradé d’arrière-plan
import * as Clipboard from "expo-clipboard"; // Pour copier dans le presse-papiers
import Toast from "react-native-root-toast"; // Pour afficher les messages toast
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/StackNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "Generate">;

export default function GenerateKeyScreen({ navigation }: Props) {
  const [key, setKey] = useState(""); // État pour stocker la clé générée

  // Fonction pour afficher un toast
  const showToast = (message: string) => {
    Toast.show(message, {
      duration: Toast.durations.SHORT,
      position: Toast.positions.BOTTOM,
      shadow: true,
      animation: true,
      hideOnPress: true,
      backgroundColor: "#333",
      textColor: "#fff",
      opacity: 0.9,
      textStyle: { fontSize: 16, fontWeight: "bold" },
    });
  };

  // Fonction pour générer une clé aléatoire
  const generateKey = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let newKey = "";
    for (let i = 0; i < 12; i++) {
      newKey += chars.charAt(Math.floor(Math.random() * chars.length));
      // Ajouter des tirets après les 4ème et 8ème caractères
      if (i === 3 || i === 7) newKey += "-";
    }
    setKey(newKey);
    showToast(`Clé générée: ${newKey}`); // Affiche la clé générée
  };

  // Fonction pour copier la clé dans le presse-papiers
  const copyKey = async () => {
    if (!key) return; // Rien à copier si pas de clé
    await Clipboard.setStringAsync(key);
    showToast("Clé copiée ✅"); // Message de confirmation
  };

  return (
    <LinearGradient colors={["#6a11cb", "#2575fc"]} style={styles.container}>
      <Text style={styles.title}>Générateur de Clés d’Activation</Text>

      {/* Bouton pour générer une clé */}
      <TouchableOpacity style={styles.button} onPress={generateKey}>
        <Text style={styles.buttonText}>Générer une clé</Text>
      </TouchableOpacity>

      {/* Affiche la clé et le bouton copier seulement si une clé existe */}
      {key ? (
        <>
          <Text style={styles.keyText}>{key}</Text>
          <TouchableOpacity style={styles.copyButton} onPress={copyKey}>
            <Text style={styles.copyButtonText}>📋 Copier la clé</Text>
          </TouchableOpacity>
        </>
      ) : null}

      {/* Bouton pour naviguer vers l’écran de vérification */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#ff6b6b" }]}
        onPress={() => navigation.navigate("Verify")}
      >
        <Text style={styles.buttonText}>Vérifier une clé</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

// Styles pour les composants
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 26, color: "#fff", fontWeight: "bold", marginBottom: 40, textAlign: "center" },
  keyText: { fontSize: 22, color: "#fff", fontWeight: "bold", marginVertical: 20, letterSpacing: 2, textAlign: "center" },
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
  copyButton: { backgroundColor: "#ffe66d", paddingVertical: 12, paddingHorizontal: 30, borderRadius: 25, marginBottom: 20 },
  copyButtonText: { color: "#333", fontSize: 16, fontWeight: "bold" },
});
