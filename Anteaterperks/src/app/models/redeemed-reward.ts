export interface RedeemedReward {
id: string;
restaurantId: string;
rewardId: string;
pointsSpent: number;
redeemedDate: string;
used: boolean;
usedDate?: string;
}