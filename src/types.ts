export interface Motorcycle {
  id: string;
  brand: 'Yamaha' | 'KTM' | 'Bajaj' | 'Dominar' | 'Other';
  model: string;
  year?: string;
  specs?: {
    engine: string;
    power: string;
    torque: string;
    weight: string;
  };
  image: string;
}

export interface ModificationPreset {
  id: string;
  name: string;
  description: string;
  category: string;
  prompt: string;
  accentColor: string;
  glowColor: string;
  imageAfter?: string;
}

export interface ModificationPart {
  category: string;
  item: string;
  cost: number;
  labor: number;
}

export interface AIModificationResult {
  detectedModel: string;
  brand: string;
  confidence: number;
  promptApplied: string;
  description: string;
  imageAfter: string;
  performanceChange: {
    powerGain: string;
    weightReduction: string;
    topSpeedIncrease: string;
  };
  partsBreakdown: ModificationPart[];
  totalCost: number;
}

export interface CustomShop {
  id: string;
  name: string;
  type: 'Custom Paint' | 'Performance Tuning' | 'Body Kit Specialist' | 'Full Service Garage';
  rating: number;
  reviewsCount: number;
  distance: string;
  address: string;
  phone: string;
  coordinates: { lat: number; lng: number };
  image: string;
  isPopular?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  model: string;
  category: string;
  likes: number;
  image: string;
  author: string;
  prompt: string;
  liked?: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  credits: number;
  plan: 'Free' | 'Pro' | 'Premium';
  savedDesigns: {
    id: string;
    title: string;
    model: string;
    prompt: string;
    imageBefore: string;
    imageAfter: string;
    createdAt: string;
    costEstimate: number;
  }[];
  downloadHistory: {
    id: string;
    title: string;
    resolution: string;
    date: string;
    image: string;
  }[];
}
