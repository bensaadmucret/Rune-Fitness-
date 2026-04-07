import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, SafeAreaView, TouchableOpacity, ScrollView, Platform, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Button } from '../../components/common/Button';
import { useTranslation } from '../../../node_modules/react-i18next';
import { COLORS, SPACING, TYPOGRAPHY } from '../../utils/constants';
import { useUserStore } from '../../store/userStore';

import { usePaymentSheet } from '@stripe/stripe-react-native';
import { supabase } from '../../services/supabase';

export const PaywallScreen = ({ navigation }: any) => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const { profile, setPremium } = useUserStore();
  const { initPaymentSheet, presentPaymentSheet } = usePaymentSheet();

  const fetchPaymentSheetParams = async () => {
    // Appel à la Edge Function Supabase
    const { data, error } = await supabase.functions.invoke('stripe-payment', {
      method: 'POST',
    });

    if (error || !data) {
      console.error('Error fetching payment params:', error);
      Alert.alert(t('common.error'), 'Could not initialize payment.');
      return null;
    }

    return {
      paymentIntent: data.paymentIntent,
      customerId: data.customer,
      publishableKey: data.publishableKey,
    };
  };

  const initializePaymentSheet = async () => {
    const params = await fetchPaymentSheetParams();
    if (!params) return;

    const { error } = await initPaymentSheet({
      merchantDisplayName: 'Rune Fitness',
      customerId: params.customerId,
      paymentIntentClientSecret: params.paymentIntent,
      // On pourrait configurer GooglePay/ApplePay ici
      allowsDelayedPaymentMethods: true,
      defaultBillingDetails: {
        name: profile?.full_name || '',
      }
    });

    if (error) {
      Alert.alert(t('common.error'), error.message);
    }
  };

  useEffect(() => {
    initializePaymentSheet();
  }, []);

  const subscribe = async () => {
    setLoading(true);
    const { error } = await presentPaymentSheet();

    if (error) {
      if (error.code !== 'Canceled') {
        Alert.alert(`${t('common.error')}: ${error.code}`, error.message);
      }
      setLoading(false);
    } else {
      Alert.alert(t('common.success'), "Welcome to Rune Pro!");
      // NOTE: En production, le webhook Stripe mettra à jour la DB.
      // Ici, on force l'état local pour une expérience fluide.
      setPremium(true);
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={['#000', '#111827', '#030712']}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safe}>
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="close" size={24} color="#FFF" />
          </TouchableOpacity>

          <ScrollView contentContainerStyle={styles.scrollContent}>
            <View style={styles.header}>
              <View style={styles.iconContainer}>
                <Ionicons name="diamond" size={40} color={COLORS.primary} />
              </View>
              <Text style={styles.title}>Rune Pro</Text>
              <Text style={styles.subtitle}>{t('premium.pro_subtitle')}</Text>
            </View>

            <View style={styles.featuresList}>
              <View style={styles.featureItem}>
                <View style={styles.featureIcon}>
                  <Ionicons name="sparkles" size={20} color={COLORS.primary} />
                </View>
                <View style={styles.featureTextContainer}>
                  <Text style={styles.featureTitle}>{t('premium.feature_ai')}</Text>
                  <Text style={styles.featureDesc}>{t('premium.feature_ai_desc')}</Text>
                </View>
              </View>

              <View style={styles.featureItem}>
                <View style={styles.featureIcon}>
                  <Ionicons name="calendar" size={20} color={COLORS.primary} />
                </View>
                <View style={styles.featureTextContainer}>
                  <Text style={styles.featureTitle}>{t('premium.feature_planning')}</Text>
                  <Text style={styles.featureDesc}>{t('premium.feature_planning_desc')}</Text>
                </View>
              </View>

              <View style={styles.featureItem}>
                <View style={styles.featureIcon}>
                  <Ionicons name="stats-chart" size={20} color={COLORS.primary} />
                </View>
                <View style={styles.featureTextContainer}>
                  <Text style={styles.featureTitle}>{t('premium.feature_analytics')}</Text>
                  <Text style={styles.featureDesc}>{t('premium.feature_analytics_desc')}</Text>
                </View>
              </View>

              <View style={styles.featureItem}>
                <View style={styles.featureIcon}>
                  <Ionicons name="infinite" size={20} color={COLORS.primary} />
                </View>
                <View style={styles.featureTextContainer}>
                  <Text style={styles.featureTitle}>{t('premium.feature_exclusive')}</Text>
                  <Text style={styles.featureDesc}>{t('premium.feature_exclusive_desc')}</Text>
                </View>
              </View>
            </View>

            <View style={styles.pricingSection}>
              <View style={styles.priceCard}>
                <View style={styles.bestValueBadge}>
                  <Text style={styles.bestValueText}>{t('premium.best_value')}</Text>
                </View>
                <Text style={styles.billingLabel}>{t('premium.monthly')}</Text>
                <View style={styles.priceRow}>
                  <Text style={styles.pricePrefix}>$</Text>
                  <Text style={styles.priceText}>9.99</Text>
                  <Text style={styles.priceSuffix}>/mo</Text>
                </View>
              </View>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <Button
              title={loading ? t('premium.processing') : t('premium.subscribe')}
              onPress={subscribe}
              disabled={loading}
              style={styles.subBtn}
              textStyle={styles.subBtnText}
            />
            <Text style={styles.footerLegal}>{t('premium.cancel_anytime')}</Text>
          </View>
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
  closeBtn: {
    padding: SPACING.md,
    alignSelf: 'flex-end',
    marginRight: SPACING.sm,
  },
  scrollContent: {
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxl,
  },
  header: {
    alignItems: 'center',
    marginVertical: SPACING.xl,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(204, 255, 0, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  title: {
    fontSize: TYPOGRAPHY.sizes.xxl,
    fontWeight: '900',
    color: '#FFF',
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: TYPOGRAPHY.sizes.md,
    color: COLORS.darkGray,
    textAlign: 'center',
  },
  featuresList: {
    marginVertical: SPACING.xl,
    gap: SPACING.xl,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.md,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureTextContainer: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 13,
    color: COLORS.darkGray,
    lineHeight: 18,
  },
  pricingSection: {
    marginTop: SPACING.lg,
  },
  priceCard: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 24,
    padding: SPACING.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(204, 255, 0, 0.2)',
    position: 'relative',
  },
  bestValueBadge: {
    position: 'absolute',
    top: -12,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 100,
  },
  bestValueText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#000',
  },
  billingLabel: {
    color: COLORS.darkGray,
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: SPACING.sm,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  pricePrefix: {
    fontSize: 20,
    color: '#FFF',
    fontWeight: 'bold',
    marginBottom: 6,
    marginRight: 2,
  },
  priceText: {
    fontSize: 48,
    fontWeight: '900',
    color: '#FFF',
  },
  priceSuffix: {
    fontSize: 16,
    color: COLORS.darkGray,
    marginBottom: 10,
    marginLeft: 4,
  },
  footer: {
    padding: SPACING.xl,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  subBtn: {
    width: '100%',
    paddingVertical: 18,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
  },
  subBtnText: {
    fontSize: 18,
    fontWeight: '900',
  },
  footerLegal: {
    textAlign: 'center',
    color: COLORS.darkGray,
    fontSize: 11,
    marginTop: SPACING.md,
  },
});
