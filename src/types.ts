export interface QuizQuestion {
  id: number;
  question: string;
  options: {
    label: string;
    pattern: 'ciume' | 'explosao' | 'afastamento' | 'autossabotagem';
    description: string;
    insightTitle: string;
    insight: string;
  }[];
}

export interface QuizResult {
  pattern: string;
  title: string;
  subtitle: string;
  symptoms: string[];
  explanation: string;
  solutionModule: string;
}

export interface Testimonial {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  rating: number;
  category: 'brigas' | 'ciume' | 'afastamento' | 'autossabotagem';
  text: string;
  highlight: string;
}

export interface Bonus {
  id: number;
  badge: string;
  title: string;
  tagline: string;
  description: string;
  whenItHelps: string;
  iconName: string;
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PainPoint {
  id: string;
  title: string;
  quote: string;
  symptom: string;
  neuroExplanation: string;
  icon: string;
}
