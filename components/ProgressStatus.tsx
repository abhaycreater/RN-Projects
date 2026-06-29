import { View, Text } from 'react-native'
import React from 'react'
import useTheme from '@/hooks/useTheme'
import { createSettingsStyles } from '@/assets/styles/setting.styles'
import { useQuery } from 'convex/react'
import { api } from '@/convex/_generated/api'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'

const ProgressStatus = () => {

    const {colors} = useTheme()

    const settingStyles = createSettingsStyles(colors)

    const todos = useQuery(api.todos.getTodos);

    const totalTodos = todos ? todos.length : 0;

    const compleatedTodo = todos ? todos.filter((todo)=> todo.isCompleted).length : 0;

    const activeTodo = totalTodos - compleatedTodo
  return (
    <LinearGradient style={settingStyles.section} colors={colors.gradients.surface}>
        <Text style={settingStyles.sectionTitle}>Progress Stats</Text>

        <View style={settingStyles.statsContainer}>

            {/* TOTAL TODOS */}
            <LinearGradient 
            colors={colors.gradients.background}
            style={[settingStyles.statCard, {borderLeftColor: colors.primary}]}
            >
                {/* for icon and total amount of value */}
                <View style={settingStyles.statIconContainer}>
                    <LinearGradient colors={colors.gradients.primary} style={settingStyles.statIcon}>
                        <Ionicons name='list' size={20} color="#fff"/>
                    </LinearGradient>
                </View>
                
                <View>
                    <Text style={settingStyles.statNumber}>{totalTodos}</Text>
                    <Text style={settingStyles.statLabel}>Total Todos</Text>
                </View>
            </LinearGradient>

            {/* COMPLETED TODO */}
            <LinearGradient 
            colors={colors.gradients.background}
            style={[settingStyles.statCard, {borderLeftColor: colors.success}]}
            >
                {/* for icon and total amount of value */}
                <View style={settingStyles.statIconContainer}>
                    <LinearGradient colors={colors.gradients.success} style={settingStyles.statIcon}>
                        <Ionicons name='checkmark-circle' size={20} color="#fff"/>
                    </LinearGradient>
                </View>
                
                <View>
                    <Text style={settingStyles.statNumber}>{compleatedTodo}</Text>
                    <Text style={settingStyles.statLabel}>Completed Todos</Text>
                </View>
            </LinearGradient>

            {/* ACTIVE TODO */}
            <LinearGradient 
            colors={colors.gradients.background}
            style={[settingStyles.statCard, {borderLeftColor: colors.warning}]}
            >
                {/* for icon and total amount of value */}
                <View style={settingStyles.statIconContainer}>
                    <LinearGradient colors={colors.gradients.warning} style={settingStyles.statIcon}>
                        <Ionicons name='time' size={20} color="#fff"/>
                    </LinearGradient>
                </View>
                
                <View>
                    <Text style={settingStyles.statNumber}>{activeTodo}</Text>
                    <Text style={settingStyles.statLabel}>Active Todos</Text>
                </View>
            </LinearGradient>

        </View>
    </LinearGradient>
  )
}

export default ProgressStatus