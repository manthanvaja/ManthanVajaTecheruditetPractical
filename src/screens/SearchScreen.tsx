import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { globalStyles } from '../styles/global';

const SearchScreen: React.FC = () => (
  <View style={[globalStyles.container, styles.center]}>
    <Text>Search Screen (Empty)</Text>
  </View>
);

const styles = StyleSheet.create({
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SearchScreen;
