import { Category } from '@/context/KidsContext';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface CategoryButtonProps {
  category: Category;
  points: number;
  onAddPoint: () => void;
}

export default function CategoryButton({
  category,
  points,
  onAddPoint,
}: CategoryButtonProps) {
  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.icon}>{category.icon}</Text>
        <View style={styles.textContainer}>
          <Text style={styles.label}>{category.label}</Text>
          <Text style={styles.points}>{points} points</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={onAddPoint}>
        <Text style={styles.buttonText}>+1</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    fontSize: 32,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  points: {
    fontSize: 14,
    color: '#666',
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    minWidth: 60,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});