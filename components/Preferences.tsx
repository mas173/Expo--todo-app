import { View, Text, Switch } from 'react-native'
import React, { useState } from 'react'
import { createSettingsStyles } from '@/assets/styles/settings.styles '
import { useTheme } from '@/Hooks/UseTheme'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'

const Preferences = () => {
  const {colors , isDarkMode ,toggleDarkMode} = useTheme()
    const [isNotifcation ,setisNotifcation] = useState(true)
  const [isAutosync ,setIsAutosync] = useState(true)
  const settingsStyles = createSettingsStyles(colors)
    
  return (
    <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>
      <Text style={settingsStyles.sectionTitle}>Preferences</Text>
      <View style={settingsStyles.settingItem}>
        <View style={settingsStyles.settingLeft}>
          <LinearGradient colors={colors.gradients.primary} style={settingsStyles.settingIcon}>
            <Ionicons name='moon'  size={18}  color={"#fff"}></Ionicons>
          </LinearGradient>
          <Text style={settingsStyles.settingText}>Dark Mode</Text>
        </View>
        <Switch value={isDarkMode} onValueChange={toggleDarkMode}
        thumbColor={"#fff"}
        trackColor={{false:colors.border , true:colors.primary}}></Switch>

      </View>
      <View style={settingsStyles.settingItem}>
        <View style={settingsStyles.settingLeft}>
          <LinearGradient colors={colors.gradients.warning} style={settingsStyles.settingIcon}>
            <Ionicons name='notifications'  size={18}  color={"#fff"}></Ionicons>
          </LinearGradient>
          <Text style={settingsStyles.settingText}>Notifications</Text>
        </View>
        <Switch value={isNotifcation} onValueChange={()=>setisNotifcation(!isNotifcation)}
        thumbColor={"#fff"}
        trackColor={{false:colors.border , true:colors.warning}}></Switch>

      </View>
        <View style={settingsStyles.settingItem}>
        <View style={settingsStyles.settingLeft}>
          <LinearGradient colors={colors.gradients.success} style={settingsStyles.settingIcon}>
            <Ionicons name='sync-outline'  size={18}  color={"#fff"}></Ionicons>
          </LinearGradient>
          <Text style={settingsStyles.settingText}>Notifications</Text>
        </View>
        <Switch value={isAutosync} onValueChange={()=>setIsAutosync(!isAutosync)}
        thumbColor={"#fff"}
        trackColor={{false:colors.border , true:colors.success}}></Switch>

      </View>
    </LinearGradient>
  )
}

export default Preferences