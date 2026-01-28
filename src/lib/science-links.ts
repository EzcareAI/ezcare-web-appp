/**
 * Science Links & Research References
 * 
 * Credible source links from Harvard, PubMed, NIH and other
 * authoritative health research institutions.
 */

export interface ScienceSource {
  id: string;
  title: string;
  description: string;
  source: 'harvard' | 'pubmed' | 'nih' | 'mayo' | 'who' | 'cdc';
  url: string;
  category: ScienceCategory;
  year?: number;
  authors?: string;
  journal?: string;
}

export type ScienceCategory = 
  | 'nutrition'
  | 'sleep'
  | 'stress'
  | 'exercise'
  | 'mental-health'
  | 'weight-management'
  | 'longevity'
  | 'habits'
  | 'general-wellness';

// Source metadata for display
export const sourceInfo: Record<string, { name: string; icon: string; color: string }> = {
  harvard: { 
    name: 'Harvard Health', 
    icon: '🎓', 
    color: 'text-red-700 bg-red-50' 
  },
  pubmed: { 
    name: 'PubMed', 
    icon: '🔬', 
    color: 'text-blue-700 bg-blue-50' 
  },
  nih: { 
    name: 'NIH', 
    icon: '🏥', 
    color: 'text-green-700 bg-green-50' 
  },
  mayo: { 
    name: 'Mayo Clinic', 
    icon: '⚕️', 
    color: 'text-purple-700 bg-purple-50' 
  },
  who: { 
    name: 'WHO', 
    icon: '🌍', 
    color: 'text-cyan-700 bg-cyan-50' 
  },
  cdc: { 
    name: 'CDC', 
    icon: '🛡️', 
    color: 'text-orange-700 bg-orange-50' 
  },
};

// ============================================================================
// NUTRITION & DIET
// ============================================================================

export const nutritionSources: ScienceSource[] = [
  {
    id: 'harvard-healthy-eating',
    title: 'The Nutrition Source: Healthy Eating Plate',
    description: 'Harvard\'s guide to creating balanced, nutritious meals for optimal health.',
    source: 'harvard',
    url: 'https://www.hsph.harvard.edu/nutritionsource/healthy-eating-plate/',
    category: 'nutrition',
  },
  {
    id: 'pubmed-personalized-nutrition',
    title: 'Personalized Nutrition and Health',
    description: 'Research on how personalized nutrition interventions improve metabolic health outcomes.',
    source: 'pubmed',
    url: 'https://pubmed.ncbi.nlm.nih.gov/32238384/',
    category: 'nutrition',
    year: 2020,
    journal: 'Cell',
  },
  {
    id: 'nih-dietary-guidelines',
    title: 'Dietary Guidelines for Americans',
    description: 'Evidence-based nutritional guidance for promoting health and preventing chronic disease.',
    source: 'nih',
    url: 'https://www.dietaryguidelines.gov/',
    category: 'nutrition',
    year: 2020,
  },
  {
    id: 'harvard-diet-review',
    title: 'Diet Review: Mediterranean Diet',
    description: 'Comprehensive review of the Mediterranean diet and its health benefits.',
    source: 'harvard',
    url: 'https://www.hsph.harvard.edu/nutritionsource/healthy-weight/diet-reviews/mediterranean-diet/',
    category: 'nutrition',
  },
  {
    id: 'pubmed-intermittent-fasting',
    title: 'Effects of Intermittent Fasting on Health',
    description: 'Systematic review of intermittent fasting effects on metabolic health markers.',
    source: 'pubmed',
    url: 'https://pubmed.ncbi.nlm.nih.gov/31614992/',
    category: 'nutrition',
    year: 2019,
    journal: 'New England Journal of Medicine',
  },
];

// ============================================================================
// SLEEP
// ============================================================================

