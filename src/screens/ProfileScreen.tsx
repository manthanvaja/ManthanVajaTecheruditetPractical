import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { globalStyles } from '../styles/global';

const ProfileScreen: React.FC = () => (
  <View style={[globalStyles.container, styles.center]}>
    <Text>Profile Screen (Empty)</Text>
  </View>
);

const styles = StyleSheet.create({
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ProfileScreen;
