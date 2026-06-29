import { View, Text, ScrollView } from 'react-native'
import React, { useState } from 'react'
import useTheme from '@/hooks/useTheme';
import { createSettingsStyles } from '@/assets/styles/setting.styles';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ProgressStatus from '@/components/ProgressStatus';
import Preferences from '@/components/Preferences';
import DangerZone from '@/components/DangerZone';

export default function setting() {

  const {colors} = useTheme();

  const settingStyle = createSettingsStyles(colors);
  return (
    <LinearGradient colors={colors.gradients.background} style={settingStyle.container}>
      <SafeAreaView style={settingStyle.safeArea}>
        {/* Header */}
        <View style={settingStyle.header}>
          <View style={settingStyle.titleContainer}>
            <LinearGradient colors={colors.gradients.primary} style={settingStyle.iconContainer}>
              <Ionicons name="settings" size={28} color="#ffff"/>
            </LinearGradient>
            <Text style={settingStyle.title}>Settings</Text>
          </View>
        </View>

        <ScrollView
        style={settingStyle.scrollView}
        contentContainerStyle={settingStyle.content}
        showsVerticalScrollIndicator={false}
        >
          <ProgressStatus/>

          {/* Preferences */}
          <Preferences/>

          <DangerZone/>
        </ScrollView>

      </SafeAreaView>
    </LinearGradient>
  )
}