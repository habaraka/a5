import { Service } from '@angular/core';
import { Restaurant } from '../models/restaurant';
import { Transaction } from '../models/transaction';
import { RedeemedReward } from '../models/redeemed-reward';
import { restaurants } from '../data/restaurants';
import { Reward } from '../models/reward';
import { Preferences } from '@capacitor/preferences';



@Service()
export class Loyalty {

    private restaurants: Restaurant[] = restaurants;
    private transactions: Transaction[] = [];
    private redeemedRewards: RedeemedReward[] = [];
    private initialization: Promise<void>;

    constructor() {
        this.initialization = this.loadData();
    }

    async ready(): Promise<void> {
        await this.initialization;
    }

    getRestaurants(): Restaurant[] {
        return this.restaurants;
    }

    getRestaurantById(id: string): Restaurant | undefined {
        return this.restaurants.find(shop => shop.id === id);
    }

    async logPurchase(restaurantId: string, purchaseAmount: number): Promise<boolean> {

        await this.ready();

        const restaurant = this.getRestaurantById(restaurantId);

        if (!restaurant ||
            !Number.isFinite(purchaseAmount) ||
            purchaseAmount <= 0) {
            return false;
        }

        const pointsEarned = Math.floor(
            purchaseAmount * restaurant.pointsPerDollar
        );

        const transaction: Transaction = {
            id: crypto.randomUUID(),
            restaurantId: restaurantId,
            amountSpent: purchaseAmount,
            pointsEarned: pointsEarned,
            purchaseDate: new Date().toISOString()
        };

        this.transactions.push(transaction);

        await this.saveData();

        return true;
    }

    getPoints(restaurantId: string): number {
        const restaurant = this.getRestaurantById(restaurantId);

        if (!restaurant) {
            return 0;
        }

        const restaurantTransactions = this.transactions.filter(
            transaction => transaction.restaurantId === restaurantId
        );

        const earnedPoints = restaurantTransactions.reduce(
            (sum, transaction) => sum + transaction.pointsEarned, 0
        );

        const restaurantRedemptions = this.redeemedRewards.filter(
            reward => reward.restaurantId === restaurantId
        );

        const spentPoints = restaurantRedemptions.reduce(
            (sum, reward) => sum + reward.pointsSpent, 0
        );

        return earnedPoints - spentPoints;
    }

    getTotalPoints(): number {
        return this.restaurants.reduce(
            (sum, restaurant) => sum + this.getPoints(restaurant.id), 0
        );
    }

 
    async redeemReward(restaurantId: string, rewardId: string): Promise<boolean> {

        await this.ready();

        const restaurant = this.getRestaurantById(restaurantId);

        if (!restaurant) {
            return false;
        }

        const reward = restaurant.rewards.find(
            reward => reward.id === rewardId
        );

        if (!reward) {
            return false;
        }

        const availablePoints = this.getPoints(restaurantId);

        if (availablePoints < reward.rewardpoints) {
            return false;
        }

        const redeemedReward: RedeemedReward = {
            id: crypto.randomUUID(),
            restaurantId: restaurantId,
            rewardId: rewardId,
            pointsSpent: reward.rewardpoints,
            redeemedDate: new Date().toISOString(),
            used: false
        };

        this.redeemedRewards.push(redeemedReward);

        await this.saveData();

        return true;
    }


 
    async useReward(redeemedRewardId: string): Promise<boolean> {

        await this.ready();

        const redeemedReward = this.redeemedRewards.find(
            reward => reward.id === redeemedRewardId
        );

        if (!redeemedReward || redeemedReward.used) {
            return false;
        }

        redeemedReward.used = true;
        redeemedReward.usedDate = new Date().toISOString();

        await this.saveData();

        return true;
    }

    getRedeemedRewards(): RedeemedReward[] {
        return [...this.redeemedRewards];
    }
    getTransactions(): Transaction[] {
        return [...this.transactions];
    }
    getRewardById(restaurantId: string, rewardId: string): Reward | undefined {
        const restaurant = this.getRestaurantById(restaurantId);

        if (!restaurant) {
            return undefined;
        }

        return restaurant.rewards.find(
            reward => reward.id === rewardId
        );
    }
    private async saveData(): Promise<void> {
        const data = {
            transactions: this.transactions,
            redeemedRewards: this.redeemedRewards
        };

        await Preferences.set({
            key: 'anteaterperks-data',
            value: JSON.stringify(data)
        });
    }
    private async loadData(): Promise<void> {
        const { value } = await Preferences.get({
            key: 'anteaterperks-data'
        });

        if (!value) {
            return;
        }

        const data = JSON.parse(value);

        this.transactions = data.transactions ?? [];
        this.redeemedRewards = data.redeemedRewards ?? [];
    }


}
