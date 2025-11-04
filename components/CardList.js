import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import CardItem from './CardItem';

// import du JSON local
import cards from '../data/cards.json';

// export nommé
export function CardList() {
  const renderItem = ({ item }) => (
    <CardItem
      title={item.title}
      description={item.description}
      image={item.image}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cards}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CardItem item={item} />}
        contentContainerStyle={styles.list}
      />
    </View>
  );
  
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  list: { paddingBottom: 24 }
});
