import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, Image,
  TouchableOpacity, Platform, StatusBar
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SPACING, TYPOGRAPHY } from '../../utils/constants';
import { useTranslation } from '../../../node_modules/react-i18next';
import { MOCK_CATEGORIES, getWorkoutsByCategory, Workout } from '../../utils/mockData';

export const CategoryDetailScreen = ({ route, navigation }: any) => {
  const { t } = useTranslation();
  const { categoryId } = route.params;
  const category = MOCK_CATEGORIES.find(c => c.id === categoryId);
  const workouts = getWorkoutsByCategory(categoryId);

  if (!category) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ color: COLORS.text, fontSize: 18 }}>{t('tabs.category_not_found')}</Text>
      </View>
    );
  }

  const handleWorkoutPress = (workout: Workout) => {
    navigation.navigate('WorkoutDetail', { workoutId: workout.id });
  };

  return (
    <View style={styles.container}>
      {/* Hero Header */}
      <LinearGradient
        colors={category.gradient}
        style={styles.hero}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Ionicons name={category.icon as any} size={54} color="rgba(255,255,255,0.3)" style={styles.bgIcon} />
        <Text style={styles.heroTitle}>{category.title.replace('\n', ' ')}</Text>
        <Text style={styles.heroSubtitle}>{category.count}</Text>
      </LinearGradient>

      {/* Workout List */}
      <ScrollView contentContainerStyle={styles.list}>
        <Text style={styles.sectionTitle}>
          {workouts.length} {t('tabs.workouts_available')}
        </Text>

        {workouts.map((workout) => (
          <TouchableOpacity
            key={workout.id}
            style={styles.card}
            activeOpacity={0.85}
            onPress={() => handleWorkoutPress(workout)}
          >
            <Image source={workout.image} style={styles.cardImage} resizeMode="cover" />
            <View style={styles.cardBody}>
              <View style={styles.cardHeader}>
                <View style={[styles.typeBadge, { backgroundColor: workout.isPremium ? COLORS.warning : COLORS.primary }]}>
                  <Text style={styles.typeText}>
                    {workout.isPremium ? `⭐ ${t('tabs.pro_badge')}` : workout.type}
                  </Text>
                </View>
                <Text style={styles.duration}>{workout.duration}</Text>
              </View>
              <Text style={styles.cardTitle}>{workout.title}</Text>
              <Text style={styles.cardDesc} numberOfLines={2}>{workout.description}</Text>
              <View style={styles.cardFooter}>
                <View style={styles.footerItem}>
                  <Ionicons name="flame-outline" size={14} color={COLORS.textSecondary} />
                  <Text style={styles.footerText}>{workout.calories} kcal</Text>
                </View>
                <View style={styles.footerItem}>
                  <Ionicons name="barbell-outline" size={14} color={COLORS.textSecondary} />
                  <Text style={styles.footerText}>{workout.exercises.length} {t('workout_detail.exercises').toLowerCase()}</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  hero: {
    paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight || 40) + 16 : 60,
    paddingBottom: SPACING.xl,
    paddingHorizontal: SPACING.lg,
    position: 'relative',
    overflow: 'hidden',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  bgIcon: {
    position: 'absolute',
    right: 20,
    top: 30,
  },
  heroTitle: {
    fontSize: TYPOGRAPHY.sizes.xxl,
    fontWeight: '900',
    color: '#FFF',
    marginBottom: SPACING.xs,
  },
  heroSubtitle: {
    fontSize: TYPOGRAPHY.sizes.sm,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.8)',
    letterSpacing: 1,
  },
  list: {
    padding: SPACING.lg,
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
    marginBottom: SPACING.lg,
  },
  card: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: SPACING.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardImage: {
    width: '100%',
    height: 160,
  },
  cardBody: {
    padding: SPACING.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  typeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 100,
  },
  typeText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  duration: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  cardTitle: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  cardDesc: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: SPACING.md,
  },
  cardFooter: {
    flexDirection: 'row',
    gap: SPACING.lg,
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  footerText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
});
