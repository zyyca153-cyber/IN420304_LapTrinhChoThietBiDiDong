import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import type { Cafe } from '../types';
import { colors, radius, space } from '../theme';

interface CafeCardProps {
  cafe: Cafe;
  liked: boolean;
  onToggleLike: () => void;
  style?: StyleProp<ViewStyle>;
}

// Row layout: avatar | info (grows) | heart
export default function CafeCard({ cafe, liked, onToggleLike, style }: CafeCardProps) {
  return (
    <View style={[styles.card, style]}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{cafe.name[0]}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{cafe.name}</Text>
        <Text style={styles.address} numberOfLines={1}>{cafe.address}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>★ {cafe.rating}</Text>
        </View>
      </View>

      <Pressable onPress={onToggleLike} hitSlop={12}>
        <Text style={[styles.heart, !liked && styles.heartOff]}>{liked ? '♥' : '♡'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: radius.avatar,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
  },
  address: {
    fontSize: 13,
    color: colors.muted,
  },
  badge: {
    alignSelf: 'flex-start',
    marginTop: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.badge,
    backgroundColor: colors.badgeBg,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.amber,
  },
  heart: {
    fontSize: 22,
    color: colors.accent,
  },
  heartOff: {
    color: colors.muted,
  },
});
