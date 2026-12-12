import { memo } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../../../shared/theme';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import type { CountrySummary } from '../types';

type Props = { country: CountrySummary; onPress: (code: string) => void };

function Card({ country, onPress }: Props) {
  const { colors, radius, spacing, typography } = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.glass,
          borderColor: colors.glassBorder,
          borderRadius: radius.lg,
          paddingRight: spacing.sm,
        },
      ]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${country.name}, ${country.region}`}
        onPress={() => onPress(country.code)}
        style={({ pressed }) => [
          styles.main,
          { gap: spacing.md, padding: spacing.md, opacity: pressed ? 0.7 : 1 },
        ]}
      >
        <Image
          source={{ uri: country.flagUrl }}
          style={[styles.flag, { borderColor: colors.border }]}
        />
        <View style={[styles.text, { gap: spacing.xs }]}>
          <Text numberOfLines={2} style={[typography.heading, { color: colors.text }]}>
            {country.name}
          </Text>
          <Text numberOfLines={1} style={[typography.caption, { color: colors.textMuted }]}>
            {country.capital ? `${country.capital} · ${country.region}` : country.region}
          </Text>
        </View>
      </Pressable>
      <FavouriteButton country={country} />
    </View>
  );
}

export const CountryCard = memo(Card);

const styles = StyleSheet.create({
  card: { flex: 1, flexDirection: 'row', alignItems: 'center', borderWidth: 1, minHeight: 80 },
  main: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  flag: { width: 72, height: 48, borderRadius: 4, borderWidth: StyleSheet.hairlineWidth },
  text: { flex: 1 },
});
