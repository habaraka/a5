
import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppHeaderComponent } from '../components/app-header/app-header.component';

import {
    IonContent,
    IonCard,
    IonCardContent,
    IonInput,
    IonRadio,
    IonRadioGroup,
    IonButton
} from '@ionic/angular';

import { Loyalty } from '../services/loyalty';
import { Restaurant } from '../models/restaurant';

@Component({
    selector: 'app-tab2',
    templateUrl: 'tab2.page.html',
    styleUrls: ['tab2.page.scss'],
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        IonContent,
        IonCard,
        IonCardContent,
        IonInput,
        IonRadio,
        IonRadioGroup,
        IonButton,
        AppHeaderComponent
    ]
})
export class Tab2Page {

    restaurants: Restaurant[] = [];
    selectedRestaurantId: string = '';
    purchaseAmount: number | null = null;

    successMessage: string = '';
    errorMessage: string = '';
    saving: boolean = false;
    loading: boolean = true;

    constructor(
        private loyalty: Loyalty,
        private cdr: ChangeDetectorRef
    ) {}

    async ionViewWillEnter(): Promise<void> {
        this.loading = true;
        this.errorMessage = '';

        try {
            await this.loyalty.ready();

            this.restaurants = this.loyalty.getRestaurants();

            if (!this.selectedRestaurantId && this.restaurants.length > 0) {
                this.selectedRestaurantId = this.restaurants[0].id;
            }

        } catch (error) {
            this.errorMessage = 'Unable to load restaurants.';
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

    getPointsPerDollar(): number {
        const restaurant = this.getSelectedRestaurant();

        return restaurant ? restaurant.pointsPerDollar : 0;
    }

    calculatePoints(): number {
        const amount = Number(this.purchaseAmount);

        if (!Number.isFinite(amount) || amount <= 0) {
            return 0;
        }

        return Math.floor(
            amount * this.getPointsPerDollar()
        );
    }

    isValidPurchase(): boolean {
        const amount = Number(this.purchaseAmount);

        return !!this.getSelectedRestaurant()
            && Number.isFinite(amount)
            && amount > 0;
    }

    clearMessages(): void {
        this.successMessage = '';
        this.errorMessage = '';
    }

    async savePurchase(): Promise<void> {
        this.clearMessages();

        if (!this.isValidPurchase() || this.saving) {
            return;
        }

        const amount = Number(this.purchaseAmount);
        const points = this.calculatePoints();

        this.saving = true;

        try {
            const success = await this.loyalty.logPurchase(
                this.selectedRestaurantId,
                amount
            );

            if (success) {
                this.successMessage =
                    `Purchase saved! You earned ${points} points.`;

                this.purchaseAmount = null;
            } else {
                this.errorMessage = 'Unable to save purchase.';
            }

        } catch (error) {
            this.errorMessage = 'Something went wrong.';
            console.error(error);

        } finally {
            this.saving = false;
            this.cdr.detectChanges();
        }
    }
}
