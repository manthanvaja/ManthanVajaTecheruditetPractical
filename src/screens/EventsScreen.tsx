import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import EventCard from '../components/EventCard';
import { RootState } from '../store';
import { globalStyles } from '../styles/global';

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

const EventsScreen: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const token = useSelector((state: RootState) => state.auth.token);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch(
          'http://3.7.81.243/projects/plie-api/public/api/events-listing',
          {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data = await response.json();
        if (data.success) {
          const apiEvents = data.data.events;
          const mappedEvents = apiEvents.map((ev: any) => ({
            id: ev.event_id,
            name: ev.event_name,
            date_start: ev.readable_from_date,
            date_end: ev.readable_to_date,
            location: `${ev.city}, ${ev.country}`,
            price_from: ev.event_price_from,
            price_to: ev.event_price_to,
            type: ev.keywords?.[0] || 'Unknown',
            styles: ev.danceStyles.map((ds: any) => ds.ds_name),
            image: ev.event_profile_img,
          }));
          setEvents(mappedEvents);
        }
      } catch (error) {
        console.error('Error fetching events:', error);
      }
    };
    if (token) fetchEvents();
  }, [token]);

  return (
    <View style={globalStyles.container}>
      <Text style={styles.header}>Hello Renzo! Are you ready to dance?</Text>
      <FlatList
        data={events}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <EventCard event={item} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 16,
  },
});

export default EventsScreen;