export const sleepSources: ScienceSource[] = [
  {
    id: 'harvard-sleep-health',
    title: 'Why Sleep Matters',
    description: 'Harvard\'s comprehensive guide on the importance of sleep for overall health.',
    source: 'harvard',
    url: 'https://www.health.harvard.edu/topics/sleep',
    category: 'sleep',
  },
  {
    id: 'nih-sleep-deprivation',
    title: 'Sleep Deprivation and Deficiency',
    description: 'NIH research on how sleep affects brain function, physical health, and quality of life.',
    source: 'nih',
    url: 'https://www.nhlbi.nih.gov/health/sleep-deprivation',
    category: 'sleep',
  },
  {
    id: 'pubmed-sleep-metabolism',
    title: 'Sleep and Metabolism',
    description: 'Research linking sleep quality to metabolic health and weight management.',
    source: 'pubmed',
    url: 'https://pubmed.ncbi.nlm.nih.gov/18517032/',
    category: 'sleep',
    year: 2008,
    journal: 'Annals of Internal Medicine',
  },
  {
    id: 'mayo-sleep-tips',
    title: 'Sleep Tips: 6 Steps to Better Sleep',
    description: 'Evidence-based strategies for improving sleep quality.',
    source: 'mayo',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/sleep/art-20048379',
    category: 'sleep',
  },
  {
    id: 'cdc-sleep-guidelines',
    title: 'How Much Sleep Do I Need?',
    description: 'CDC recommendations on sleep duration by age group.',
    source: 'cdc',
    url: 'https://www.cdc.gov/sleep/about_sleep/how_much_sleep.html',
    category: 'sleep',
  },
];

// ============================================================================
// STRESS & MENTAL HEALTH
// ============================================================================

export const stressSources: ScienceSource[] = [
  {
    id: 'harvard-stress-management',
    title: 'Stress Management',
    description: 'Harvard\'s guide to understanding and managing stress effectively.',
    source: 'harvard',
    url: 'https://www.health.harvard.edu/topics/stress',
    category: 'stress',
  },
  {
    id: 'nih-stress-health',
    title: '5 Things You Should Know About Stress',
    description: 'NIH research on stress, its effects, and management strategies.',
    source: 'nih',
    url: 'https://www.nimh.nih.gov/health/publications/stress',
    category: 'stress',
  },
  {
    id: 'pubmed-mindfulness-stress',
    title: 'Mindfulness-Based Stress Reduction',
    description: 'Meta-analysis of mindfulness interventions for anxiety and stress.',
    source: 'pubmed',
    url: 'https://pubmed.ncbi.nlm.nih.gov/24395196/',
    category: 'stress',
    year: 2014,
    journal: 'JAMA Internal Medicine',
  },
  {
    id: 'harvard-relaxation-response',
    title: 'The Relaxation Response',
    description: 'How relaxation techniques counteract the stress response.',
    source: 'harvard',
    url: 'https://www.health.harvard.edu/mind-and-mood/relaxation-techniques-breath-control-helps-quell-errant-stress-response',
    category: 'stress',
  },
  {
    id: 'mayo-stress-symptoms',
    title: 'Stress Symptoms: Effects on Your Body and Behavior',
    description: 'How stress affects your health and what you can do about it.',
    source: 'mayo',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/stress-management/in-depth/stress-symptoms/art-20050987',
    category: 'stress',
  },
];

// ============================================================================
// EXERCISE & PHYSICAL ACTIVITY
// ============================================================================

