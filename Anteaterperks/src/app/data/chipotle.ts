
import { Restaurant } from '../models/restaurant';

export const chipotle: Restaurant = {
    id: 'chipotle',
    name: 'Chipotle',
    logo: 'assets/logos/chipotle.png',
    pointsPerDollar: 10,

    rewards: [
        {
            id: 'chips',
            name: 'Free Chips',
            description: 'Enjoy a free bag of tortilla chips.',
            rewardpoints: 300,
            image: 'assets/images/chips.png'
        },
        {
            id: 'guacamole',
            name: 'Free Guacamole',
            description: 'Enjoy a free side of guacamole.',
            rewardpoints: 500,
            image: 'assets/images/guacamole.png'
        },
        {
            id: 'entree',
            name: 'Free Entree',
            description: 'Enjoy a free entree of your choice.',
            rewardpoints: 1000,
            image: 'assets/images/entree.png'
        }
    ]
};
