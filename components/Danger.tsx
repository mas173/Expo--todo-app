import { View, Text, Alert, TouchableOpacity } from "react-native";
import React from "react";

import { createSettingsStyles } from "@/assets/styles/settings.styles ";
import { useTheme } from "@/Hooks/UseTheme";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

const Danger = () => {
  const { colors } = useTheme();
  const settingsStyles = createSettingsStyles(colors);
  const clearAlltodos = useMutation(api.Todos.clearAllTodos);

  const handleResetApp = () => {
    Alert.alert(
      "Reset App",
      "⚠️Are you sure you want to reset the app? This action cannot be undone.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            try {
              const result = await clearAlltodos();

              Alert.alert(
                "App Reset",
                `successfully delted ${result} task${result == 1 ? "" : "s"}. your app has been reset.`
              );
            } catch (error) {
              console.error("Error resetting app:", error);
              Alert.alert(
                "Error",
                "An error occurred while resetting the app. Please try again."
              );
            }
          },
        },
      ]
    );
  };

  return (
    <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>

      <Text style={settingsStyles.sectionTitleDanger}>Danger</Text>

      <TouchableOpacity 
      style={
        [settingsStyles.actionButton,{borderBottomWidth:0}]
      }
      onPressOut={handleResetApp}
      activeOpacity={0.7}>
        <View style={settingsStyles.actionLeft}>
<LinearGradient colors={colors.gradients.danger} style={settingsStyles.actionIcon}>
  <Ionicons name="trash" size={18} color={"#fff"}></Ionicons>
</LinearGradient>
<Text style={settingsStyles.actionTextDanger}>Reset App</Text>
        </View>
  <Ionicons name="chevron-forward" size={18} color={colors.textMuted}></Ionicons>
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default Danger;
