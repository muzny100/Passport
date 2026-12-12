import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useDeferredValue, useMemo, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet, useWindowDimensions, View } from 'react-native';

import type { HomeStackParamList } from '../../../core/navigation/types';
import { Loading } from '../../../shared/components/Loading';
import { GlassBackground } from '../../../shared/components/GlassBackground';
import { SearchBar } from '../../../shared/components/SearchBar';
import { StateView } from '../../../shared/components/StateView';
import { useTheme } from '../../../shared/theme';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import { CountryCard } from '../components/CountryCard';
import { useGetCountriesQuery } from '../countriesApi';
import { filterCountries } from '../mappers';

type Props = NativeStackScreenProps<HomeStackParamList, 'Countries'>;

/** Wide screens (tablets, landscape) show two cards per row. */
const TWO_COLUMN_WIDTH = 600;

export function HomeScreen({ navigation }: Props) {
  const { colors, spacing } = useTheme();
  const columns = useWindowDimensions().width >= TWO_COLUMN_WIDTH ? 2 : 1;
  const { data, error, isLoading, isFetching, refetch } = useGetCountriesQuery();
  const [search, setSearch] = useState('');
  // Keeps typing smooth while the list catches up.
  const deferredSearch = useDeferredValue(search);
  const countries = useMemo(
    () => filterCountries(data ?? [], deferredSearch),
    [data, deferredSearch],
  );
  const openDetails = useCallback(
    (countryCode: string) => navigation.navigate('CountryDetails', { countryCode }),
    [navigation],
  );

  if (isLoading) {
    return <Loading label="Loading countries" />;
  }

  // If a refresh fails but we already have data, keep showing the list.
  if (error && !data) {
    return (
      <StateView
        icon="wifi-off"
        title="Could not load countries"
        message={getErrorMessage(error)}
        actionLabel="Retry"
        onAction={refetch}
      />
    );
  }

  return (
    <GlassBackground>
      <View style={{ padding: spacing.md, paddingBottom: spacing.sm }}>
        <SearchBar
          glass
          value={search}
          onChangeText={setSearch}
          placeholder="Search by country or capital"
        />
      </View>
      <FlatList
        key={columns}
        data={countries}
        numColumns={columns}
        keyExtractor={(country) => country.code}
        renderItem={({ item }) => <CountryCard country={item} onPress={openDetails} />}
        columnWrapperStyle={columns > 1 ? { gap: spacing.sm } : undefined}
        contentContainerStyle={[
          styles.list,
          { gap: spacing.sm, padding: spacing.md, paddingTop: spacing.sm },
        ]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        refreshControl={
          <RefreshControl
            refreshing={isFetching}
            onRefresh={() => void refetch()}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        ListEmptyComponent={
          <StateView
            icon="search"
            title="No countries found"
            message={
              deferredSearch
                ? `Nothing matches “${deferredSearch.trim()}”.`
                : 'Pull down to refresh.'
            }
          />
        }
      />
    </GlassBackground>
  );
}

const styles = StyleSheet.create({
  list: { flexGrow: 1 },
});
