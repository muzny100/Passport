import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Text } from 'react-native';

import type { AuthStackParamList } from '../../../core/navigation/types';
import { Button } from '../../../shared/components/Button';
import { FormScreen } from '../../../shared/components/FormScreen';
import { Notice } from '../../../shared/components/Notice';
import { useTheme } from '../../../shared/theme';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import { useRegisterMutation } from '../authApi';
import { AUTH_PHOTO } from '../authPhoto';
import { FormInput } from '../components/FormInput';
import { registerSchema, type RegisterValues } from '../schemas';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const { colors, typography } = useTheme();
  const [register, { isLoading }] = useRegisterMutation();
  const [error, setError] = useState<string | null>(null);
  const { control, handleSubmit } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    mode: 'onTouched',
    defaultValues: {
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = handleSubmit(async ({ confirmPassword, ...values }) => {
    setError(null);
    try {
      await register(values).unwrap();
      navigation.popTo('Login', { registered: true });
    } catch (caught) {
      setError(getErrorMessage(caught));
    }
  });

  return (
    <FormScreen photo={AUTH_PHOTO} edges={['bottom', 'left', 'right']}>
      <Notice
        title="Demo sign-up"
        message="Accounts made here are not saved, so please do not use a real password."
      />
      <FormInput control={control} name="firstName" label="First name" autoCapitalize="words" />
      <FormInput control={control} name="lastName" label="Last name" autoCapitalize="words" />
      <FormInput control={control} name="username" label="Username" />
      <FormInput control={control} name="email" label="Email" keyboardType="email-address" />
      <FormInput control={control} name="password" label="Password" secureTextEntry />
      <FormInput
        control={control}
        name="confirmPassword"
        label="Confirm password"
        secureTextEntry
      />

      {error ? (
        <Text accessibilityRole="alert" style={[typography.body, { color: colors.danger }]}>
          {error}
        </Text>
      ) : null}

      <Button label="Create account" icon="user-plus" loading={isLoading} onPress={onSubmit} />
    </FormScreen>
  );
}
