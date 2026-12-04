import { Reward } from './reward';

export interface Restaurant {
    id: string;
    name: string;
    logo: string;
    pointsPerDollar: number;
    rewards: Reward[];
}