
export type NutrientId = 'carbs' | 'protein' | 'fats' | 'vitamins' | 'minerals' | 'water';

export interface NutrientData {
  id: NutrientId;
  name: string;
  description: string;
  importance: string;
  benefits: string[];
  cons: string;
  teenCooking: {
    title: string;
    description: string;
    steps: string[];
    imageUrls: string[]; // Changed from imageUrl: string to support a gallery
  };
  icon: string;
  color: string;
}

export interface Citation {
  id: string;
  author: string;
  title: string;
  source: string;
  publisher: string;
  date: string;
  url: string;
}
