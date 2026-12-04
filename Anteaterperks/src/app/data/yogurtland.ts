
import { Restaurant } from '../models/restaurant';

export const yogurtland: Restaurant = {
    id: 'yogurtland',
    name: 'Yogurtland',
    logo: 'assets/logos/yogurtland.png',
    pointsPerDollar: 5,

    rewards: [
        {
            id: 'topping',
            name: 'Free Topping',
            description: 'Enjoy a free topping of your choice.',
            rewardpoints: 100,
            image: 'assets/images/topping.png'
        },
        {
            id: 'small-yogurt',
            name: 'Free Small Frozen Yogurt',
            description: 'Enjoy a free small frozen yogurt.',
            rewardpoints: 250,
            image: 'assets/images/small-yogurt.png'
        },
        {
            id: 'large-yogurt',
            name: 'Free Large Frozen Yogurt',
            description: 'Enjoy a free large frozen yogurt.',
            rewardpoints: 500,
            image: 'assets/images/large-yogurt.png'
        }
    ]
};
