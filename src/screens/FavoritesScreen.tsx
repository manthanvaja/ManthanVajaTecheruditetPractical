import React from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import EventCard from '../components/EventCard';
import { RootState } from '../store';
import { globalStyles } from '../styles/global';

const FavoritesScreen: React.FC = () => {
  const favorites = useSelector(
    (state: RootState) => state.favorites.favorites,
  );

  return (
    <View style={globalStyles.container}>
      <FlatList
        data={favorites}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <EventCard event={item} />}
      />
      {favorites.length === 0 && (
        <Text style={styles.empty}>No favorites yet</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  empty: {
    textAlign: 'center',
    marginTop: 20,
  },
});

export default FavoritesScreen;
