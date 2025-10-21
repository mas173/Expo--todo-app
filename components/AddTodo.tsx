import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native'
import React, { useState } from 'react'
import { useTheme } from '@/Hooks/UseTheme'
import { createHomeStyles } from '@/assets/styles/home.styles'
import { useMutation, useQuery } from 'convex/react'
import { api } from '@/convex/_generated/api'
import { LinearGradient } from 'expo-linear-gradient'
import Ionicons from '@expo/vector-icons/Ionicons'

const AddTodo = () => {
  const {colors} = useTheme()
  const homeStyles = createHomeStyles(colors)
  const addtodo = useMutation(api.Todos.addtodos)

  const [todo, setTodo] = useState("")

  const handleTodo = async()=>{
    try {
       if(todo.trim()){
    await addtodo({text:todo.trim()})
   }   setTodo("")

    } catch (error) {
      console.log("Error adding todo:", error)
      Alert.alert("Error","There was an error adding the todo.")
    }

  }

  return (
    <View style={homeStyles.inputSection}>
    <View style={homeStyles.inputWrapper}>
      <TextInput style={homeStyles.input}
      placeholder='Add a new task'
      onChangeText={setTodo}
      onSubmitEditing={handleTodo}
      value={todo}
      placeholderTextColor={colors.textMuted}>
      

      </TextInput>

      <TouchableOpacity onPress={handleTodo} activeOpacity={0.8} disabled={!todo.trim()}>
        <LinearGradient 
        colors={todo.trim() ? colors.gradients.primary : colors.gradients.muted}
        style={[homeStyles.addButton ,!todo.trim()&&homeStyles.addButtonDisabled]}>
          <Ionicons name='add' size={24} color={"#fff"}></Ionicons>
        </LinearGradient>
      </TouchableOpacity>
  
    </View>
    </View>
  )
}

export default AddTodo