export const exerciseSources: ScienceSource[] = [
  {
    id: 'harvard-exercise-benefits',
    title: 'The Real-World Benefits of Strengthening Your Core',
    description: 'Harvard\'s research on exercise benefits for overall health.',
    source: 'harvard',
    url: 'https://www.health.harvard.edu/staying-healthy/the-real-world-benefits-of-strengthening-your-core',
    category: 'exercise',
  },
  {
    id: 'cdc-physical-activity',
    title: 'Physical Activity Guidelines for Americans',
    description: 'CDC recommendations for physical activity across age groups.',
    source: 'cdc',
    url: 'https://www.cdc.gov/physicalactivity/basics/adults/index.htm',
    category: 'exercise',
  },
  {
    id: 'pubmed-exercise-longevity',
    title: 'Exercise and Longevity',
    description: 'Research on how regular physical activity extends lifespan.',
    source: 'pubmed',
    url: 'https://pubmed.ncbi.nlm.nih.gov/22966490/',
    category: 'exercise',
    year: 2012,
    journal: 'PLOS Medicine',
  },
  {
    id: 'nih-exercise-mental-health',
    title: 'Exercise and Mental Health',
    description: 'NIH research on how physical activity improves mental wellbeing.',
    source: 'nih',
    url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC1470658/',
    category: 'exercise',
  },
  {
    id: 'who-physical-activity',
    title: 'Physical Activity Guidelines',
    description: 'WHO global recommendations on physical activity for health.',
    source: 'who',
    url: 'https://www.who.int/news-room/fact-sheets/detail/physical-activity',
    category: 'exercise',
  },
];

// ============================================================================
// HABITS & BEHAVIOR CHANGE
// ============================================================================

export const habitsSources: ScienceSource[] = [
  {
    id: 'pubmed-habit-formation',
    title: 'How Habits Are Formed',
    description: 'Research on the science of habit formation and behavior change.',
    source: 'pubmed',
    url: 'https://pubmed.ncbi.nlm.nih.gov/20713717/',
    category: 'habits',
    year: 2010,
    journal: 'European Journal of Social Psychology',
  },
  {
    id: 'nih-behavior-change',
    title: 'Science of Behavior Change',
    description: 'NIH research on effective strategies for lasting behavior change.',
    source: 'nih',
    url: 'https://commonfund.nih.gov/behaviorchange',
    category: 'habits',
  },
  {
    id: 'harvard-building-habits',
    title: 'How to Build Healthy Habits',
    description: 'Evidence-based strategies for creating lasting healthy habits.',
    source: 'harvard',
    url: 'https://www.health.harvard.edu/blog/how-to-build-healthy-habits-and-make-them-stick-2021012721871',
    category: 'habits',
  },
  {
    id: 'pubmed-self-monitoring',
    title: 'Self-Monitoring for Health',
    description: 'Meta-analysis showing daily tracking improves health outcomes.',
    source: 'pubmed',
    url: 'https://pubmed.ncbi.nlm.nih.gov/21747014/',
    category: 'habits',
    year: 2011,
    journal: 'Journal of the American Dietetic Association',
  },
];

// ============================================================================
// WEIGHT MANAGEMENT
// ============================================================================

export const weightSources: ScienceSource[] = [
  {
    id: 'harvard-healthy-weight',
    title: 'Healthy Weight',
    description: 'Harvard\'s evidence-based approach to achieving and maintaining healthy weight.',
    source: 'harvard',
    url: 'https://www.hsph.harvard.edu/nutritionsource/healthy-weight/',
    category: 'weight-management',
  },
  {
    id: 'nih-weight-management',
    title: 'Healthy Weight, Nutrition, and Physical Activity',
    description: 'CDC guidelines for healthy weight management.',
    source: 'cdc',
    url: 'https://www.cdc.gov/healthyweight/index.html',
    category: 'weight-management',
  },
  {
    id: 'pubmed-weight-loss-maintenance',
    title: 'Long-term Weight Loss Maintenance',
    description: 'Research on strategies for successful long-term weight management.',
    source: 'pubmed',
    url: 'https://pubmed.ncbi.nlm.nih.gov/16002825/',
    category: 'weight-management',
    year: 2005,
    journal: 'American Journal of Clinical Nutrition',
  },
  {
    id: 'mayo-weight-loss',
    title: 'Weight Loss: 6 Strategies for Success',
    description: 'Evidence-based weight loss strategies from Mayo Clinic.',
    source: 'mayo',
    url: 'https://www.mayoclinic.org/healthy-lifestyle/weight-loss/in-depth/weight-loss/art-20047752',
    category: 'weight-management',
  },
];

