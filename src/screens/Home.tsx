import React from 'react';
import { View, Text, Pressable } from 'react-native';

import { styles } from './Styles';

export default function Home({ navigation }: any) {

  const handleStart = async () => {
    navigation.navigate('Quest01');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        QUIZ 🚀
      </Text>
      <Pressable style={styles.button} onPress={handleStart}>
        <Text style={styles.btn_text}>
          Começar!</Text>
      </Pressable>
    </View>
  );
}