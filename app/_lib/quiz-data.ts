export type RunnerTypeKey = 'U' | 'M' | 'H' | 'S';

export interface RunnerType {
  key: RunnerTypeKey;
  name: string;
  tagline: string;
  image: string;
  distance: string;
}

export interface Answer {
  text: string;
  type: RunnerTypeKey;
}

export interface Question {
  text: string;
  answers: Answer[];
}

export const runnerTypes: RunnerType[] = [
  {
    key: 'U',
    name: 'The Ultramarathoner',
    tagline: 'Pain is just a number',
    image: '/ultramarathoner.jpg',
    distance: '50K+',
  },
  {
    key: 'M',
    name: 'The Marathon Chaser',
    tagline: 'The classic distance for a reason',
    image: '/marathon.jpg',
    distance: '26.2 miles',
  },
  {
    key: 'H',
    name: 'The Half Marathon Sweet Spotter',
    tagline: 'Hard enough to brag, smart enough to recover',
    image: '/halfmarathon.jpg',
    distance: '13.1 miles',
  },
  {
    key: 'S',
    name: 'The Social Runner',
    tagline: "The miles are just the excuse",
    image: '/social-runner.jpg',
    distance: "Doesn't matter — it's about the people",
  },
];

export const questions: Question[] = [
  {
    text: 'What does your ideal Saturday morning look like?',
    answers: [
      { text: 'Up at 5am, headlamp on, trails before sunrise', type: 'U' },
      { text: 'Race-day alarm, city streets, thousands of people', type: 'M' },
      { text: 'Group run, then straight to brunch', type: 'S' },
      { text: 'A crisp 13.1 and home by noon', type: 'H' },
    ],
  },
  {
    text: 'How do you feel about rest days?',
    answers: [
      { text: "What's a rest day?", type: 'U' },
      { text: "Necessary evil — I'm already planning the next long run", type: 'M' },
      { text: 'Love them — more time to make plans with friends', type: 'S' },
      { text: 'One or two a week feels perfect', type: 'H' },
    ],
  },
  {
    text: "What's your relationship with your running watch?",
    answers: [
      { text: "It's basically a life support system", type: 'U' },
      { text: 'I check my pace every mile, obsessively', type: 'M' },
      { text: 'I wear it so people know I run', type: 'S' },
      { text: 'I glance at it occasionally', type: 'H' },
    ],
  },
  {
    text: 'Pick your ideal vacation:',
    answers: [
      { text: 'A multi-day hut-to-hut trail adventure', type: 'U' },
      { text: 'A trip timed around a destination marathon', type: 'M' },
      { text: 'Somewhere with great restaurants and good company', type: 'S' },
      { text: 'A mix of exploring and actual relaxing', type: 'H' },
    ],
  },
  {
    text: 'How do you describe running to non-runners?',
    answers: [
      { text: '"It\'s a lifestyle. You wouldn\'t understand."', type: 'U' },
      { text: '"I\'m training for a marathon" — always', type: 'M' },
      { text: '"It\'s mostly an excuse to hang out"', type: 'S' },
      { text: '"It\'s a great workout that doesn\'t take over your life"', type: 'H' },
    ],
  },
  {
    text: "What's in your post-run bag?",
    answers: [
      { text: 'Blister kit, salt tabs, a second lunch', type: 'U' },
      { text: 'Foam roller, compression socks, recovery shake', type: 'M' },
      { text: 'A change of clothes and your brunch reservation', type: 'S' },
      { text: 'Just a towel, honestly', type: 'H' },
    ],
  },
];
