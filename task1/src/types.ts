// User interface
export interface User {
  name: string;
  email: string;
  age: number;
}

// Skill level type
export type SkillLevel = 'Beginner' | 'Intermediate' | 'Expert';

// Skill interface
export interface Skill {
  id: number;
  name: string;
  level: SkillLevel;
}
