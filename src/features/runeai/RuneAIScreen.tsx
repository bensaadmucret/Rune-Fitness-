import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SPACING, TYPOGRAPHY } from '../../utils/constants';
import { Button } from '../../components/common/Button';
import { useUserStore } from '../../store/userStore';

export const VeloAIScreen = ({ navigation }: any) => {
  const profile = useUserStore((state) => state.profile);
  const isPremium = profile?.is_premium || false;

  if (!isPremium) {
    return (
      <SafeAreaView style={styles.container}>
        <LinearGradient 
          colors={['#111827', '#1F2937', '#030712']} 
          style={styles.premiumBox}
        >
          <View style={styles.iconContainer}>
            <Ionicons name="sparkles" size={60} color={COLORS.primary} />
          </View>
          <Text style={styles.marketingTitle}>Unlock Rune-AI</Text>
          <Text style={styles.marketingSubtitle}>
            Générez vos plannings sur mesure.
            Votre personal trainer IA construit des entraînements selon vos équipements, le temps imparti et vos objectifs.
          </Text>
          <View style={styles.featureList}>
             <View style={styles.featureRow}>
               <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />
               <Text style={styles.featureText}>Smart Weekly Planning</Text>
             </View>
             <View style={styles.featureRow}>
               <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />
               <Text style={styles.featureText}>Adaptive Recovery Tracking</Text>
             </View>
             <View style={styles.featureRow}>
               <Ionicons name="checkmark-circle" size={20} color={COLORS.primary} />
               <Text style={styles.featureText}>Unlimited Premium Programs</Text>
             </View>
          </View>
          
          <Button 
            title="Upgrade to Rune Pro"
            // Assurez-vous d'avoir 'PaywallScreen' dans la stack navigation
            onPress={() => navigation?.navigate('Paywall')} 
            style={styles.proButton} 
            textStyle={styles.proButtonText}
          />
        </LinearGradient>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Rune-AI</Text>
        <Ionicons name="sparkles" size={24} color={COLORS.primary} />
      </View>
      <ScrollView contentContainerStyle={styles.chatContent}>
         <View style={styles.aiBubble}>
           <Text style={styles.aiText}>
             Bonjour ! Je suis Rune-AI. Prêt à tout casser cette semaine ? 
             Quels équipements avez-vous à disposition aujourd'hui pour votre séance ?
           </Text>
         </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  premiumBox: {
    flex: 1,
    justifyContent: 'center',
    padding: SPACING.xl,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: SPACING.xl,
    padding: SPACING.md,
    backgroundColor: 'rgba(186, 241, 37, 0.1)',
    borderRadius: 50,
  },
  marketingTitle: {
    fontSize: TYPOGRAPHY.sizes.xxl,
    fontWeight: '900',
    color: '#FFF',
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  marketingSubtitle: {
    fontSize: TYPOGRAPHY.sizes.md,
    color: '#D1D5DB',
    textAlign: 'center',
    marginBottom: SPACING.xl,
    lineHeight: 24,
  },
  featureList: {
    width: '100%',
    marginBottom: SPACING.xxl,
    gap: SPACING.md,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  featureText: {
    color: '#FFF',
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: '600',
  },
  proButton: {
    width: '100%',
    paddingVertical: 16,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  proButtonText: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: 'bold',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBackground,
  },
  headerTitle: {
    fontSize: TYPOGRAPHY.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  chatContent: {
    padding: SPACING.lg,
  },
  aiBubble: {
    backgroundColor: COLORS.cardBackground,
    padding: SPACING.lg,
    borderRadius: 20,
    borderTopLeftRadius: 4,
    maxWidth: '85%',
  },
  aiText: {
    color: COLORS.text,
    lineHeight: 20,
  }
});
