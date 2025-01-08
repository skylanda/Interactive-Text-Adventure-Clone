import '@testing-library/jest-dom';

// Mock the entire firebase module first, before any imports
jest.mock('../../../../firebase', () => ({
  database: {
  }
}));

jest.mock('firebase/database', () => {
  const mockSet = jest.fn().mockResolvedValue(undefined);
  const mockGet = jest.fn().mockResolvedValue({
    exists: () => false,
    val: () => ({}),
  });
  const mockRef = jest.fn().mockReturnValue({});
  const mockChild = jest.fn();

  return {
    ref: mockRef,
    set: mockSet,
    get: mockGet,
    child: mockChild,
  };
});

// Now import everything else
import { ref, set, get, child } from 'firebase/database';
import { GameStatisticsTracker } from '../track-game-statistics';
import { database } from '../../../../firebase';
import { waitFor } from '@testing-library/react';

describe('GameStatisticsTracker', () => {
  // Mock data and setup
  const mockUserId = 'test-user-123';
  const mockDate = new Date('2024-01-01T12:00:00Z');
  
  beforeEach(() => {
    jest.clearAllMocks();
    // Mock Date.now
    jest.useFakeTimers();
    jest.setSystemTime(mockDate);
    
    // Setup default mock implementations
    (ref as jest.Mock).mockReturnValue({});
    (get as jest.Mock).mockResolvedValue({
      exists: () => false,
      val: () => ({}),
    });
    (set as jest.Mock).mockResolvedValue(undefined);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('constructor and initialization', () => {
    it('should initialize a new session', async () => {
      const tracker = new GameStatisticsTracker(mockUserId);
      
      // Wait for the set operation to complete
      await waitFor(() => {
        expect(set).toHaveBeenCalledWith(
          expect.anything(),
          expect.objectContaining({
            id: expect.any(Number),
            userId: mockUserId,
            startTime: mockDate.toISOString(),
            endTime: null,
          })
        );
      });
    }, 10000); // Increased timeout

    it('should handle existing sessions when initializing', async () => {
      (get as jest.Mock).mockResolvedValueOnce({
        exists: () => true,
        val: () => ({ 0: {}, 1: {} }), // Simulate 2 existing sessions
      });

      const tracker = new GameStatisticsTracker(mockUserId);
      
      await waitFor(() => {
        expect(set).toHaveBeenCalledWith(
          expect.anything(),
          expect.objectContaining({
            id: expect.any(Number),
          })
        );
      });
    }, 10000); // Increased timeout
  });

  describe('trackCommandUsage', () => {
    it('should track command usage with correct data', async () => {
      const tracker = new GameStatisticsTracker(mockUserId);
      
      // Wait for initialization to complete
      await waitFor(() => {
        expect(set).toHaveBeenCalled();
      });

      const commandId = 123;
      await tracker.trackCommandUsage(commandId);

      expect(ref).toHaveBeenCalledWith(database, 'command_usage');
      expect(set).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          commandId,
          sessionId: expect.any(Number),
          timestamp: expect.any(String),
        })
      );
    });
  });

  describe('endSession', () => {
    it('should update session end time', async () => {
      const tracker = new GameStatisticsTracker(mockUserId);
      
      // Wait for initialization to complete
      await waitFor(() => {
        expect(set).toHaveBeenCalled();
      });

      await tracker.endSession();

      expect(set).toHaveBeenCalledWith(
        expect.anything(),
        expect.any(String)
      );
    });
  });
});