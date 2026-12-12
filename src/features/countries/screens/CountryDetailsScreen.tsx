import { Feather } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect } from 'react';
import { Image, RefreshControl, ScrollView, Share, StyleSheet, Text, View } from 'react-native';

import type { DetailsParamList } from '../../../core/navigation/types';
import { IconButton } from '../../../shared/components/IconButton';
import { Loading } from '../../../shared/components/Loading';
import { StateView } from '../../../shared/components/StateView';
import { MAX_CONTENT_WIDTH, useTheme } from '../../../shared/theme';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import { InfoRow } from '../components/InfoRow';
import { useGetCountryQuery } from '../countriesApi';
import { countryLink } from '../links';
import type { CountryDetails } from '../types';

type Props = NativeStackScreenProps<DetailsParamList, 'CountryDetails'>;

function share({ name, code }: CountryDetails) {
  const url = countryLink(code);
  // A failed or cancelled share sheet needs no message.
  Share.share({ message: `Explore ${name} on Passport: ${url}` }).catch(() => {});
}

export function CountryDetailsScreen({ navigation, route }: Props) {
  const { colors, radius, spacing, typography } = useTheme();
  const { countryCode } = route.params;
  const { data, error, isLoading, isFetching, refetch } = useGetCountryQuery(countryCode);

  useEffect(() => {
    navigation.setOptions({
      title: data?.name ?? 'Country',
      headerRight: data
        ? () => (
            <View style={styles.actions}>
              <IconButton icon="share-2" label={`Share ${data.name}`} onPress={() => share(data)} />
              <FavouriteButton country={data} />
            </View>
          )
        : undefined,
    });
  }, [navigation, data]);

  if (isLoading) {
    return <Loading label="Loading country" />;
  }

  if (!data) {
    const notFound = error && 'status' in error && error.status === 404;
    return (
      <StateView
        icon={notFound ? 'map' : 'wifi-off'}
        title={notFound ? 'Country not found' : 'Could not load this country'}
        message={
          notFound ? `There is no country with code ${countryCode}.` : getErrorMessage(error)
        }
        actionLabel="Retry"
        onAction={refetch}
      />
    );
  }

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.content, { padding: spacing.md }]}
      refreshControl={
        <RefreshControl
          refreshing={isFetching}
          onRefresh={() => void refetch()}
          colors={[colors.primary]}
        />
      }
    >
      <View style={[styles.column, { gap: spacing.md }]}>
        <Image
          accessibilityLabel={`Flag of ${data.name}`}
          source={{ uri: data.flagUrl }}
          resizeMode="contain"
          style={styles.flag}
        />
        <View style={{ gap: spacing.xs }}>
          <Text style={[typography.title, { color: colors.text }]}>{data.name}</Text>
          {data.nativeName ? (
            <Text style={[typography.body, { color: colors.textMuted }]}>{data.nativeName}</Text>
          ) : null}
        </View>
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderRadius: radius.md,
              paddingHorizontal: spacing.md,
            },
          ]}
        >
          <InfoRow icon="map-pin" label="Capital" value={data.capital} />
          <InfoRow icon="globe" label="Region" value={data.subregion ?? data.region} />
          <InfoRow icon="users" label="Population" value={data.population?.toLocaleString()} />
          <InfoRow
            icon="maximize"
            label="Area"
            value={data.area ? `${data.area.toLocaleString()} km²` : null}
          />
          <InfoRow icon="message-circle" label="Languages" value={data.languages.join(', ')} />
          <InfoRow icon="dollar-sign" label="Currencies" value={data.currencies.join(', ')} />
          <InfoRow icon="clock" label="Time zones" value={data.timezones.join(', ')} />
        </View>
        {error ? (
          <View style={[styles.stale, { gap: spacing.sm }]}>
            <Feather name="wifi-off" size={16} color={colors.textMuted} />
            <Text style={[typography.caption, { color: colors.textMuted }]}>
              Could not refresh. Showing saved details.
            </Text>
          </View>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  actions: { flexDirection: 'row' },
  content: { alignItems: 'center' },
  column: { width: '100%', maxWidth: MAX_CONTENT_WIDTH },
  flag: { width: '100%', aspectRatio: 1.8 },
  card: { borderWidth: 1 },
  stale: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
});
