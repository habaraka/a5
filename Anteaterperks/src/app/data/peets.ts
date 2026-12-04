
import { Restaurant } from '../models/restaurant';

export const peets: Restaurant = {
    id: 'peets',
    name: "Peet's Coffee",
    logo: 'assets/logos/peets.png',
    pointsPerDollar: 8,

    rewards: [
        {
            id: 'coffee',
            name: 'Free Coffee',
            description: 'Enjoy a free brewed coffee.',
            rewardpoints: 200,
            image: 'assets/images/coffee.png'
        },
        {
            id: 'pastry',
            name: 'Free Pastry',
            description: 'Enjoy a free pastry of your choice.',
            rewardpoints: 350,
            image: 'assets/images/pastry.png'
        },
        {
            id: 'specialty-drink',
            name: 'Free Specialty Drink',
            description: 'Enjoy a free specialty drink.',
            rewardpoints: 500,
            image: 'assets/images/specialty-drink.png'
        }
    ]
};
