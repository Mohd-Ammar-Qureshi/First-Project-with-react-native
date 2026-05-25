import React, { useState } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  ScrollView,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import Boxes from './components/Boxes';
import ScrollableBoxes from './components/ScrollableBoxes';
import Card from './components/Card';
import { useColorScheme } from 'react-native';
import ChatProfiles from './components/ChatProfiles';
import ActionCard from './components/ActionCard';

function App() {
   const theme = useColorScheme();
    const isDarkMode = theme === 'dark';
  return (
    <SafeAreaView  >
      <ScrollView
      style={{backgroundColor: isDarkMode? '#000':'#fff'}} 
      showsVerticalScrollIndicator={false}>
        <Boxes/>
        <ScrollableBoxes/>
        <Card/>
        <ChatProfiles/>
        <ActionCard/>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
 
});

export default App;