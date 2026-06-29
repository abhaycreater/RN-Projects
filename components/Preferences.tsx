import { View, Text, Switch, Alert } from 'react-native'
import React, { useState } from 'react'
import useTheme from '@/hooks/useTheme';
import { createSettingsStyles } from '@/assets/styles/setting.styles';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const Preferences = () => {
    const [isAutoSynce ,setIsAutoSynce] = useState(true);

    const [isNotificationsEnabled ,setIsNotificationsEnabled] = useState(true);

    const {colors ,  isDarkMode , toggleDarkMode} = useTheme();

    const toggleNotifications = ()=>{
        Alert.alert("Coming Soon", "Notification Feature")
    }

    const settingsStyles = createSettingsStyles(colors);
  return (
    <LinearGradient colors={colors.gradients.surface} style={settingsStyles.section}>
        <Text style={settingsStyles.sectionTitle}>Preferences</Text>
        {/* Dark mode */}
        <View style={settingsStyles.settingItem}>
            <View style={settingsStyles.settingLeft}>
                <LinearGradient colors={colors.gradients.primary} style={settingsStyles.settingIcon}>
                    <Ionicons name="moon" size={18} color="#fff"/>
                </LinearGradient>
                <Text style={settingsStyles.settingText}>Dark Mode</Text>
            </View>
            <Switch 
            value={isDarkMode} 
            onValueChange={toggleDarkMode} 
            thumbColor="#fff"
            trackColor={{false: colors.border , true: colors.primary}}
            ios_backgroundColor={colors.border}
            />
        </View>

        {/* Notifications */}
        <View style={settingsStyles.settingItem}>
            <View style={settingsStyles.settingLeft}>
                <LinearGradient colors={colors.gradients.warning} style={settingsStyles.settingIcon}>
                    <Ionicons name="notifications" size={18} color="#fff"/>
                </LinearGradient>
                <Text style={settingsStyles.settingText}>Notifications</Text>
            </View>
            <Switch 
             value={isNotificationsEnabled}
            onValueChange={()=> setIsNotificationsEnabled(!isNotificationsEnabled)} 
            thumbColor="#fff"
            trackColor={{false: colors.border , true: colors.warning}}
            ios_backgroundColor={colors.border}
            />
        </View>

        {/* Auto Synce */}
        <View style={settingsStyles.settingItem}>
            <View style={settingsStyles.settingLeft}>
                <LinearGradient colors={colors.gradients.success} style={settingsStyles.settingIcon}>
                    <Ionicons name="" size={18} color="#fff"/>
                </LinearGradient>
                <Text style={settingsStyles.settingText}>Auto Synce</Text>
            </View>
            <Switch 
             value={isAutoSynce}
            onValueChange={()=> setIsAutoSynce(!isAutoSynce)} 
            thumbColor="#fff"
            trackColor={{false: colors.border , true: colors.success}}
            ios_backgroundColor={colors.border}
            />
        </View>
    </LinearGradient>
  )
}

export default Preferences