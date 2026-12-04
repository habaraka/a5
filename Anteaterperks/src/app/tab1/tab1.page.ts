
import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppHeaderComponent } from '../components/app-header/app-header.component';

import {
    IonContent,
    IonCard,
    IonCardContent,
    IonProgressBar
} from '@ionic/angular';

import { Loyalty } from '../services/loyalty';
import { Restaurant } from '../models/restaurant';

@Component({
    selector: 'app-tab1',
    templateUrl: 'tab1.page.html',
    styleUrls: ['tab1.page.scss'],
    standalone: true,
    imports: [
        CommonModule,
        IonContent,
        IonCard,
        IonCardContent,
        IonProgressBar,
        AppHeaderComponent
    ]
})
export class Tab1Page {

    restaurants: Restaurant[] = [];
    totalPoints: number = 0;
    loading: boolean = true;
    errorMessage: string = '';

    constructor(private loyalty: Loyalty, private cdr: ChangeDetectorRef) {}


  async ionViewWillEnter(): Promise<void> {
      this.loading = true;
      this.errorMessage = '';

      try {
          await this.loyalty.ready();

          this.restaurants = this.loyalty.getRestaurants();
          this.totalPoints = this.loyalty.getTotalPoints();

      } catch (error) {
          this.errorMessage = 'Unable to load your points.';
          console.error(error);

      } finally {
          this.loading = false;
          this.cdr.detectChanges();
      }
  }


    getRestaurantPoints(restaurantId: string): number {
        return this.loyalty.getPoints(restaurantId);
    }

    getRewardTarget(restaurant: Restaurant): number {
        if (restaurant.rewards.length === 0) {
            return 0;
        }

        return Math.min(
            ...restaurant.rewards.map(reward => reward.rewardpoints)
        );
    }

    getPointsRemaining(restaurant: Restaurant): number {
        const points = this.getRestaurantPoints(restaurant.id);
        const target = this.getRewardTarget(restaurant);

        return Math.max(target - points, 0);
    }

    getRewardProgress(restaurant: Restaurant): number {
        const points = this.getRestaurantPoints(restaurant.id);
        const target = this.getRewardTarget(restaurant);

        if (target <= 0) {
            return 0;
        }

        return Math.min(Math.max(points / target, 0), 1);
    }
}
