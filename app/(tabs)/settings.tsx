import { View, Text, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { useTheme } from '@/Hooks/UseTheme'
import { createSettingsStyles } from '@/assets/styles/settings.styles '
import { LinearGradient } from 'expo-linear-gradient'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import ProgressStat from '@/components/ProgressStat'
import Preferences from '@/components/Preferences'
import Danger from '@/components/Danger'


const SettingsScreen = () => {

const {colors, isDarkMode, toggleDarkMode} = useTheme()

const settingStyles = createSettingsStyles(colors )

  return (
    <LinearGradient colors={colors.gradients.background} style={settingStyles.container}>
      <SafeAreaView style={settingStyles.safeArea}>
        <View style={settingStyles.header}>
          <View style={settingStyles.titleContainer}>
            <LinearGradient colors={colors.gradients.primary} style={settingStyles.iconContainer}>
              <Ionicons name='settings' size={28} color={"#fff"}></Ionicons>
            </LinearGradient>
            <Text style={settingStyles.title}>Settings</Text>
          </View>
        </View>

        <ScrollView 
        style={settingStyles.scrollView}
        contentContainerStyle={settingStyles.content}
        showsVerticalScrollIndicator={false}
        >
    <ProgressStat></ProgressStat>
    <Preferences></Preferences>
    <Danger></Danger>

        </ScrollView>

      </SafeAreaView>
    </LinearGradient>
  )
}

export default SettingsScreen