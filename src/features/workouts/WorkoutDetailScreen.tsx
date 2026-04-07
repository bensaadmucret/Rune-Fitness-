import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, Image,
  TouchableOpacity, Platform, StatusBar
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, TYPOGRAPHY } from '../../utils/constants';
import { useTranslation } from '../../../node_modules/react-i18next';
import { Button } from '../../components/common/Button';
import { getWorkoutById } from '../../utils/mockData';
import { useUserStore } from '../../store/userStore';
import { statsService } from '../../services/statsService';
import { Alert } from 'react-native';

export const WorkoutDetailScreen = ({ route, navigation }: any) => {
  const { t } = useTranslation();
  const { workoutId } = route.params;
  const workout = getWorkoutById(workoutId);
  const profile = useUserStore(state => state.profile);
  const isPremium = profile?.is_premium || false;

  if (!workout) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ color: COLORS.text, fontSize: 18 }}>{t('workout_detail.not_found')}</Text>
      </View>
    );
  }

  const handleStart = async () => {
    if (workout.isPremium && !isPremium) {
      navigation.navigate('Paywall');
      return;
    }

    const userId = useUserStore.getState().user?.id;
    if (!userId) {
      Alert.alert(t('common.error'), t('auth.login_required'));
      return;
    }

    try {
      // 1. Log workout in Supabase
      await statsService.logWorkout({
        user_id: userId,
        workout_id: workout.id,
        duration_min: parseInt(workout.duration), // "35 Min" -> 35
        calories_burned: workout.calories,
      });

      // 2. Refresh global stats
      await useUserStore.getState().refreshStats();

      // 3. Feedback
      Alert.alert(
        t('common.success'),
        t('workout_detail.logged_success'),
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    } catch (error) {
      console.error('Error logging workout:', error);
      Alert.alert(t('common.error'), t('workout_detail.log_failed'));
    }
  };

  return (
    <View style={styles.container}>
      {/* Hero Image */}
      <View style={styles.heroContainer}>
        <Image source={workout.image} style={styles.heroImage} resizeMode="cover" />
        <View style={styles.heroOverlay} />
        <TouchableOpacity style={styles.closeBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={28} color="#FFF" />
        </TouchableOpacity>
        <View style={styles.heroContent}>
          <View style={styles.levelBadge}>
            <Text style={styles.levelText}>{workout.level}</Text>
          </View>
          <Text style={styles.heroTitle}>{workout.title}</Text>
        </View>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Ionicons name="time-outline" size={22} color={COLORS.primary} />
            <Text style={styles.statValue}>{workout.duration}</Text>
            <Text style={styles.statLabel}>{t('workout_detail.duration')}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statItem}>
            <Ionicons name="flame-outline" size={22} color={COLORS.warning} />
            <Text style={styles.statValue}>{workout.calories}</Text>
            <Text style={styles.statLabel}>{t('workout_detail.calories')}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statItem}>
            <Ionicons name="barbell-outline" size={22} color={COLORS.error} />
            <Text style={styles.statValue}>{workout.exercises.length}</Text>
            <Text style={styles.statLabel}>{t('workout_detail.exercises')}</Text>
          </View>
        </View>

        {/* Description */}
        <Text style={styles.sectionTitle}>{t('workout_detail.about')}</Text>
        <Text style={styles.description}>{workout.description}</Text>

        {/* Tags */}
        <View style={styles.tagsRow}>
          {workout.tags.map((tag, i) => (
            <View key={i} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
          <View style={[styles.tag, { backgroundColor: COLORS.text }]}>
            <Text style={[styles.tagText, { color: '#FFF' }]}>{workout.type}</Text>
          </View>
        </View>

        {/* Exercise List */}
        <Text style={styles.sectionTitle}>{t('workout_detail.exercises')}</Text>
        {workout.exercises.map((ex, index) => (
          <View key={ex.id} style={styles.exerciseRow}>
            <View style={styles.exerciseNum}>
              <Text style={styles.exerciseNumText}>{index + 1}</Text>
            </View>
            <View style={styles.exerciseInfo}>
              <Text style={styles.exerciseName}>{ex.name}</Text>
              <Text style={styles.exerciseMeta}>
                {ex.sets} sets · {ex.reps} · {ex.restSec}s rest
              </Text>
            </View>
          </View>
        ))}

        {/* Premium Lock Notice */}
        {workout.isPremium && !isPremium && (
          <View style={styles.premiumNotice}>
            <Ionicons name="lock-closed" size={18} color={COLORS.warning} />
            <Text style={styles.premiumNoticeText}>
              {t('premium.requires_pro')}
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.ctaContainer}>
        <Button
          title={workout.isPremium && !isPremium ? `🔒  ${t('premium.upgrade')}` : `▶  ${t('workout_detail.start')}`}
          onPress={handleStart}
          style={styles.ctaButton}
          textStyle={styles.ctaText}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  heroContainer: {
    height: 300,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  closeBtn: {
    position: 'absolute',
    top: Platform.OS === 'android' ? (StatusBar.currentHeight || 40) + 10 : 55,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroContent: {
    position: 'absolute',
    bottom: SPACING.xl,
    left: SPACING.lg,
    right: SPACING.lg,
  },
  levelBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 100,
    marginBottom: SPACING.sm,
  },
  levelText: {
    fontWeight: 'bold',
    fontSize: 12,
    color: COLORS.text,
  },
  heroTitle: {
    fontSize: TYPOGRAPHY.sizes.xxl,
    fontWeight: '900',
    color: '#FFF',
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    padding: SPACING.lg,
    paddingBottom: 120,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.cardBackground,
    borderRadius: 20,
    padding: SPACING.lg,
    marginBottom: SPACING.xl,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: COLORS.gray,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  description: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.textSecondary,
    lineHeight: 22,
    marginBottom: SPACING.lg,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.xl,
  },
  tag: {
    backgroundColor: COLORS.gray,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 100,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
  },
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    padding: SPACING.md,
    borderRadius: 16,
    marginBottom: SPACING.sm,
  },
  exerciseNum: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: COLORS.gray,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  exerciseNumText: {
    fontWeight: 'bold',
    color: COLORS.text,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  exerciseMeta: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  premiumNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: '#FEF3C7',
    padding: SPACING.md,
    borderRadius: 12,
    marginTop: SPACING.md,
  },
  premiumNoticeText: {
    color: '#92400E',
    fontWeight: '600',
    fontSize: 13,
  },
  ctaContainer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    padding: SPACING.lg,
    paddingBottom: Platform.OS === 'ios' ? 40 : SPACING.lg,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray,
  },
  ctaButton: {
    width: '100%',
    paddingVertical: 18,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  ctaText: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: 'bold',
  },
});
