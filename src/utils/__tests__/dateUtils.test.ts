import { generateCurrentWeek, formatDateDB } from '../dateUtils';
import i18next from 'i18next';

// Mock i18next
jest.mock('i18next', () => ({
  language: 'en',
}));

describe('dateUtils', () => {
  describe('generateCurrentWeek', () => {
    it('should generate 7 days starting from Monday', () => {
      const date = new Date('2024-10-06T12:00:00Z'); // Sunday
      const week = generateCurrentWeek(date);
      
      expect(week).toHaveLength(7);
      // Monday should be 2024-09-30
      expect(formatDateDB(week[0].fullDate)).toBe('2024-09-30');
      // Sunday should be 2024-10-06
      expect(formatDateDB(week[6].fullDate)).toBe('2024-10-06');
    });

    it('should mark the selected date as active', () => {
      const date = new Date('2024-10-06T12:00:00Z');
      const week = generateCurrentWeek(date);
      
      const activeDay = week.find(d => d.active);
      expect(activeDay?.num).toBe('06');
    });
  });

  describe('formatDateDB', () => {
    it('should format date for database', () => {
      const date = new Date('2024-10-06T12:00:00Z');
      expect(formatDateDB(date)).toBe('2024-10-06');
    });
  });
});
