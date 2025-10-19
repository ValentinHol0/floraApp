// MyFlowersScreen.js

import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Button, SafeAreaView } from 'react-native';

// Початкові дані (тимчасові)
const INITIAL_FLOWERS = [
  { id: '1', name: 'Троянда' },
  { id: '2', name: 'Орхідея' },
  { id: '3', name: 'Фікус' },
];

/**
 * Компонент для відображення одного елемента списку.
 * @param {{ name: string }} props - Пропси компонента.
 */
const FlowerItem = ({ name }) => (
  <View style={styles.item}>
    <Text style={styles.title}>{name}</Text>
  </View>
);

export default function MyFlowersScreen() {
  // Стан для зберігання списку квітів
  const [flowers, setFlowers] = useState(INITIAL_FLOWERS);

  // Функція для додавання нової квітки (поки що з фіксованою назвою)
  const addFlower = () => {
    const newFlower = {
      id: Math.random().toString(), // Використовуємо випадковий id
      name: `Нова квітка #${flowers.length + 1}`,
    };
    setFlowers(currentFlowers => [...currentFlowers, newFlower]);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Кнопка для додавання нової квітки */}
      <Button title="Додати квітку" onPress={addFlower} />

      {/* Список для відображення квітів */}
      <FlatList
        data={flowers}
        renderItem={({ item }) => <FlowerItem name={item.name} />}
        keyExtractor={item => item.id}
      />
    </SafeAreaView>
  );
}

// Стилі для компонентів
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  item: {
    backgroundColor: '#f9c2ff',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
  },
  title: {
    fontSize: 24,
  },
});