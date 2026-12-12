import { Image } from 'expo-image';
import { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { photoSource } from '../../../shared/photos';
import { MIN_TOUCH, useTheme } from '../../../shared/theme';
import type { Place } from '../places';

const HEIGHT = 320;

/** Swipeable photos that fade into the page below them. */
export function PlacesHero({ places }: { places: Place[] }) {
  const { colors, spacing, typography } = useTheme();
  const [width, setWidth] = useState(0);
  const [page, setPage] = useState(0);

  return (
    <View
      style={[styles.hero, { backgroundColor: colors.border }]}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
    >
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event) =>
          setPage(Math.round(event.nativeEvent.contentOffset.x / (width || 1)))
        }
      >
        {places.map((place) => (
          <Image
            key={place.url}
            accessibilityLabel={place.name}
            source={photoSource(place.url)}
            style={{ width, height: HEIGHT }}
          />
        ))}
      </ScrollView>
      <View
        pointerEvents="none"
        style={[
          styles.fade,
          {
            experimental_backgroundImage: `linear-gradient(to bottom, ${colors.background}00 0%, ${colors.background}B3 55%, ${colors.background} 100%)`,
          },
        ]}
      />
      <View style={[styles.caption, { paddingHorizontal: spacing.md }]}>
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={`About ${places[page]?.name} on Wikipedia`}
          onPress={() => void Linking.openURL(places[page].page)}
          style={styles.link}
        >
          <Text numberOfLines={1} style={[typography.label, { color: colors.text }]}>
            {places[page]?.name}
          </Text>
          <Text style={[typography.caption, { color: colors.textMuted }]}>Photo: Wikipedia</Text>
        </Pressable>
        <View style={[styles.dots, { gap: spacing.xs }]}>
          {places.length > 1
            ? places.map((place, index) => (
                <View
                  key={place.url}
                  style={[
                    styles.dot,
                    { backgroundColor: index === page ? colors.primary : colors.textMuted },
                    index === page && styles.activeDot,
                  ]}
                />
              ))
            : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { width: '100%', height: HEIGHT },
  fade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 140 },
  caption: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
  },
  link: { flex: 1, minHeight: MIN_TOUCH, justifyContent: 'center' },
  dots: { flexDirection: 'row' },
  dot: { width: 8, height: 8, borderRadius: 4 },
  activeDot: { width: 20 },
});
