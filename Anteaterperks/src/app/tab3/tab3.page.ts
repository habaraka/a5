
import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppHeaderComponent } from '../components/app-header/app-header.component';

import {
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardContent,
    IonButton,
    IonSelect,
    IonSelectOption,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonProgressBar,
    IonModal,
    IonButtons
} from '@ionic/angular';

import { Loyalty } from '../services/loyalty';
import { Restaurant } from '../models/restaurant';
import { Reward } from '../models/reward';
import { RedeemedReward } from '../models/redeemed-reward';

@Component({
    selector: 'app-tab3',
    templateUrl: 'tab3.page.html',
    styleUrls: ['tab3.page.scss'],
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        IonHeader,
        IonToolbar,
        IonTitle,
        IonContent,
        IonCard,
        IonCardContent,
        IonButton,
        IonSelect,
        IonSelectOption,
        IonSegment,
        IonSegmentButton,
        IonLabel,
        IonProgressBar,
        IonModal,
        IonButtons,
        AppHeaderComponent
    ]
})
export class Tab3Page {

    restaurants: Restaurant[] = [];
    redeemedRewards: RedeemedReward[] = [];

    selectedRestaurantId: string = '';
    activeSection: string = 'browse';

    loading: boolean = true;
    redeeming: boolean = false;

    successMessage: string = '';
    errorMessage: string = '';

    voucherOpen: boolean = false;

    selectedRedemption: RedeemedReward | null = null;

    confirmingUse: boolean = false;

    usingReward: boolean = false;

    voucherError: string = '';

    constructor(
        private loyalty: Loyalty,
        private cdr: ChangeDetectorRef
    ) {}

    async ionViewWillEnter(): Promise<void> {
        this.loading = true;
        this.clearMessages();

        try {
            await this.loyalty.ready();

            this.restaurants = this.loyalty.getRestaurants();

            if (!this.selectedRestaurantId &&
                this.restaurants.length > 0) {

                this.selectedRestaurantId =
                    this.restaurants[0].id;
            }

            this.refreshRedeemedRewards();

        } catch (error) {
            this.errorMessage = 'Unable to load rewards.';
            console.error(error);

        } finally {
            this.loading = false;
            this.cdr.detectChanges();
        }
    }

    getSelectedRestaurant(): Restaurant | undefined {
        return this.loyalty.getRestaurantById(
            this.selectedRestaurantId
        );
    }

    getAvailablePoints(): number {
        return this.loyalty.getPoints(
            this.selectedRestaurantId
        );
    }

    getAvailableRewards(): Reward[] {
        return this.getSelectedRestaurant()?.rewards ?? [];
    }

    canRedeem(reward: Reward): boolean {
        return this.getAvailablePoints() >= reward.rewardpoints;
    }

    getPointsRemaining(reward: Reward): number {
        return Math.max(
            reward.rewardpoints - this.getAvailablePoints(),
            0
        );
    }

    getRewardProgress(reward: Reward): number {
        if (reward.rewardpoints <= 0) {
            return 1;
        }

        return Math.min(
            this.getAvailablePoints() / reward.rewardpoints,
            1
        );
    }

    refreshRedeemedRewards(): void {
        this.redeemedRewards = this.loyalty
            .getRedeemedRewards()
            .reverse();
    }

    getRestaurantName(restaurantId: string): string {
        return this.loyalty
            .getRestaurantById(restaurantId)?.name
            ?? 'Unknown restaurant';
    }

    getRestaurantLogo(restaurantId: string): string {
        return this.loyalty
            .getRestaurantById(restaurantId)?.logo
            ?? '';
    }

    getRewardName(redemption: RedeemedReward): string {
        return this.loyalty.getRewardById(
            redemption.restaurantId,
            redemption.rewardId
        )?.name ?? 'Reward';
    }

    clearMessages(): void {
        this.successMessage = '';
        this.errorMessage = '';
    }

    async redeem(reward: Reward): Promise<void> {
        this.clearMessages();

        if (!this.canRedeem(reward) || this.redeeming) {
            return;
        }

        this.redeeming = true;

        try {
            const success = await this.loyalty.redeemReward(
                this.selectedRestaurantId,
                reward.id
            );

            if (success) {
                this.successMessage =
                    `${reward.name} successfully redeemed!`;

                this.refreshRedeemedRewards();

            } else {
                this.errorMessage = 'Unable to redeem reward.';
            }

        } catch (error) {
            this.errorMessage = 'Something went wrong.';
            console.error(error);

        } finally {
            this.redeeming = false;
            this.cdr.detectChanges();
        }
    }
    openVoucher(redemption: RedeemedReward): void {
        this.selectedRedemption = redemption;
        this.confirmingUse = false;
        this.voucherError = '';
        this.voucherOpen = true;
    }

  closeVoucher(): void {
      this.voucherOpen = false;
  }

  onVoucherDismiss(): void {
      this.voucherOpen = false;
      this.selectedRedemption = null;
      this.confirmingUse = false;
      this.voucherError = '';
  }
  requestUseReward(): void {
      if (!this.selectedRedemption ||
          this.selectedRedemption.used ||
          this.usingReward) {
          return;
      }

      this.confirmingUse = true;
  }

  cancelUseReward(): void {
      this.confirmingUse = false;
  }
async confirmUseReward(): Promise<void> {

    if (!this.selectedRedemption ||
        this.selectedRedemption.used ||
        this.usingReward ||
        !this.confirmingUse) {
        return;
    }

    const redemptionId = this.selectedRedemption.id;

    this.usingReward = true;
    this.voucherError = '';

    try {

        const success = await this.loyalty.useReward(
            redemptionId
        );

        if (success) {

            this.refreshRedeemedRewards();

            this.selectedRedemption =
                this.redeemedRewards.find(
                    reward => reward.id === redemptionId
                ) ?? null;

            this.confirmingUse = false;

        } else {

            this.voucherError =
                'Unable to use this reward.';
        }

    } catch (error) {

        this.voucherError = 'Something went wrong.';
        console.error(error);

    } finally {

        this.usingReward = false;
        this.cdr.detectChanges();
    }
  }
}
