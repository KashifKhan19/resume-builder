import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

const ResumeScreen = () => {
  const { name, email, phone, summary, skills } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Resume</Text>
      <Text style={styles.label}>Name: {name}</Text>
      <Text style={styles.label}>Email: {email}</Text>
      <Text style={styles.label}>Phone: {phone}</Text>
      <Text style={styles.label}>Summary: {summary}</Text>
      <Text style={styles.label}>Skills: {skills}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  label: {
    marginVertical: 5,
  },
});

export default ResumeScreen;
