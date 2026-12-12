import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback } from 'react';
import { FlatList, StyleSheet } from 'react-native';

import { useAppSelector } from '../../../core/hooks';
import type { FavouritesStackParamList } from '../../../core/navigation/types';
import { StateView } from '../../../shared/components/StateView';
import { MAX_CONTENT_WIDTH, useTheme } from '../../../shared/theme';
import { CountryCard } from '../../countries/components/CountryCard';

type Props = NativeStackScreenProps<FavouritesStackParamList, 'FavouritesList'>;

export function FavouritesScreen({ navigation }: Props) {
  const { colors, spacing } = useTheme();
  const favourites = useAppSelector((state) => state.favourites.items);
  const openDetails = useCallback(
    (countryCode: string) => navigation.navigate('CountryDetails', { countryCode }),
    [navigation],
  );

  return (
    <FlatList
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.list, { gap: spacing.sm, padding: spacing.md }]}
      data={favourites}
      keyExtractor={(country) => country.code}
      renderItem={({ item }) => <CountryCard country={item} onPress={openDetails} />}
      ListEmptyComponent={
        <StateView
          icon="heart"
          title="No favourites yet"
          message="Tap the heart on a country to save it here."
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  list: { flexGrow: 1, width: '100%', maxWidth: MAX_CONTENT_WIDTH, alignSelf: 'center' },
});
