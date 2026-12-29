
import chickenBiryani from '../assets/images/food/chicken-biryani.jpg';
import vegBiryani from '../assets/images/food/veg-biryani.jpg';
import parotta from '../assets/images/food/parotta.jpg';
import eggParotta from '../assets/images/food/egg-parotta.jpg';
import vegFriedRice from '../assets/images/food/veg-fried-rice.jpg';
import chickenFriedRice from '../assets/images/food/chicken-fried-rice.png';
import chicken65 from '../assets/images/food/chicken-65.jpg';
import samosa from '../assets/images/food/samosa.jpg';

const foodItems = [
    {
        id: 1,
        name: 'Chicken Biryani',
        price: 150,
        category: 'Biryani',
        type: 'Non-Veg',
        image: chickenBiryani,
        available: true
    },
    {
        id: 2,
        name: 'Veg Biryani',
        price: 100,
        category: 'Biryani',
        type: 'Veg',
        image: vegBiryani,
        available: true
    },
    {
        id: 3,
        name: 'Parotta',
        price: 20,
        category: 'Parotta',
        type: 'Veg',
        image: parotta,
        available: true
    },
    {
        id: 4,
        name: 'Egg Kothu Parotta',
        price: 60,
        category: 'Parotta',
        type: 'Non-Veg',
        image: eggParotta,
        available: true
    },
    {
        id: 5,
        name: 'Veg Fried Rice',
        price: 90,
        category: 'Rice',
        type: 'Veg',
        image: vegFriedRice,
        available: true
    },
    {
        id: 6,
        name: 'Chicken Fried Rice',
        price: 120,
        category: 'Rice',
        type: 'Non-Veg',
        image: chickenFriedRice,
        available: true
    },
    {
        id: 7,
        name: 'Chicken 65',
        price: 120,
        category: 'Snacks',
        type: 'Non-Veg',
        image: chicken65,
        available: true
    },
    {
        id: 8,
        name: 'Samosa',
        price: 15,
        category: 'Snacks',
        type: 'Veg',
        image: samosa,
        available: true
    }
];

export default foodItems;
