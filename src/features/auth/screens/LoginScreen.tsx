import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Image, StyleSheet, Text } from 'react-native';

import { useAppDispatch } from '../../../core/hooks';
import type { AuthStackParamList } from '../../../core/navigation/types';
import { Button } from '../../../shared/components/Button';
import { FormScreen } from '../../../shared/components/FormScreen';
import { Notice } from '../../../shared/components/Notice';
import { useTheme } from '../../../shared/theme';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import { useLoginMutation } from '../authApi';
import { FormInput } from '../components/FormInput';
import { DEMO_ACCOUNT } from '../demoAccount';
import { loginSchema, type LoginValues } from '../schemas';
import { signIn } from '../thunks';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export function LoginScreen({ navigation, route }: Props) {
  const { colors, typography } = useTheme();
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const [error, setError] = useState<string | null>(null);
  const { control, handleSubmit, setValue } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    setError(null);
    try {
      const { accessToken, id, username, firstName, lastName, email } =
        await login(values).unwrap();
      const user = { id, username, firstName, lastName, email };
      await dispatch(signIn({ token: accessToken, user }));
    } catch (caught) {
      const rejected = (caught as { status?: unknown }).status === 400;
      setError(rejected ? 'Incorrect username or password.' : getErrorMessage(caught));
    }
  });

  const signInWithDemo = () => {
    setValue('username', DEMO_ACCOUNT.username);
    setValue('password', DEMO_ACCOUNT.password);
    void onSubmit();
  };

  return (
    <FormScreen>
      <Image
        source={require('../../../../assets/logo.png')}
        style={styles.logo}
        accessibilityLabel="Passport logo"
      />
      <Text style={[typography.title, styles.center, { color: colors.text }]}>Passport</Text>
      <Text style={[typography.body, styles.center, { color: colors.textMuted }]}>
        Sign in to explore the world
      </Text>

      {route.params?.registered ? (
        <Notice
          icon="check-circle"
          title="Account created"
          message="This is a demo app, so new accounts cannot sign in yet. Tap “Try the demo account” to continue."
        />
      ) : null}

      <FormInput control={control} name="username" label="Username" />
      <FormInput
        control={control}
        name="password"
        label="Password"
        secureTextEntry
        onSubmitEditing={() => void onSubmit()}
      />

      {error ? (
        <Text
          accessibilityRole="alert"
          style={[typography.body, styles.center, { color: colors.danger }]}
        >
          {error}
        </Text>
      ) : null}

      <Button label="Sign in" icon="log-in" loading={isLoading} onPress={onSubmit} />
      <Button
        label="Try the demo account"
        variant="link"
        icon="user-check"
        onPress={signInWithDemo}
      />
      <Button
        label="Create an account"
        variant="link"
        onPress={() => navigation.navigate('Register')}
      />
    </FormScreen>
  );
}

const styles = StyleSheet.create({
  logo: { width: 96, height: 96, alignSelf: 'center' },
  center: { textAlign: 'center', alignSelf: 'center' },
});
