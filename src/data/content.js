export const profile = {
  name: 'Anfal Saidi',
  email: 'Anfalsaidi2005@gmail.com',
  cv: './Anfal_Saidi_CV.pdf',
  links: [
    { label: 'GitHub', url: 'https://github.com/anfal-dev-s' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/anfal-saidi-9482a744a/' },
    { label: 'Instagram', url: 'https://www.instagram.com/_anfal._/' },
    { label: 'Telegram', url: 'https://t.me/anfal20005' },
    { label: 'WhatsApp', url: 'https://wa.me/213792510749' },
  ],
}
export const nav = [
  ['home', 'Home'],
  ['about', 'About'],
  ['projects', 'Projects'],
  ['cv', 'CV'],
  ['blog', 'Blog'],
  ['photos', 'Photos'],
  ['certificates', 'Certificates'],
  ['contact', 'Contact'],
]
export const skills = [
  ['Frontend', ['HTML5', 'CSS3', 'JavaScript', 'React']],
  ['Programming languages', ['C', 'Java', 'Python', 'JavaScript', 'PHP']],
  ['Computer science and databases', ['Data structures and algorithms', 'Database management', 'Problem solving', 'Debugging']],
  ['Game development', ['Unity', '2D game development']],
  ['Tools and AI assistants', ['Git', 'GitHub', 'ChatGPT', 'Google Gemini', 'DeepSeek', 'Claude']],
  ['Design', ['UI/UX design', 'Graphic design', 'Illustration', 'Photography']],
]
// Add `repo` or `demo` URLs when you have them. Empty links are not rendered.
export const projects = [
  { name: 'Doify', image: '/projects/doify.png', tech: ['React', 'JavaScript'], repo: '', demo: '',
    problem: 'Studying alone makes it easy to lose track of time and tasks.',
    solution: 'A study timer and task list combined with profiles, chat, posts and competitions among friends.' },
  { name: 'Scientific Calculator', image: '/projects/calculator.png', tech: ['HTML', 'CSS', 'JavaScript'], repo: '', demo: 'https://anfal-dev-s.github.io/calculator/',
    problem: 'Basic calculators cannot handle advanced maths or show a function’s shape.',
    solution: 'Performs advanced calculations and graphs functions in the browser.' },
  { name: 'Artivo', image: '/projects/artivo.png', tech: ['HTML', 'CSS', 'JavaScript'], repo: '', demo: '',
    problem: 'A quick sketch should not require installing software.',
    solution: 'A web drawing application with digital tools and an interactive workspace.' },
  { name: 'Flappy Bird', image: '/projects/flappy-bird.png', tech: ['Unity'], repo: '', demo: '',
    problem: 'A practical way to learn how a 2D game is built.',
    solution: 'A 2D game inspired by Flappy Bird.' },
]
export const travelPhotos = [
  { id: 'trip-photo-1', image: '/trips/1.jpg', alt: 'A city street with the Park Mall and nearby buildings', caption: '' },
  { id: 'trip-photo-2', image: '/trips/2.jpg', alt: 'Algeria’s Maqam Echahid monument with palm trees', caption: '' },
  { id: 'trip-photo-3', image: '/trips/3.jpg', alt: 'A blue metro train at a station platform', caption: '' },
  { id: 'trip-photo-4', image: '/trips/4.jpg', alt: 'A pointed monument with a portrait and Algerian flag', caption: '' },
  { id: 'trip-photo-5', image: '/trips/5.jpg', alt: 'A modern illuminated entrance at night', caption: '' },
  { id: 'trip-photo-6', image: '/trips/6.jpg', alt: 'A scenic view of the sea and mountains from a white street', caption: '' },
]

export const certificates = [
  {
    id: 'android-programming',
    title: 'Android Application Programming',
    issuer: 'Edraak',
    date: '2023-11-02',
    image: '/Certificates/1.png',
    alt: 'Edraak certificate for Android Application Programming',
  },
  {
    id: 'electronic-games-design',
    title: 'Electronic games design',
    issuer: 'M3aarf',
    date: '2023-08-11',
    image: '/Certificates/2.jpg',
    alt: 'M3aarf certificate for Electronic games design',
  },
  {
    id: 'photographer',
    title: 'Photographer',
    issuer: 'M3aarf',
    date: '2023-08-10',
    image: '/Certificates/3.jpg',
    alt: 'M3aarf certificate for Photographer',
  },
  {
    id: 'english-through-the-story',
    title: 'English through the story',
    issuer: 'M3aarf',
    date: '2023-08-08',
    image: '/Certificates/4.jpg',
    alt: 'M3aarf certificate for English through the story',
  },
  {
    id: 'photoshop-basics',
    title: 'Photoshop basics',
    issuer: 'M3aarf',
    date: '2023-08-11',
    image: '/Certificates/5.jpg',
    alt: 'M3aarf certificate for Photoshop basics',
  },
]
