import { View, Text } from "react-native";
import React from "react";
import { useTheme } from "@/Hooks/UseTheme";
import { createHomeStyles } from "@/assets/styles/home.styles";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { LinearGradient } from "expo-linear-gradient";
import Ionicons from "@expo/vector-icons/Ionicons";

const Header = () => {
  const { colors } = useTheme();

  const homeStyles = createHomeStyles(colors);
  const todos = useQuery(api.Todos.allTodos);

  const completed = todos ? todos.filter((todo) => todo.isCompleted).length : 0;
  const total = todos ? todos.length : 0;

  const progress = total > 0 ? (completed / total) * 100 : 0;

  return (
    <View style={homeStyles.header}>
      <View style={homeStyles.titleContainer}>
        <LinearGradient
          colors={colors.gradients.primary}
          style={homeStyles.iconContainer}
        >
          <Ionicons name="flash-outline" size={28} color={"#fff"}></Ionicons>
        </LinearGradient>
        <View style={homeStyles.titleTextContainer}>
          <Text style={homeStyles.title}> Today&apos;s task 👀</Text>
          <Text style={homeStyles.subtitle}>
            {completed} of {total} completed
          </Text>
        </View>
      </View>

      {true && (
        <View style={homeStyles.progressContainer}>
          <View style={homeStyles.progressBarContainer}>
            <View style={homeStyles.progressBar}>
              <LinearGradient
                colors={colors.gradients.success}
                style={[homeStyles.progressFill, { width: `${progress}%` }]}
              ></LinearGradient>
            </View>
            <Text style={homeStyles.progressText}>{Math.round(progress)}%</Text>
          </View>
        </View>
      )}
    </View>
  );
};

export default Header;
