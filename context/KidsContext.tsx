import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// ============================================================================
// Types & Interfaces
// ============================================================================

export interface Category {
  id: string;
  label: string;
  icon: string;
}

export interface PointsMap {
  [categoryId: string]: number;
}

export interface Reward {
  id: string;
  name: string;
  cost: number;
  icon?: string;
}

export interface RedeemedReward extends Reward {
  redeemedAt: number;
}

export interface Kid {
  id: string;
  name: string;
  avatarColor: string;
  points: PointsMap;
  rewards: RedeemedReward[];
}

export interface NewKidInput {
  name: string;
  avatarColor?: string;
}

interface KidsContextValue {
  kids: Kid[];
  categories: Category[];
  addKid: (kid: NewKidInput) => Kid;
  updateKid: (updated: Kid) => void;
  addPoints: (kidId: string, categoryId: string, amount?: number) => void;
  redeemReward: (kidId: string, reward: Reward) => void;
  totalPoints: (kid: Kid) => number;
}

interface KidsProviderProps {
  children: ReactNode;
}

// ============================================================================
// Constants
// ============================================================================

const STORAGE_KEY = "KIDS_DATA_V1";

const sampleCategories: Category[] = [
  { id: "listening", label: "Listening", icon: "👂" },
  { id: "cleaning", label: "Cleaning", icon: "🧹" },
  { id: "studying", label: "Studying", icon: "📚" },
];

// ============================================================================
// Context
// ============================================================================

const KidsContext = createContext<KidsContextValue | undefined>(undefined);

// Add display name for better debugging
KidsContext.displayName = "KidsContext";

// ============================================================================
// Custom Hook
// ============================================================================

export function useKids(): KidsContextValue {
  const context = useContext(KidsContext);
  if (!context) {
    throw new Error("useKids must be used within a KidsProvider");
  }
  return context;
}

// ============================================================================
// Provider Component
// ============================================================================

export function KidsProvider({ children }: KidsProviderProps) {
  const [kids, setKids] = useState<Kid[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load data on mount
  useEffect(() => {
    loadData();
  }, []);

  // Save data whenever kids change (but only after initial load)
  useEffect(() => {
    if (isInitialized) {
      saveData();
    }
  }, [kids, isInitialized]);

  // ============================================================================
  // Storage Functions
  // ============================================================================

  async function loadData(): Promise<void> {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsedData = JSON.parse(raw) as Kid[];
        setKids(parsedData);
      }
    } catch (error) {
      console.warn("Failed to load kids data:", error);
    } finally {
      setIsInitialized(true);
    }
  }

  async function saveData(): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(kids));
    } catch (error) {
      console.warn("Failed to save kids data:", error);
    }
  }

  // ============================================================================
  // Kid Management Functions
  // ============================================================================

  function addKid(kidInput: NewKidInput): Kid {
    const initialPoints: PointsMap = sampleCategories.reduce(
      (acc, category) => ({
        ...acc,
        [category.id]: 0,
      }),
      {}
    );

    const newKid: Kid = {
      id: Date.now().toString(),
      name: kidInput.name,
      avatarColor: kidInput.avatarColor || "#FFD54F",
      points: initialPoints,
      rewards: [],
    };

    setKids((prevKids) => [newKid, ...prevKids]);
    return newKid;
  }

  function updateKid(updated: Kid): void {
    setKids((prevKids) =>
      prevKids.map((kid) => (kid.id === updated.id ? updated : kid))
    );
  }

  function deleteKid(kidId: string): void {
    setKids((prevKids) => prevKids.filter((kid) => kid.id !== kidId));
  }

  // ============================================================================
  // Points Management Functions
  // ============================================================================

  function addPoints(
    kidId: string,
    categoryId: string,
    amount: number = 1
  ): void {
    setKids((prevKids) =>
      prevKids.map((kid) => {
        if (kid.id !== kidId) return kid;

        return {
          ...kid,
          points: {
            ...kid.points,
            [categoryId]: (kid.points[categoryId] || 0) + amount,
          },
        };
      })
    );
  }

  function totalPoints(kid: Kid): number {
    return Object.values(kid.points || {}).reduce(
      (total, points) => total + points,
      0
    );
  }

  // ============================================================================
  // Reward Management Functions
  // ============================================================================

  function redeemReward(kidId: string, reward: Reward): void {
    setKids((prevKids) =>
      prevKids.map((kid) => {
        if (kid.id !== kidId) return kid;

        const total = totalPoints(kid);

        // Check if kid has enough points
        if (total < reward.cost) {
          console.warn(
            `Not enough points to redeem reward. Need: ${reward.cost}, Have: ${total}`
          );
          return kid;
        }

        // Deduct points proportionally from categories
        const newPoints = deductPointsProportionally(kid.points, reward.cost);

        // Add redeemed reward to history
        const redeemedReward: RedeemedReward = {
          ...reward,
          redeemedAt: Date.now(),
        };

        return {
          ...kid,
          points: newPoints,
          rewards: [...kid.rewards, redeemedReward],
        };
      })
    );
  }

  function deductPointsProportionally(
    currentPoints: PointsMap,
    cost: number
  ): PointsMap {
    let remaining = cost;
    const newPoints = { ...currentPoints };
    const categoryIds = Object.keys(newPoints);

    // Simple greedy approach: deduct from categories with points until cost is met
    for (let i = 0; i < categoryIds.length && remaining > 0; i++) {
      const categoryId = categoryIds[i];
      const available = newPoints[categoryId];
      const toDeduct = Math.min(available, remaining);

      newPoints[categoryId] -= toDeduct;
      remaining -= toDeduct;
    }

    return newPoints;
  }

  // ============================================================================
  // Context Value
  // ============================================================================

  const contextValue: KidsContextValue = {
    kids,
    categories: sampleCategories,
    addKid,
    updateKid,
    addPoints,
    redeemReward,
    totalPoints,
  };

  return (
    <KidsContext.Provider value={contextValue}>{children}</KidsContext.Provider>
  );
}
