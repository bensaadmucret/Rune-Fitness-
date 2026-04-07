import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { COLORS } from '../../utils/constants';

interface ProgressBarProps {
  progress: number; // 0 to 1
  color?: string;
  backgroundColor?: string;
  height?: number;
  style?: ViewStyle;
}

export const ProgressBar = ({
  progress,
  color = COLORS.primary,
  backgroundColor = COLORS.gray,
  height = 8,
  style
}: ProgressBarProps) => {
  const clampedProgress = Math.min(Math.max(progress, 0), 1);

  return (
    <View style={[styles.container, { backgroundColor, height }, style]}>
      <View style={[
        styles.bar,
        {
          backgroundColor: color,
          width: `${clampedProgress * 100}%`
        }
      ]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    borderRadius: 8,
  }
});
