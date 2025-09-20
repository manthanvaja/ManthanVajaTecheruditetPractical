import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SPACING } from '../styles/global';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite } from '../store/favoritesSlice';
import { RootState } from '../store';

interface Event {
  id: number;
  name: string;
  date_start: string;
  date_end: string;
  location: string;
  price_from: number;
  price_to: number;
  type: string;
  styles: string[];
  image: string;
}

interface EventCardProps {
  event: Event;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const dispatch = useDispatch();
  const favorites = useSelector(
    (state: RootState) => state.favorites.favorites,
  );
  const isFavorited = favorites.some(fav => fav.id === event.id);

  const toggleFavorite = () => {
    if (isFavorited) {
      dispatch(removeFavorite(event.id));
    } else {
      dispatch(addFavorite(event));
    }
  };

  return (
    <View style={styles.card}>
      <Image
        source={{ uri: event.image || 'https://via.placeholder.com/100' }}
        style={styles.logo}
      />
      <View style={styles.info}>
        <Text style={styles.title}>{event.name}</Text>
        <Text
          style={styles.date}
        >{`${event.date_start} - ${event.date_end}`}</Text>
        <Text style={styles.location}>{event.location}</Text>
        <Text
          style={styles.price}
        >{`€${event.price_from} - €${event.price_to}`}</Text>
        <View style={styles.tags}>
          <Text style={styles.tag}>{event.type}</Text>
          {event.styles.map((style, index) => (
            <Text key={index} style={styles.tag}>
              {style}
            </Text>
          ))}
        </View>
      </View>
      <TouchableOpacity onPress={toggleFavorite}>
        <MaterialIcons
          name={isFavorited ? 'favorite' : 'favorite-border'}
          size={24}
          color={isFavorited ? COLORS.primary : 'gray'}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 8,
    padding: SPACING.medium,
    marginBottom: SPACING.medium,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: SPACING.medium,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  date: {
    color: COLORS.primary,
    fontSize: 14,
  },
  location: {
    color: 'gray',
    fontSize: 14,
  },
  price: {
    color: COLORS.primary,
    fontSize: 14,
  },
  tags: {
    flexDirection: 'row',
    marginTop: SPACING.small,
  },
  tag: {
    backgroundColor: COLORS.lightGray,
    borderRadius: 20,
    paddingHorizontal: SPACING.small,
    paddingVertical: 4,
    marginRight: SPACING.small,
    fontSize: 12,
  },
});

export default EventCard;
