import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native'
import React, { useState } from 'react'
import useTheme from '@/hooks/useTheme'
import { createHomeStyles } from '@/assets/styles/home.styles'
import { useMutation } from 'convex/react'
import { api } from '@/convex/_generated/api'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'

const TodoInput = () => {
    const  {colors} = useTheme()

    const homeStyles = createHomeStyles(colors)
    const [newTodo ,setNewTodo] = useState("")
    const addTodo = useMutation(api.todos.addTodo)

    const handelAddTodo =  async ()=>{
        if(newTodo.trim()){
            try {
                await addTodo({text: newTodo.trim()})
                setNewTodo("")
            } catch (error) {
                console.log("Found the error on input section", error )
                Alert.alert("Error","Failed to add todo" )
            }
        }
    }

  return (
    <View style={homeStyles.inputSection}>
        <View style={homeStyles.inputWrapper}>
            <TextInput
            style={homeStyles.input}
            placeholder='What need to be done?'
            value={newTodo}
            onChangeText={setNewTodo}
            onSubmitEditing={handelAddTodo} 
            placeholderTextColor={colors.textMuted}
            />
            <TouchableOpacity onPress={handelAddTodo} activeOpacity={0.8} disabled={!newTodo.trim()}>
                <LinearGradient 
                colors={newTodo.trim() ? colors.gradients.primary : colors.gradients.muted}
                style={[homeStyles.addButton , !newTodo.trim() && homeStyles.addButtonDisabled]} //this is for disable button if nothing any todo inside the input 
                >
                    <Ionicons name='add-outline' size={24} color="#fffff"/>
                </LinearGradient>
            </TouchableOpacity>
        </View>
    </View>
  )
}

export default TodoInput