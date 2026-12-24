/* oxlint-disable unicorn/numeric-separators-style */

// mock on dev mode. ain't no time to wait
export const DevMock = [
  {
    title: 'The Clean Coder',
    subtitle: 'A Code of Conduct for Professional Programmers',
    url: 'https://literal.club/book/the-clean-coder-bk300',
    cover: 'https://assets.literal.club/2/ckhfmm2h373260yabme04vn9s.jpg',
    author: ['Robert C. Martin'],
  },
];

// Book cover for those that doesn't have covers in Literal
export const BookCover = {
  'tom-greenwood-sustainable-web-design-90039':
    'https://sustainablewebdesign.org/wp-content/uploads/2021/01/SWD-Tom-Greenwood-Cover.jpg',
  'gerard-beekmans-matthew-burgess-bruce-dubbs-linux-from-scratch-lfs-ng64v':
    'https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1170937333i/78387.jpg',
};

// A good reason why I did this instead of using the API is because the existence of `Algorithms for Modern Hardware`
export const BOOKS = {
  2023: [
    {
      title: 'The Clean Coder',
      author: 'Robert C. Martin',
      link: 'https://literal.club/book/the-clean-coder-bk300',
    },
    {
      title: 'Algorithms for Modern Hardware',
      author: 'Sergey Slotin',
      link: 'https://en.algorithmica.org/hpc/',
    },
    {
      title: 'The Pragmatic Programmer',
      author: 'Andrew Hunt & Dave Thomas',
      link: 'https://literal.club/book/the-pragmatic-programmer-f735w',
    },
    {
      title: 'Non Violent Communication',
      author: 'Marshall B. Rosenberg',
      link: 'https://literal.club/book/marshall-b-rosenberg-non-violent-communication-a-language-of-life-0xnv8',
    },
    {
      title: 'INSPIRED',
      author: 'Marthy Cagan',
      link: 'https://literal.club/book/inspired-qoqb4',
    },
    {
      title: 'Clean Code',
      author: 'Robert C. Martin',
      link: 'https://literal.club/book/clean-code-ewxiz',
    },
  ],
  2024: [
    {
      title: 'Cold Case Christianity',
      author: 'J. Warner Wallace',
      link: 'https://literal.club/book/j-warner-wallace-cold-case-christianity-fpe98',
    },
    {
      title: 'The Passionate Programmer',
      author: 'Chad Fowler',
      link: 'https://literal.club/book/the-passionate-programmer-9xgce',
    },
    {
      title: 'Refactoring UI',
      author: 'Adam Wathan & Steve Schoger',
      link: 'https://literal.club/book/adam-wathan-steve-schoger-refactoring-ui-8k1eh',
    },
    {
      title: 'System Design Interview',
      author: 'Alex Xu',
      link: 'https://literal.club/book/alex-xu-system-design-interview-an-insiders-guide-i97ig',
    },
    {
      title: '100 Go Mistakes',
      author: 'Teiva Harsanyi',
      link: 'https://literal.club/book/teiva-harsanyi-100-go-mistakes-how-to-avoid-them-ix8kd',
    },
  ],
  2025: [
    {
      title: 'The 48 Laws of Power',
      author: 'Robert Greene',
      link: 'https://literal.club/book/the-48-laws-of-power-16lji',
    },
    {
      title: 'Five Lines of Code',
      author: 'Christian Clausen',
      link: 'https://literal.club/book/christian-clausen-five-lines-of-code-ncxwu',
    },
    {
      title: 'Atomic Habits',
      author: 'James Clear',
      link: 'https://literal.club/book/james-clear-atomic-habits-q5py4',
    },
    {
      title: 'The Effective Engineer',
      author: 'Edmond Lau',
      link: 'https://literal.club/book/the-effective-engineer-ejzfd',
    },
    {
      title: 'Deep Work',
      author: 'Cal Newport',
      link: 'https://literal.club/book/deep-work-wbun9',
    },
    {
      title: 'Sustainable Web Design',
      author: 'Tom Greenwood',
      link: 'https://literal.club/book/tom-greenwood-sustainable-web-design-90039',
    },
    {
      title: 'Composing Software',
      author: 'Eric Elliot',
      link: 'https://literal.club/book/composing-software-61c3y',
    },
    {
      title: "The Software Engineer's Guidebook",
      author: 'Gergely Orosz',
      link: 'https://literal.club/book/gergely-orosz-the-software-engineers-guidebook-yo7o5',
    },
    {
      title: 'Developer Experience',
      author: 'Addy Osmani',
      link: 'https://literal.club/book/addy-osmani-developer-experience-bz478',
    },
    {
      title: 'How to Win Friends and Influence People',
      author: 'Dale Carnegie',
      link: 'https://literal.club/book/dale-carnegie-general-press-how-to-win-friends-and-influence-people-ogkr9',
    },
  ],
  2026: [
    {
      title: 'The Subtle Art of Not Giving a F*ck',
      author: 'Mark Manson',
      link: 'https://literal.club/book/mark-manson-the-subtle-art-of-not-giving-a-fck-c3rqp',
    },
    {
      title: 'Everything is F*cked',
      author: 'Mark Manson',
      link: 'https://literal.club/book/everything-is-fcked-pq0yz',
    },
    {
      title: 'Linux from Scratch',
      author: 'Matthew Burgess',
      link: 'https://literal.club/book/gerard-beekmans-matthew-burgess-bruce-dubbs-linux-from-scratch-lfs-ng64v',
    },
    {
      title: 'Practical Malware Analysis',
      author: 'Michael Sikorski & Andrew Honig',
      link: 'https://literal.club/book/michael-sikorski-andrew-honig-practical-malware-analysis-q8hhx',
    },
    {
      title: 'Who Moved My Cheese?',
      author: 'Spencer Johnson',
      link: 'https://literal.club/book/who-moved-my-cheese-c81r2',
    },
    {
      title: 'The Obstacle is The Way',
      author: 'Ryan Holiday',
      link: 'https://literal.club/book/the-obstacle-is-the-way-8ouzo',
    },
    {
      title: 'Designing Data-Intensive Applications',
      author: 'Martin Kleppman',
      link: 'https://literal.club/book/designing-data-intensive-applications-9u0jb',
    },
  ],
};
