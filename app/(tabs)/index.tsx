import { createHomeStyles } from "@/assets/styles/home.styles";
import { api } from "@/convex/_generated/api";
import { ColorScheme, useTheme } from "@/Hooks/UseTheme";
import { useMutation, useQuery } from "convex/react";
import { Link } from "expo-router";
import { Alert, FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { TouchableOpacity, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Header from "@/components/Header";
import AddTodo from "@/components/AddTodo";
import LoadingSpinner from "@/components/LoadingSpinner";
import { Doc, Id } from "../../convex/_generated/dataModel";
import Ionicons from "@expo/vector-icons/Ionicons";
import EmptyState from "@/components/EmptyState";
import { useState } from "react";

type Todo = Doc<"todos">;

export default function Index() {
  const { toggleDarkMode, colors } = useTheme();
  const homeStyles = createHomeStyles(colors);
  const todos = useQuery(api.Todos.allTodos);
  const isLoading = todos === undefined;
  const toggleTodo = useMutation(api.Todos.toggleTodo);
  const deleteTodo = useMutation(api.Todos.deleteTodo)
  const [editText, setEditText] = useState("")
  const [editId, setEditId] = useState<Id<"todos"> | null>(null)
  const updateTodo = useMutation(api.Todos.updateTodos)

  if (isLoading) {
    return <LoadingSpinner></LoadingSpinner>;
  }
  const handleToggleTodo = async (id: Id<"todos">) => {
    try {
      await toggleTodo({ id });
    } catch (error) {
      console.log("Error toggling todo:", error);
      Alert.alert("Error", "There was an error toggling the todo.");
    }
  };
  const handleDeleteTodo = async (id: Id<"todos">) => {
    try {
   
      Alert.alert("Delete", "Are you sure you want to delete this task?", [{text:"Cancel",style:"cancel"},{text:"Delete",style:"destructive",onPress:()=>{
         deleteTodo({id})
      }}])

      
    } catch (error) {
      console.log("Error deleting todo:", error);
      Alert.alert("Error", "There was an error deleting the task");
    }  
  }

  const handleEditTodo = (todo:Todo)=>{
    setEditText(todo.text)
    setEditId(todo._id)
  }

  const handleSaveEdit = async()=>{
    if(editId){

      try {
        await updateTodo({id:editId , text:editText.trim()})
        setEditId(null)
        setEditText("")
      } catch (error) {
          console.log("Error updating todo:", error);
      Alert.alert("Error", "There was an error updating the task");
      }
    }
  }


   const cancelEdit = ()=>{
    setEditId(null)
    setEditText("")
   }

  
 
  const renderTodoItem = ({ item }: { item: Todo }) => {
    const isEditing = editId === item._id
    return (
      <View style={homeStyles.todoItemWrapper}>
        <LinearGradient
          colors={colors.gradients.surface}
          style={homeStyles.todoItem}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <TouchableOpacity
            style={homeStyles.checkbox}
            activeOpacity={0.8}
            onPress={() => {
              handleToggleTodo(item._id);
            }}
          >
            <LinearGradient
              colors={
                item.isCompleted
                  ? colors.gradients.success
                  : colors.gradients.muted
              }
              style={[
                homeStyles.checkboxInner,
                {
                  borderColor: item.isCompleted ? "transparent" : colors.border,
                },
              ]}
            >
              {item.isCompleted && (
                <Ionicons name="checkmark" size={18} color={"#fff"}></Ionicons>
              )}
            </LinearGradient>
          </TouchableOpacity>
          {isEditing ? (<View style = {homeStyles.editContainer}>
            <TextInput
            style={homeStyles.editInput}
              value={editText}
              onChangeText={setEditText}
              autoFocus
              multiline
              placeholder="Edit you todo.."
              placeholderTextColor={colors.textMuted}
              />


         <View style={homeStyles.editButtons}>
          <TouchableOpacity onPress={handleSaveEdit} activeOpacity={0.8}>
            <LinearGradient colors={colors.gradients.success} style={homeStyles.editButton}>
              <Ionicons name="checkmark" size={16} color={"#fff"}></Ionicons>
              <Text style={homeStyles.editButtonText}>Save</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity onPress={cancelEdit} activeOpacity={0.8}>
            <LinearGradient colors={colors.gradients.muted} style={homeStyles.editButton}>
              <Ionicons name="close" size={16} color={"#fff"}></Ionicons>
              <Text style={homeStyles.editButtonText}>Cancel</Text>
            </LinearGradient>
          </TouchableOpacity>


         </View>

         

          </View>) : (<View>
            <Text
              style={[
                homeStyles.todoText,
                item.isCompleted && {
                  textDecorationLine: "line-through",
                  color: colors.textMuted,
                  opacity: 0.6,
                },
              ]}
            >
              {item.text}
            </Text>

            <View style={homeStyles.todoActions}>
              <TouchableOpacity  activeOpacity={0.8} onPress={()=>handleEditTodo(item)}>
                <LinearGradient colors={colors.gradients.warning} style={homeStyles.actionButton}>
                  <Ionicons name="pencil" size={14} color={"#fff"}></Ionicons>
                </LinearGradient>
              </TouchableOpacity>



                  <TouchableOpacity onPress={() => {}} activeOpacity={0.8} onPressIn={()=>handleDeleteTodo(item._id)}>
                <LinearGradient colors={colors.gradients.danger} style={homeStyles.actionButton}>
                  <Ionicons name="trash" size={14} color={"#fff"}></Ionicons>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>)}
        </LinearGradient>
      </View>
    );
  };

  return (
    <LinearGradient
      colors={colors.gradients.background}
      style={homeStyles.container}
    >
      <StatusBar barStyle={colors.statusBarStyle} />
      <SafeAreaView style={homeStyles.safeArea}>
        <Header></Header>
        <AddTodo></AddTodo>

        <FlatList
          data={todos}
          renderItem={renderTodoItem}
          keyExtractor={(item) => item._id}
          style={homeStyles.todoList}
          contentContainerStyle={homeStyles.todoListContent}
          ListEmptyComponent={<EmptyState />}
          // showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

// <TouchableOpacity onPress={toggleDarkMode}>
//           <Text>theme btn</Text>
//         </TouchableOpacity>
