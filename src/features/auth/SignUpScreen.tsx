import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput,
  TouchableOpacity, SafeAreaView, KeyboardAvoidingView,
  Platform, Alert, ScrollView
} from 'react-native';
import { useTranslation } from '../../../node_modules/react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { supabase } from '../../services/supabase';
import { COLORS, SPACING, TYPOGRAPHY } from '../../utils/constants';
import { Button } from '../../components/common/Button';

export const SignUpScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSignUp = async () => {
    if (!email || !password || !fullName) {
      Alert.alert(t('common.error'), 'Please fill in all fields');
      return;
    }

    setLoading(true);
    const {
      data: { session },
      error
    } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          avatar_url: `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=CCFF00&color=000`,
        },
      },
    });

    if (error) {
      Alert.alert('Registration Failed', error.message);
      setLoading(false);
      return;
    }

    if (!session) {
      Alert.alert('Verify Email', 'Please check your email to confirm your registration.');
      navigation.navigate('Login');
    }

    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#000', '#111827']}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safe}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="chevron-back" size={24} color="#FFF" />
          </TouchableOpacity>

          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1 }}
          >
            <ScrollView contentContainerStyle={styles.content}>
              <View style={styles.header}>
                <Text style={styles.title}>{t('auth.signup')}</Text>
                <Text style={styles.subtitle}>{t('auth.join_today')}</Text>
              </View>

              <View style={styles.form}>
                {/* Full Name */}
                <View style={styles.inputContainer}>
                  <View style={styles.iconBox}>
                    <Ionicons name="person-outline" size={20} color={COLORS.darkGray} />
                  </View>
                  <TextInput
                    style={styles.input}
                    placeholder={t('auth.fullname')}
                    placeholderTextColor={COLORS.darkGray}
                    value={fullName}
                    onChangeText={setFullName}
                  />
                </View>

                {/* Email */}
                <View style={styles.inputContainer}>
                  <View style={styles.iconBox}>
                    <Ionicons name="mail-outline" size={20} color={COLORS.darkGray} />
                  </View>
                  <TextInput
                    style={styles.input}
                    placeholder={t('auth.email')}
                    placeholderTextColor={COLORS.darkGray}
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                  />
                </View>

                {/* Password */}
                <View style={styles.inputContainer}>
                  <View style={styles.iconBox}>
                    <Ionicons name="lock-closed-outline" size={20} color={COLORS.darkGray} />
                  </View>
                  <TextInput
                    style={styles.input}
                    placeholder={t('auth.password')}
                    placeholderTextColor={COLORS.darkGray}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                  />
                  <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                    <Ionicons
                      name={showPassword ? "eye-off-outline" : "eye-outline"}
                      size={20}
                      color={COLORS.darkGray}
                    />
                  </TouchableOpacity>
                </View>

                <View style={styles.termsContainer}>
                  <Text style={styles.termsText}>
                    {t('auth.agree_text')}{' '}
                    <Text style={styles.termsLink}>{t('auth.terms')}</Text> {t('common.and')}{' '}
                    <Text style={styles.termsLink}>{t('auth.privacy')}</Text>
                  </Text>
                </View>

                <Button
                  title={loading ? t('auth.creating_account') : t('auth.signup')}
                  onPress={handleSignUp}
                  disabled={loading}
                  style={styles.signUpBtn}
                />

                <View style={styles.footer}>
                  <Text style={styles.footerText}>{t('auth.has_account')} </Text>
                  <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                    <Text style={styles.loginLink}>{t('auth.login')}</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },
  backBtn: {
    padding: SPACING.md,
    marginTop: Platform.OS === 'android' ? 10 : 0,
  },
  content: {
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xl,
  },
  header: {
    marginBottom: SPACING.xxl,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFF',
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.darkGray,
  },
  form: {
    gap: SPACING.md,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 16,
    paddingHorizontal: SPACING.md,
    height: 60,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  iconBox: {
    marginRight: SPACING.sm,
  },
  input: {
    flex: 1,
    color: '#FFF',
    fontSize: 16,
  },
  termsContainer: {
    marginVertical: SPACING.xs,
  },
  termsText: {
    color: COLORS.darkGray,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
  },
  termsLink: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  signUpBtn: {
    width: '100%',
    height: 60,
    marginTop: SPACING.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: SPACING.xl,
  },
  footerText: {
    color: COLORS.darkGray,
    fontSize: 15,
  },
  loginLink: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: 'bold',
  },
});
