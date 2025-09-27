import React from "react";
import { NavigationContainer } from "@react-navigation/native"; 
// Fournit le contexte de navigation à toute l'application pour React Navigation

import StackNavigator from "./navigation/StackNavigator"; 
// Importe le Stack Navigator défini dans le fichier StackNavigator.tsx
// qui contient toutes les routes (écrans) de l’application

import { RootSiblingParent } from "react-native-root-siblings"; 
// ⚡ Wrapper nécessaire pour que les toasts de react-native-root-toast 
// puissent s'afficher correctement par-dessus tous les écrans

export default function App() {
  return (
    // RootSiblingParent doit envelopper toute l’application pour gérer les toasts
    <RootSiblingParent>
      {/* NavigationContainer doit envelopper tout le système de navigation */}
      <NavigationContainer>
        {/* StackNavigator contient tous les écrans (GenerateKeyScreen, VerifyKeyScreen, etc.) */}
        <StackNavigator />
      </NavigationContainer>
    </RootSiblingParent>
  );
}
