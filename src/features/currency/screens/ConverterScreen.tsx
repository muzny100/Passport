import { useMemo, useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';

import { Button } from '../../../shared/components/Button';
import { FormScreen } from '../../../shared/components/FormScreen';
import { Loading } from '../../../shared/components/Loading';
import { StateView } from '../../../shared/components/StateView';
import { TextField } from '../../../shared/components/TextField';
import { useTheme } from '../../../shared/theme';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import { useGetCountriesQuery } from '../../countries/countriesApi';
import { CurrencyField } from '../components/CurrencyField';
import { CurrencyPicker } from '../components/CurrencyPicker';
import { buildCurrencyOptions, convert, formatAmount, parseAmount } from '../currency';
import { useGetRatesQuery } from '../ratesApi';

const MONEY_PHOTO =
  'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Euro_coins_and_banknotes_%28cropped%29.jpg/960px-Euro_coins_and_banknotes_%28cropped%29.jpg';

export function ConverterScreen() {
  const { colors, spacing, typography } = useTheme();
  const countries = useGetCountriesQuery();
  const rates = useGetRatesQuery();
  const [amountText, setAmountText] = useState('1');
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('LKR');
  const [picking, setPicking] = useState<'from' | 'to' | null>(null);

  const options = useMemo(
    () => buildCurrencyOptions(countries.data ?? [], rates.data?.rates ?? {}),
    [countries.data, rates.data],
  );
  const fromOption = options.find((option) => option.code === from);
  const toOption = options.find((option) => option.code === to);

  if (countries.isLoading || rates.isLoading) {
    return <Loading label="Loading exchange rates" />;
  }

  if (!rates.data || !fromOption || !toOption) {
    return (
      <StateView
        icon="wifi-off"
        title="Could not load exchange rates"
        message={getErrorMessage(rates.error ?? countries.error)}
        actionLabel="Retry"
        onAction={() => {
          void countries.refetch();
          void rates.refetch();
        }}
      />
    );
  }

  const amount = parseAmount(amountText);
  const table = rates.data.rates;

  return (
    <FormScreen edges={['left', 'right']} banner={MONEY_PHOTO}>
      <TextField
        label="Amount"
        value={amountText}
        onChangeText={setAmountText}
        keyboardType="decimal-pad"
        maxLength={15}
        error={amount === null ? 'Enter a number, such as 100 or 12.50' : undefined}
      />
      <CurrencyField label="From" option={fromOption} onPress={() => setPicking('from')} />
      <Button
        label="Swap"
        icon="repeat"
        variant="link"
        onPress={() => {
          setFrom(to);
          setTo(from);
        }}
      />
      <CurrencyField label="To" option={toOption} onPress={() => setPicking('to')} />

      <View accessible accessibilityLiveRegion="polite" style={{ gap: spacing.xs }}>
        <Text style={[typography.title, styles.center, { color: colors.text }]}>
          {amount === null ? '—' : `${formatAmount(convert(amount, from, to, table))} ${to}`}
        </Text>
        <Text style={[typography.caption, styles.center, { color: colors.textMuted }]}>
          1 {from} = {Number(convert(1, from, to, table).toPrecision(4))} {to}
          {'\n'}
          Updated {new Date(rates.data.updatedAt).toDateString()}
        </Text>
      </View>

      {/* The free rates service requires this credit. */}
      <Button
        label="Rates by Exchange Rate API"
        variant="link"
        onPress={() => void Linking.openURL('https://www.exchangerate-api.com')}
      />

      {picking ? (
        <CurrencyPicker
          options={options}
          onClose={() => setPicking(null)}
          onSelect={(code) => {
            (picking === 'from' ? setFrom : setTo)(code);
            setPicking(null);
          }}
        />
      ) : null}
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
});
