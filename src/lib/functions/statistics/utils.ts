import { TimePlayed } from "./types";

/**
 * Converts milliseconds to hours and minutes
 * @param milliseconds - Time in milliseconds
 * @returns Object containing hours and minutes
 */
export const convertMillisecondsToTime = (milliseconds: number): TimePlayed => {
  const totalMinutes = Math.floor(milliseconds / (1000 * 60));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return { hours, minutes };
};

/**
 * Calculates the time duration between two timestamps in milliseconds
 * @param startTime - ISO timestamp marking the start of the period
 * @param endTime - ISO timestamp marking the end of the period
 * @returns Number of milliseconds between start and end time
 */
export const calculateTimeSpent = (
  startTime: string,
  endTime: string,
): number => {
  return new Date(endTime).getTime() - new Date(startTime).getTime();
};
