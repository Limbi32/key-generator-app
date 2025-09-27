import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack"; 
// Importe la fonction pour créer un Stack Navigator natif (navigation par pile)

import GenerateKeyScreen from "../screens/GenerateKeyScreen"; 
// Importe l'écran de génération de clés

import VerifyKeyScreen from "../screens/VerifyKeyScreen"; 
// Importe l'écran de vérification de clés

// Définition des types des paramètres pour chaque écran
// ⚡ Utile avec TypeScript pour la navigation et l'autocomplétion
export type RootStackParamList = {
  Generate: undefined; // Écran "Generate" ne prend pas de paramètres
  Verify: undefined;   // Écran "Verify" ne prend pas de paramètres
};

// Création de l'objet Stack pour la navigation par pile
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function StackNavigator() {
  return (
    // Stack.Navigator contient tous les écrans du stack
    <Stack.Navigator initialRouteName="Generate">
      {/* Définition de l'écran "Generate" */}
      <Stack.Screen
        name="Generate" // Nom de la route
        component={GenerateKeyScreen} // Composant à afficher
        options={{ title: "Générer une clé" }} // Titre affiché dans la barre native
      />
      
      {/* Définition de l'écran "Verify" */}
      <Stack.Screen
        name="Verify" // Nom de la route
        component={VerifyKeyScreen} // Composant à afficher
        options={{ title: "Vérifier une clé" }} // Titre affiché dans la barre native
      />
    </Stack.Navigator>
  );
}
