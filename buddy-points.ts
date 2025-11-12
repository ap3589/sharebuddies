const POINTS_KEY = 'sharebuddies_buddy_points';

export const getBuddyPoints = (): number => {
  try {
    const points = localStorage.getItem(POINTS_KEY);
    return points ? parseInt(points, 10) : 0;
  } catch {
    return 0;
  }
};

export const addBuddyPoints = (points: number): number => {
  try {
    const current = getBuddyPoints();
    const newTotal = current + points;
    localStorage.setItem(POINTS_KEY, newTotal.toString());
    return newTotal;
  } catch (error) {
    console.error('Failed to add buddy points:', error);
    return getBuddyPoints();
  }
};

export const resetBuddyPoints = (): void => {
  try {
    localStorage.setItem(POINTS_KEY, '0');
  } catch (error) {
    console.error('Failed to reset buddy points:', error);
  }
};