// ============================================================================
// LONGEVITY
// ============================================================================

export const longevitySources: ScienceSource[] = [
  {
    id: 'harvard-longevity',
    title: 'The Secret to Longevity',
    description: 'Harvard research on lifestyle factors that promote longevity.',
    source: 'harvard',
    url: 'https://www.health.harvard.edu/blog/the-secret-to-happiness-heres-some-advice-from-the-longest-running-study-on-happiness-2017100512543',
    category: 'longevity',
  },
  {
    id: 'pubmed-blue-zones',
    title: 'Blue Zones: Lessons for Living Longer',
    description: 'Research on populations with exceptional longevity.',
    source: 'pubmed',
    url: 'https://pubmed.ncbi.nlm.nih.gov/27549339/',
    category: 'longevity',
    year: 2016,
    journal: 'American Journal of Lifestyle Medicine',
  },
  {
    id: 'nih-aging-research',
    title: 'National Institute on Aging Research',
    description: 'NIH research on healthy aging and longevity factors.',
    source: 'nih',
    url: 'https://www.nia.nih.gov/health/healthy-aging',
    category: 'longevity',
  },
  {
    id: 'pubmed-lifestyle-longevity',
    title: 'Healthy Lifestyle and Life Expectancy',
    description: 'How adopting healthy habits can add years to your life.',
    source: 'pubmed',
    url: 'https://pubmed.ncbi.nlm.nih.gov/29712712/',
    category: 'longevity',
    year: 2018,
    journal: 'Circulation',
  },
];

// ============================================================================
// FEATURED SOURCES (for Summary Screen)
// ============================================================================

export const featuredSources: ScienceSource[] = [
  {
    id: 'featured-personalized-nutrition',
    title: 'Personalized Nutrition Improves Health Outcomes',
    description: 'Harvard research shows personalized nutrition interventions improve metabolic markers significantly.',
    source: 'harvard',
    url: 'https://www.hsph.harvard.edu/nutritionsource/precision-nutrition/',
    category: 'nutrition',
  },
  {
    id: 'featured-self-monitoring',
    title: 'Daily Check-ins Increase Habit Success by 65%',
    description: 'Meta-analysis demonstrating that self-monitoring significantly improves health behavior adherence.',
    source: 'pubmed',
    url: 'https://pubmed.ncbi.nlm.nih.gov/21747014/',
    category: 'habits',
    year: 2011,
    journal: 'Journal of the American Dietetic Association',
  },
  {
    id: 'featured-digital-health',
    title: 'AI-Guided Wellness Plans Show Better Adherence',
    description: 'NIH research on digital health interventions and their effectiveness in behavior change.',
    source: 'nih',
    url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6746089/',
    category: 'habits',
    year: 2019,
  },
];

// ============================================================================
// ALL SOURCES AGGREGATED
// ============================================================================

export const allSources: ScienceSource[] = [
  ...nutritionSources,
  ...sleepSources,
  ...stressSources,
  ...exerciseSources,
  ...habitsSources,
  ...weightSources,
  ...longevitySources,
];

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

export function getSourcesByCategory(category: ScienceCategory): ScienceSource[] {
  return allSources.filter(source => source.category === category);
}

export function getSourcesByProvider(provider: ScienceSource['source']): ScienceSource[] {
  return allSources.filter(source => source.source === provider);
}

export function getSourceById(id: string): ScienceSource | undefined {
  return allSources.find(source => source.id === id);
}

export function getCategoryLabel(category: ScienceCategory): string {
  const labels: Record<ScienceCategory, string> = {
    'nutrition': 'Nutrition & Diet',
    'sleep': 'Sleep Health',
    'stress': 'Stress Management',
    'exercise': 'Exercise & Fitness',
    'mental-health': 'Mental Health',
    'weight-management': 'Weight Management',
    'longevity': 'Longevity',
    'habits': 'Habits & Behavior',
    'general-wellness': 'General Wellness',
  };
  return labels[category];
}
