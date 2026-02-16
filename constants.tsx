
import { NutrientData, Citation } from './types';

export const NUTRIENTS: NutrientData[] = [
  {
    id: 'carbs',
    name: 'Carbohydrates',
    color: 'bg-orange-500',
    icon: 'fa-bread-slice',
    description: 'The primary source of energy for your body\'s cells, tissues, and organs—especially your brain.',
    importance: 'Your body breaks them down into glucose (blood sugar), which is the main energy source for your muscles and brain.',
    benefits: [
      'Provides immediate fuel for sports and studying',
      'High-fiber carbs support digestion',
      'Proteins are spared to be used for muscle building instead of energy'
    ],
    cons: 'Over-consumption of refined carbs (sugar, white bread) can lead to blood sugar spikes, energy crashes, weight gain, and increased risk of type 2 diabetes.',
    teenCooking: {
      title: 'Power-Up Pasta',
      description: 'A simple whole-wheat pasta with quick marinara and spinach.',
      steps: [
        'Boil whole-wheat pasta for 8-10 minutes.',
        'Sauté fresh spinach in a little olive oil.',
        'Mix with your favorite marinara sauce.',
        'Top with a sprinkle of parmesan.'
      ],
      imageUrls: [
        'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1484980972926-edee96e0960d?auto=format&fit=crop&q=80&w=800'
      ]
    }
  },
  {
    id: 'protein',
    name: 'Proteins',
    color: 'bg-red-500',
    icon: 'fa-drumstick-bite',
    description: 'Found throughout the body—in muscle, bone, skin, hair, and basically every other body part or tissue.',
    importance: 'Essential for building, maintaining, and repairing body tissues. They also act as enzymes and hormones.',
    benefits: [
      'Builds and repairs muscle tissue',
      'Supports immune system health',
      'Keeps you feeling full longer'
    ],
    cons: 'Very high protein diets can strain the kidneys over time and may lead to dehydration or nutrient imbalances if other food groups are neglected.',
    teenCooking: {
      title: 'Teen-Team Taco Wraps',
      description: 'Quick lean ground turkey or bean tacos.',
      steps: [
        'Brown lean ground turkey or open a can of black beans.',
        'Season with cumin and chili powder.',
        'Layer onto whole-grain tortillas.',
        'Add greek yogurt instead of sour cream for extra protein.'
      ],
      imageUrls: [
        'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800'
      ]
    }
  },
  {
    id: 'fats',
    name: 'Fats',
    color: 'bg-yellow-500',
    icon: 'fa-cheese',
    description: 'A major source of energy that helps you absorb vitamins and protects your organs.',
    importance: 'Crucial for brain development, hormone production, and insulation to keep your body warm.',
    benefits: [
      'Necessary for brain health and concentration',
      'Helps absorb Vitamins A, D, E, and K',
      'Provides long-term energy reserves'
    ],
    cons: 'Too much saturated and trans fats can lead to high cholesterol, clogged arteries, and cardiovascular issues later in life.',
    teenCooking: {
      title: 'Brain-Boost Toast',
      description: 'Avocado and egg on toast for healthy omegas.',
      steps: [
        'Toast two slices of whole-grain bread.',
        'Mash half an avocado with a pinch of salt and lime.',
        'Top with a fried or poached egg.',
        'Drizzle with a tiny bit of olive oil.'
      ],
      imageUrls: [
        'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1518511527564-755097f885e5?auto=format&fit=crop&q=80&w=800'
      ]
    }
  },
  {
    id: 'vitamins',
    name: 'Vitamins',
    color: 'bg-green-500',
    icon: 'fa-apple-whole',
    description: 'Micronutrients that perform hundreds of roles in the body, from shoring up bones to healing wounds.',
    importance: 'They help convert food into energy, boost your immune system, and repair cellular damage.',
    benefits: [
      'Vitamin C boosts immunity',
      'Vitamin D strengthens bones',
      'Vitamin A supports good vision'
    ],
    cons: 'Hypervitaminosis (vitamin toxicity) can occur from over-supplementing, potentially causing liver damage or nausea.',
    teenCooking: {
      title: 'Rainbow Fruit Salad',
      description: 'A mix of colorful fruits for a full spectrum of vitamins.',
      steps: [
        'Chop strawberries (Vit C), oranges (Vit C), and kiwis.',
        'Add some blueberries (Antioxidants).',
        'Squeeze a little lime juice over the top.',
        'Mix and serve chilled.'
      ],
      imageUrls: [
        'https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=800'
      ]
    }
  },
  {
    id: 'minerals',
    name: 'Minerals',
    color: 'bg-purple-500',
    icon: 'fa-gem',
    description: 'Inorganic elements like calcium and iron that the body needs to function properly.',
    importance: 'Critical for maintaining fluid balance, building strong bones, and oxygen transport in blood (iron).',
    benefits: [
      'Calcium builds strong teeth and bones',
      'Iron prevents fatigue and supports red blood cells',
      'Magnesium supports muscle function'
    ],
    cons: 'Excessive minerals (like sodium) can lead to high blood pressure, while too much iron can be toxic to organs.',
    teenCooking: {
      title: 'Super-Charge Spinach Stir-fry',
      description: 'Iron-rich greens cooked quickly.',
      steps: [
        'Heat a pan with sesame oil.',
        'Throw in fresh spinach and broccoli florets.',
        'Add soy sauce and a touch of ginger.',
        'Toss until bright green and slightly soft.'
      ],
      imageUrls: [
        'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=800'
      ]
    }
  },
  {
    id: 'water',
    name: 'Water',
    color: 'bg-blue-500',
    icon: 'fa-droplet',
    description: 'The most essential nutrient—about 60% of your body is water.',
    importance: 'Regulates body temperature, lubricates joints, and flushes out waste products.',
    benefits: [
      'Prevents dehydration headaches',
      'Improves skin health and energy levels',
      'Essential for peak athletic performance'
    ],
    cons: 'Water intoxication (hyponatremia) is rare but occurs when drinking extreme amounts of water too fast, diluting electrolytes.',
    teenCooking: {
      title: 'Infused Spa Water',
      description: 'A way to make hydration more exciting.',
      steps: [
        'Fill a large pitcher with cold filtered water.',
        'Slice cucumbers and lemons.',
        'Add a few mint leaves.',
        'Let sit for an hour in the fridge before drinking.'
      ],
      imageUrls: [
        'https://images.unsplash.com/photo-1559839914-17aae19cea9e?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1544145945-f904253d0c7e?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1499946981954-e7f4b234d7fa?auto=format&fit=crop&q=80&w=800'
      ]
    }
  }
];

export const CITATIONS: Citation[] = [
  {
    id: '1',
    author: 'Mayo Clinic Staff',
    title: 'Nutrition and healthy eating',
    source: 'Mayo Clinic',
    publisher: 'Mayo Foundation for Medical Education and Research',
    date: '2023',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/nutrition-and-healthy-eating'
  },
  {
    id: '2',
    author: 'World Health Organization',
    title: 'Healthy Diet',
    source: 'WHO.int',
    publisher: 'World Health Organization',
    date: '2020',
    url: 'https://www.who.int/news-room/fact-sheets/detail/healthy-diet'
  },
  {
    id: '3',
    author: 'U.S. Department of Agriculture',
    title: 'MyPlate',
    source: 'MyPlate.gov',
    publisher: 'USDA',
    date: '2024',
    url: 'https://www.myplate.gov/'
  }
];
