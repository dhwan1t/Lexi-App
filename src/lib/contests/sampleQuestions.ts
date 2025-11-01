export type QuestionType = 'alphanumeric' | 'synonym' | 'antonym' | 'pattern' | 'mcq'

export interface Question {
  id: string
  type: QuestionType
  prompt: string
  options: string[]
  correctIndex: number
  difficulty?: 'easy' | 'medium' | 'hard'
  metadata?: any
}

export const sampleQuestions: Question[] = [
  {
    id: 'q1',
    type: 'alphanumeric',
    prompt: 'What comes next in this sequence: A, C, E, G, ?',
    options: ['H', 'I', 'J', 'K'],
    correctIndex: 1,
    difficulty: 'easy',
    metadata: { sequence: 'alternate letters' }
  },
  {
    id: 'q2',
    type: 'synonym',
    prompt: 'Which word is closest in meaning to "HAPPY"?',
    options: ['Sad', 'Joyful', 'Angry', 'Tired'],
    correctIndex: 1,
    difficulty: 'easy'
  },
  {
    id: 'q3',
    type: 'antonym',
    prompt: 'What is the opposite of "BRIGHT"?',
    options: ['Shiny', 'Light', 'Dark', 'Clear'],
    correctIndex: 2,
    difficulty: 'easy'
  },
  {
    id: 'q4',
    type: 'pattern',
    prompt: 'Complete the pattern: 2, 4, 8, 16, ?',
    options: ['20', '24', '32', '64'],
    correctIndex: 2,
    difficulty: 'medium',
    metadata: { pattern: 'multiply by 2' }
  },
  {
    id: 'q5',
    type: 'mcq',
    prompt: 'How many vowels are in the word "EDUCATION"?',
    options: ['3', '4', '5', '6'],
    correctIndex: 2,
    difficulty: 'medium'
  },
  {
    id: 'q6',
    type: 'synonym',
    prompt: 'Which word means the same as "LARGE"?',
    options: ['Small', 'Big', 'Tiny', 'Short'],
    correctIndex: 1,
    difficulty: 'easy'
  },
  {
    id: 'q7',
    type: 'alphanumeric',
    prompt: 'What number comes next: 1, 4, 9, 16, 25, ?',
    options: ['30', '36', '40', '49'],
    correctIndex: 1,
    difficulty: 'medium',
    metadata: { sequence: 'perfect squares' }
  },
  {
    id: 'q8',
    type: 'antonym',
    prompt: 'What is the opposite of "DIFFICULT"?',
    options: ['Hard', 'Easy', 'Tough', 'Complex'],
    correctIndex: 1,
    difficulty: 'easy'
  },
  {
    id: 'q9',
    type: 'mcq',
    prompt: 'Which letter comes after "M" in the alphabet?',
    options: ['L', 'N', 'O', 'P'],
    correctIndex: 1,
    difficulty: 'easy'
  },
  {
    id: 'q10',
    type: 'pattern',
    prompt: 'Find the pattern: 5, 10, 20, 40, ?',
    options: ['60', '70', '80', '100'],
    correctIndex: 2,
    difficulty: 'medium',
    metadata: { pattern: 'multiply by 2' }
  },
  {
    id: 'q11',
    type: 'synonym',
    prompt: 'Which word is most similar to "INTELLIGENT"?',
    options: ['Foolish', 'Smart', 'Dull', 'Slow'],
    correctIndex: 1,
    difficulty: 'medium'
  },
  {
    id: 'q12',
    type: 'mcq',
    prompt: 'How many consonants are in the word "LEARNING"?',
    options: ['3', '4', '5', '6'],
    correctIndex: 1,
    difficulty: 'medium'
  }
]

