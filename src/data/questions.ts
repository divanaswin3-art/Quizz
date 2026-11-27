export type NatureTopic =
  | 'Animals'
  | 'Birds'
  | 'Plants'
  | 'Trees'
  | 'Forests'
  | 'Water'
  | 'Environment';

export interface QuizQuestion {
  id: number;
  topic: NatureTopic;
  emoji: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  funFact: string;
}

export const NATURE_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Animals',
    emoji: '🐝',
    question: 'How do honeybees tell other bees where to find sweet flowers?',
    options: [
      'By singing loud songs',
      'By doing a special wiggle dance',
      'By leaving tiny footprints',
      'By changing their wing color',
    ],
    correctIndex: 1,
    funFact:
      'Honeybees perform a "waggle dance" inside the hive to show the exact direction and distance to blooming flowers.',
  },
  {
    id: 2,
    topic: 'Birds',
    emoji: '🐦',
    question: 'Which tiny bird is famous for being able to fly backward?',
    options: ['Sparrow', 'Penguin', 'Hummingbird', 'Eagle'],
    correctIndex: 2,
    funFact:
      'Hummingbirds flap their wings in a figure-eight pattern up to 80 times per second, letting them hover and fly backward.',
  },
  {
    id: 3,
    topic: 'Plants',
    emoji: '🌻',
    question: 'What gas do green plants take in from the air to make their food?',
    options: ['Carbon dioxide', 'Helium', 'Neon', 'Nitrogen oxide'],
    correctIndex: 0,
    funFact:
      'Plants absorb carbon dioxide and sunlight through their leaves to make sugar for energy and release fresh oxygen for us to breathe.',
  },
  {
    id: 4,
    topic: 'Trees',
    emoji: '🌳',
    question: 'How can people count the age of a fallen tree?',
    options: [
      'By measuring its tallest leaf',
      'By counting the rings inside its trunk',
      'By weighing its roots',
      'By checking the color of its bark',
    ],
    correctIndex: 1,
    funFact:
      'Most trees grow one new ring inside their trunk every year, making a natural timeline of their life and weather.',
  },
  {
    id: 5,
    topic: 'Forests',
    emoji: '🌲',
    question: 'Which tropical rainforest is the largest one on Earth?',
    options: [
      'The Redwood Forest',
      'The Black Forest',
      'The Amazon Rainforest',
      'The Sherwood Forest',
    ],
    correctIndex: 2,
    funFact:
      'The Amazon Rainforest spans nine South American countries and is home to millions of species of plants, birds, and animals.',
  },
  {
    id: 6,
    topic: 'Water',
    emoji: '💧',
    question: 'About how much of the Earth’s surface is covered by water?',
    options: ['About 25%', 'About 50%', 'About 71%', 'About 95%'],
    correctIndex: 2,
    funFact:
      'Roughly 71% of our planet is covered in water, mostly in oceans, which is why Earth looks bright blue from space.',
  },
  {
    id: 7,
    topic: 'Environment',
    emoji: '☀️',
    question: 'Which clean energy source comes directly from sunlight?',
    options: ['Coal power', 'Solar energy', 'Natural gas', 'Diesel fuel'],
    correctIndex: 1,
    funFact:
      'Solar panels turn bright sunlight into clean electricity without creating smoke or air pollution.',
  },
  {
    id: 8,
    topic: 'Animals',
    emoji: '🐢',
    question: 'What sea creature do sea turtles often mistake floating plastic bags for?',
    options: ['Sharks', 'Jellyfish', 'Whales', 'Starfish'],
    correctIndex: 1,
    funFact:
      'Plastic bags floating in ocean water look just like jellyfish, so keeping beaches and oceans clean helps protect sea turtles.',
  },
  {
    id: 9,
    topic: 'Birds',
    emoji: '🦉',
    question: 'Why can owls turn their heads almost all the way around?',
    options: [
      'Because they have no neck bones',
      'Because their eyes cannot move sideways',
      'To cool down their feathers',
      'To listen with their beaks',
    ],
    correctIndex: 1,
    funFact:
      'An owl’s large tube-shaped eyes are fixed in place, so its flexible neck turns up to 270 degrees to look around.',
  },
  {
    id: 10,
    topic: 'Plants',
    emoji: '🍃',
    question: 'What gives healthy tree leaves and grass their bright green color?',
    options: ['Chlorophyll', 'Calcium', 'Dewdrops', 'Tree sap'],
    correctIndex: 0,
    funFact:
      'Chlorophyll is a natural green pigment inside plant cells that captures sunlight so plants can grow strong.',
  },
];

export function getResultSummary(score: number, total: number): {
  emoji: string;
  title: string;
  message: string;
} {
  const ratio = score / total;
  if (ratio >= 0.9) {
    return {
      emoji: '🌟 🌳',
      title: 'Nature Champion!',
      message:
        'Amazing work! You know so much about wildlife, forests, water, and how to care for our green planet.',
    };
  }
  if (ratio >= 0.7) {
    return {
      emoji: '🌲 🦜',
      title: 'Forest Explorer!',
      message:
        'Great job! You have strong knowledge of nature and the wonderful creatures that live on Earth.',
    };
  }
  if (ratio >= 0.4) {
    return {
      emoji: '🌱 🌻',
      title: 'Curious Sprout!',
      message:
        'Nice effort! You already know lots of nature facts, and every round helps your knowledge grow.',
    };
  }
  return {
    emoji: '🍃 💧',
    title: 'Seedling Starter!',
    message:
      'Good try! Nature is full of surprises—play again to discover even more fun facts about Earth.',
  };
}
