export interface MealAnalysis {
  score: number; // 0-100
  state: 'excellent' | 'good' | 'fair' | 'poor';
  color: string;
  bgColor: string;
  factors: {
    portion_size?: 'small' | 'medium' | 'large';
    nutrition_balance?: 'balanced' | 'unbalanced';
    processing_level?: 'whole' | 'processed' | 'ultra-processed';
    meal_timing?: 'optimal' | 'suboptimal';
  };
  suggestions: string[];
}

export function analyzeMeal(params: {
  meal_type?: string;
  title: string;
  notes?: string;
  logged_at?: string;
}): MealAnalysis {
  let score = 50;
  const suggestions: string[] = [];
  const factors: MealAnalysis['factors'] = {};

  if (params.meal_type) {
    const mealType = params.meal_type.toLowerCase();
    
    if (mealType === 'breakfast') {
      if (containsKeywords(params.title, ['oatmeal', 'eggs', 'fruit', 'yogurt', 'whole grain'])) {
        score += 20;
        factors.nutrition_balance = 'balanced';
      } else if (containsKeywords(params.title, ['donut', 'pastry', 'sugary', 'cereal'])) {
        score -= 10;
        factors.nutrition_balance = 'unbalanced';
        suggestions.push('Consider adding protein and fiber for sustained energy');
      }
    }
    
    if (mealType === 'lunch' || mealType === 'dinner') {
      if (containsKeywords(params.title, ['salad', 'vegetables', 'grilled', 'baked', 'steamed'])) {
        score += 15;
        factors.nutrition_balance = 'balanced';
      } else if (containsKeywords(params.title, ['fried', 'fast food', 'burger', 'pizza'])) {
        score -= 15;
        factors.processing_level = 'ultra-processed';
        suggestions.push('Try incorporating more whole foods and vegetables');
      }
    }
    
    if (mealType === 'snack') {
      if (containsKeywords(params.title, ['fruit', 'nuts', 'vegetables', 'yogurt'])) {
        score += 10;
        factors.processing_level = 'whole';
      } else if (containsKeywords(params.title, ['chips', 'candy', 'soda', 'cookies'])) {
        score -= 10;
        factors.processing_level = 'ultra-processed';
        suggestions.push('Choose nutrient-dense snacks like fruits or nuts');
      }
    }
  }

  if (containsKeywords(params.title, ['salmon', 'fish', 'chicken', 'tofu', 'beans', 'lentils'])) {
    score += 10;
  }
  
  if (containsKeywords(params.title, ['quinoa', 'brown rice', 'whole wheat', 'oats'])) {
    score += 10;
  }
  
  if (containsKeywords(params.title, ['broccoli', 'spinach', 'kale', 'carrots', 'tomatoes'])) {
    score += 10;
  }

  if (params.notes) {
    if (containsKeywords(params.notes, ['healthy', 'fresh', 'homemade', 'organic'])) {
      score += 5;
    }
    if (containsKeywords(params.notes, ['heavy', 'greasy', 'too much', 'overate'])) {
      score -= 5;
      suggestions.push('Consider portion control for better digestion');
    }
  }

  if (params.logged_at) {
    const hour = new Date(params.logged_at).getHours();
    
    if (params.meal_type === 'breakfast' && hour >= 6 && hour <= 9) {
      score += 5;
      factors.meal_timing = 'optimal';
    } else if (params.meal_type === 'lunch' && hour >= 11 && hour <= 14) {
      score += 5;
      factors.meal_timing = 'optimal';
    } else if (params.meal_type === 'dinner' && hour >= 17 && hour <= 20) {
      score += 5;
      factors.meal_timing = 'optimal';
    } else if (hour >= 22 || hour <= 5) {
      score -= 5;
      factors.meal_timing = 'suboptimal';
      suggestions.push('Late-night eating may affect sleep quality');
    }
  }

  score = Math.max(0, Math.min(100, score));

  let state: MealAnalysis['state'];
  if (score >= 80) state = 'excellent';
  else if (score >= 60) state = 'good';
  else if (score >= 40) state = 'fair';
  else state = 'poor';

  if (score < 60 && suggestions.length === 0) {
    suggestions.push('Aim for balanced meals with protein, vegetables, and whole grains');
  }

  return {
    score,
    state,
    color: getScoreColor(score),
    bgColor: getScoreBgColor(score),
    factors,
    suggestions,
  };
}

function containsKeywords(text: string, keywords: string[]): boolean {
  const lowerText = text.toLowerCase();
  return keywords.some(keyword => lowerText.includes(keyword.toLowerCase()));
}

export function getScoreColor(score: number): string {
  if (score >= 80) return 'text-green-600';
  if (score >= 60) return 'text-blue-600';
  if (score >= 40) return 'text-yellow-600';
  return 'text-red-600';
}

export function getScoreBgColor(score: number): string {
  if (score >= 80) return 'bg-green-100';
  if (score >= 60) return 'bg-blue-100';
  if (score >= 40) return 'bg-yellow-100';
  return 'bg-red-100';
}

export function getScoreLabel(score: number): string {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Fair';
  return 'Needs Improvement';
}

export async function analyzeMealWithAI(imageUrl: string): Promise<Partial<MealAnalysis>> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return {
    score: 75,
    state: 'good',
    suggestions: [
      'Great choice! This meal appears balanced.',
      'Consider adding more vegetables for extra nutrients.',
    ],
  };
}
