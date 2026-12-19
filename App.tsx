import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import CafeCard from './components/CafeCard';
import { colors, radius, space } from './theme';
import type { Cafe } from './types';

const CAFES: Cafe[] = [
  { id: '1', name: 'Hoa Sen Coffee', address: '12 Đường Sen', rating: 4.6 },
  { id: '2', name: 'Góc Phố', address: '34 Đường Phố', rating: 4.2 },
  { id: '3', name: 'Mộc Cà Phê', address: '5 Hẻm Mộc', rating: 4.8 },
  { id: '4', name: 'Nắng Sớm', address: '78 Đường Nắng', rating: 4.4 },
];

export default function App() {
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const { width } = useWindowDimensions();
  const wide = width >= 600;

  const toggleLike = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Cà phê gần tôi</Text>
        <View style={styles.pill}>
          <Text style={styles.pillText}>♥ {likedIds.length}</Text>
        </View>
      </View>

      <View style={styles.grid}>
        {CAFES.map((cafe) => (
          <CafeCard
            key={cafe.id}
            cafe={cafe}
            liked={likedIds.includes(cafe.id)}
            onToggleLike={() => toggleLike(cafe.id)}
            style={{ width: wide ? '48.5%' : '100%' }}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  container: {
    padding: space.lg,
    paddingTop: 64,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
    marginBottom: space.lg,
  },
  title: {
    flexShrink: 1,
    fontSize: 28,
    fontWeight: '700',
    color: colors.ink,
  },
  pill: {
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
  },
  pillText: {
    color: colors.accent,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: space.md,
  },
});
