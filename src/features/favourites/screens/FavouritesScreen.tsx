import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

import { useAppSelector } from '../../../core/hooks';
import type { FavouritesStackParamList } from '../../../core/navigation/types';
import { GlassBackground } from '../../../shared/components/GlassBackground';
import { SearchBar } from '../../../shared/components/SearchBar';
import { StateView } from '../../../shared/components/StateView';
import { MAX_CONTENT_WIDTH, useTheme } from '../../../shared/theme';
import { CountryCard } from '../../countries/components/CountryCard';
import { filterCountries } from '../../countries/mappers';

type Props = NativeStackScreenProps<FavouritesStackParamList, 'FavouritesList'>;

export function FavouritesScreen({ navigation }: Props) {
  const { spacing } = useTheme();
  const favourites = useAppSelector((state) => state.favourites.items);
  const openDetails = useCallback(
    (countryCode: string) => navigation.navigate('CountryDetails', { countryCode }),
    [navigation],
  );

  const [search, setSearch] = useState('');

  if (favourites.length === 0) {
    return (
      <GlassBackground>
        <StateView
          icon="heart"
          title="No favourites yet"
          message="Tap the heart on a country to save it here."
        />
      </GlassBackground>
    );
  }

  return (
    <GlassBackground>
      <View style={[styles.column, { padding: spacing.md, paddingBottom: spacing.sm }]}>
        <SearchBar
          glass
          value={search}
          onChangeText={setSearch}
          placeholder="Search your favourites"
        />
      </View>
      <FlatList
        contentContainerStyle={[
          styles.list,
          styles.column,
          { gap: spacing.sm, padding: spacing.md, paddingTop: spacing.sm },
        ]}
        data={filterCountries(favourites, search)}
        keyExtractor={(country) => country.code}
        renderItem={({ item }) => <CountryCard country={item} onPress={openDetails} />}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        ListEmptyComponent={
          <StateView
            icon="search"
            title="No matches"
            message={`None of your favourites match “${search.trim()}”.`}
          />
        }
      />
    </GlassBackground>
  );
}

const styles = StyleSheet.create({
  list: { flexGrow: 1 },
  column: { width: '100%', maxWidth: MAX_CONTENT_WIDTH, alignSelf: 'center' },
});
