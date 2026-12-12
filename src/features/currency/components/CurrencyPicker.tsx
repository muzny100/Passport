import { useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '../../../shared/components/Button';
import { SearchBar } from '../../../shared/components/SearchBar';
import { StateView } from '../../../shared/components/StateView';
import { MIN_TOUCH, useTheme } from '../../../shared/theme';
import { searchCurrencies, type CurrencyOption } from '../currency';

type Props = {
  options: CurrencyOption[];
  onSelect: (code: string) => void;
  onClose: () => void;
};

/** Full-screen list of currencies, searchable by country, name or code. */
export function CurrencyPicker({ options, onSelect, onClose }: Props) {
  const { colors, spacing, typography } = useTheme();
  const [search, setSearch] = useState('');
  const matches = searchCurrencies(options, search);

  return (
    <Modal animationType="slide" onRequestClose={onClose}>
      <SafeAreaProvider>
        <SafeAreaView style={[styles.fill, { backgroundColor: colors.background }]}>
          <View style={{ gap: spacing.sm, padding: spacing.md }}>
            <SearchBar value={search} onChangeText={setSearch} placeholder="Country or currency" />
          </View>
          <FlatList
            data={matches}
            keyExtractor={(option) => option.code}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <Pressable
                accessibilityRole="button"
                onPress={() => onSelect(item.code)}
                style={[
                  styles.row,
                  { borderColor: colors.border, gap: spacing.xs, padding: spacing.md },
                ]}
              >
                <Text style={[typography.body, { color: colors.text }]}>
                  {item.code} · {item.name}
                </Text>
                <Text numberOfLines={1} style={[typography.caption, { color: colors.textMuted }]}>
                  {item.countries.join(', ')}
                </Text>
              </Pressable>
            )}
            ListEmptyComponent={
              <StateView
                icon="search"
                title="No currency found"
                message="Try a country name, such as Sri Lanka."
              />
            }
          />
          <Button label="Cancel" variant="link" onPress={onClose} />
        </SafeAreaView>
      </SafeAreaProvider>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  list: { flexGrow: 1 },
  row: { borderBottomWidth: StyleSheet.hairlineWidth, minHeight: MIN_TOUCH },
});
