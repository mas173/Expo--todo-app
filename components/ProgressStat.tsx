import { View, Text } from 'react-native'
import React from 'react'
import { useTheme } from '@/Hooks/UseTheme'
import { useQuery } from 'convex/react'
import { api } from '@/convex/_generated/api'
import { LinearGradient } from 'expo-linear-gradient'
import { createSettingsStyles } from '@/assets/styles/settings.styles '
import { Ionicons } from '@expo/vector-icons'

const ProgressStat = () => {
  const {colors} = useTheme()
  const settingStyles = createSettingsStyles(colors)
  const todos = useQuery(api.Todos.allTodos)
  const total = todos ? todos.length :0
  const completed = todos ? todos.filter(todo => todo.isCompleted).length :0


  return (
    <LinearGradient colors={colors.gradients.surface} style={settingStyles.section}>
      <Text style={settingStyles.sectionTitle}>Progress Stats </Text>
      <View style={settingStyles.statsContainer}>
        <LinearGradient colors={colors.gradients.background} style={[settingStyles.statCard ,{borderLeftColor:colors.primary}] }>
        <View style={settingStyles.statIconContainer}>
          <LinearGradient colors={colors.gradients.primary} style={settingStyles.statIcon}>
            <Ionicons name='list' color={"#fff"} size={20}></Ionicons>
          </LinearGradient>
        </View>
        <View>
          <Text style={settingStyles.statNumber}>{total}</Text>
          <Text style={settingStyles.statLabel}>total tasks</Text>
        </View>
      </LinearGradient>
        <LinearGradient colors={colors.gradients.background} style={[settingStyles.statCard ,{borderLeftColor:colors.success}] }>
        <View style={settingStyles.statIconContainer}>
          <LinearGradient colors={colors.gradients.success} style={settingStyles.statIcon}>
            <Ionicons name='checkmark-circle' color={"#fff"} size={20}></Ionicons>
          </LinearGradient>
        </View>
        <View>
          <Text style={settingStyles.statNumber}>{completed}</Text>
          <Text style={settingStyles.statLabel}>Completed</Text>
        </View>
      </LinearGradient>

        <LinearGradient colors={colors.gradients.background} style={[settingStyles.statCard ,{borderLeftColor:colors.success}] }>
        <View style={settingStyles.statIconContainer}>
          <LinearGradient colors={colors.gradients.warning} style={settingStyles.statIcon}>
            <Ionicons name='time' color={"#fff"} size={20}></Ionicons>
          </LinearGradient>
        </View>
        <View>
          <Text style={settingStyles.statNumber}>{total-completed}</Text>
          <Text style={settingStyles.statLabel}>Active </Text>
        </View>
      </LinearGradient>
      
      
      </View>
    </LinearGradient>
  )
}

export default ProgressStat