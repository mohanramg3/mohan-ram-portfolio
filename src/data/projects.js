export const projectCategories = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web Development' },
  { id: 'ai', label: 'AI / Intelligent Systems' },
  { id: 'app', label: 'Application Development' },
  { id: 'other', label: 'Other Projects' },
];

export const projects = [
  {
    id: 'parcel-portal',
    title: 'Parcel Portal',
    subtitle: 'Web Application',
    category: 'web',
    description:
      'A parcel management application designed for offices, residential buildings, hotels, and apartments.',
    technologies: ['PHP', 'HTML', 'CSS', 'JavaScript', 'SQL'],
    image: 'https://images.pexels.com/photos/6169055/pexels-photo-6169055.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    featured: true,
    github: '',
    demo: '',
    overview:
      'A parcel management application designed for offices, residential buildings, hotels, and apartments. The application helps record received parcels, track their status, monitor handovers, and manage returned packages to reduce missed deliveries.',
    problem:
      'Shared spaces such as offices, apartments, and hotels receive large numbers of parcels daily. Without a central system, parcels are easily misplaced, handovers go unrecorded, and residents or staff waste time searching for deliveries.',
    solution:
      'A central web application where front-desk staff can log every incoming parcel, track its status through delivery and handover, and manage returned packages. Each parcel has a clear status trail, reducing missed deliveries and disputes.',
    features: [
      'Record received parcels with recipient and sender details',
      'Track parcel status from arrival to handover',
      'Monitor pending, delivered, and returned packages',
      'Manage returned packages with clear reason tracking',
      'Search and filter parcels by status or recipient',
    ],
    architecture: [
      'Front-end interface built with HTML, CSS, and JavaScript',
      'Back-end logic handled with PHP',
      'Relational database using SQL for parcel and user records',
    ],
    challenges: [
      'Designing a status flow that reflects real front-desk workflows rather than forcing a rigid process.',
      'Keeping the interface simple enough for non-technical staff to use without training.',
    ],
    learnings: [
      'Practical experience building a full-stack CRUD application end to end.',
      'Understanding how real operational workflows translate into application states.',
    ],
    screenshots: [],
  },
  
  {
    id: 'synapse-ai-atlas-crm',
    title: 'Synapse AI / Atlas CRM',
    subtitle: 'AI-Assisted Project Management Application',
    category: 'ai',
    description:
      'An RAG-based application designed to support AI-assisted project management and project knowledge retrieval.',
    technologies: ['AI', 'RAG', 'Project Management', 'Knowledge Retrieval', 'CRM'],
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    featured: true,
    github: '',
    demo: '',
    overview:
      'An RAG-based application designed to support AI-assisted project management and project knowledge retrieval. The system includes project document ingestion, task generation, role-based access, developer task tracking, and project knowledge querying.',
    problem:
      'Project knowledge is scattered across documents, meeting notes, and tasks. Team members spend significant time searching for context, and project managers manually extract action items from long documents.',
    solution:
      'A system where project documents are ingested and indexed so they can be queried naturally. AI assistance helps generate tasks from project context, while role-based access keeps information visible to the right people only.',
    features: [
      'Project document ingestion and indexing',
      'AI-assisted task generation from project context',
      'Role-based access control',
      'Developer task tracking',
      'Natural-language querying of project knowledge',
    ],
    architecture: [
      'RAG (Retrieval-Augmented Generation) pipeline for document understanding',
      'Knowledge retrieval layer over project documents',
      'CRM-style interface for project and task management',
    ],
    challenges: [
      'Designing an ingestion flow that keeps project knowledge current and retrievable.',
      'Balancing AI-generated suggestions with clear, human-reviewable task structures.',
    ],
    learnings: [
      'Hands-on experience with RAG architecture and LLM integration.',
      'How intelligent systems can sit inside everyday project management workflows.',
    ],
    screenshots: [],
  },
  
  {
    id: 'blog-post-app',
    title: 'Blog Post App',
    subtitle: 'Mobile Blogging & Personal Notes',
    category: 'app',
    description:
      'A mobile application that allows users to share personal updates and maintain notes in one convenient space.',
    technologies: ['Flutter', 'Dart', 'Firebase'],
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQElg2DRuEF35InMPA3zsTWNxEoY3u6eSzPGfKoy-55Sw&s=10',
    featured: false,
    github: '',
    demo: '',
    overview:
      'Blog Post App is a mobile application developed to provide users with a simple space for sharing updates and managing personal notes. Built using Flutter and Firebase, the application combines lightweight content publishing with convenient note-taking functionality.',
    problem:
      'Users often switch between different applications to share personal updates and maintain quick notes. A unified mobile experience can make these everyday activities more convenient.',
    solution:
      'The application brings posting updates and adding notes into a single mobile interface, supported by Firebase for backend connectivity.',
    features: [
      'Create and publish personal updates',
      'Add and maintain personal notes',
      'Mobile-first application interface',
      'Firebase-connected application workflow',
    ],
    architecture: [
      'Flutter and Dart for cross-platform mobile UI development',
      'Firebase integration for backend data operations',
      'User interaction flow for posting updates and managing notes',
    ],
    challenges: [
      'Designing a convenient interface for both posting and note-taking activities.',
      'Integrating application functionality with Firebase services.',
    ],
    learnings: [
      'Practical experience in Flutter and Dart application development.',
      'Understanding Firebase integration in mobile applications.',
      'Designing mobile interfaces around everyday user needs.',
    ],
    screenshots: [],
  },

  {
    id: 'taxi-route-optimization',
    title: 'Taxi Route Optimization',
    subtitle: 'Machine Learning & Intelligent Route Analysis',
    category: 'ai',
    description:
      'An intelligent route-analysis application that explores optimal taxi routes between destinations using Q-Learning.',
    technologies: ['React JS', 'Machine Learning', 'Q-Learning'],
    image: 'https://i.ytimg.com/vi/DwGOkXpMAAk/maxresdefault.jpg',
    featured: false,
    github: '',
    demo: '',
    overview:
      'Taxi Route Optimization is a project focused on analyzing routes between destinations using Q-Learning, a reinforcement learning technique. The project explores how an intelligent agent can learn route-selection strategies through a reward-based approach.',
    problem:
      'Selecting an efficient route between destinations can involve evaluating multiple possible paths. A learning-based approach provides an opportunity to explore intelligent route decisions.',
    solution:
      'The project applies Q-Learning to analyze route alternatives and identify a suitable route based on the learned reward structure. React JS is used to build the application interface.',
    features: [
      'Destination-based route analysis',
      'Q-Learning-based route selection',
      'Exploration of alternative paths',
      'Interactive React JS interface',
    ],
    architecture: [
      'React JS for the user interface',
      'Q-Learning algorithm for route optimization logic',
      'Reward-based learning approach for route analysis',
    ],
    challenges: [
      'Understanding how reward values influence route-selection behavior.',
      'Representing route analysis in a user-friendly interface.',
    ],
    learnings: [
      'Fundamentals of reinforcement learning and Q-Learning.',
      'Applying machine learning concepts to a route optimization problem.',
      'Integrating algorithmic logic with a React JS interface.',
    ],
    screenshots: [],
  },

  {
    id: 'balance-buddy',
    title: 'Balance Buddy',
    subtitle: 'Fitness & Workout Web Application',
    category: 'web',
    description:
      'A fitness-oriented web application designed to support gym and workout enthusiasts in their fitness journey.',
    technologies: ['Python', 'Django', 'HTML', 'CSS'],
    image: 'https://cdn.dribbble.com/userupload/44754446/file/e38ca0cc803829cde79b91343267f36a.jpg?resize=752x&vertical=center',
    featured: false,
    github: '',
    demo: '',
    overview:
      'Balance Buddy is a fitness-focused web application developed to serve as a companion for people interested in gym activities and workouts. The project explores how web technologies can support a fitness-oriented digital experience.',
    problem:
      'Fitness enthusiasts need a convenient digital space that supports their workout-related interests and helps them engage with fitness information.',
    solution:
      'The project uses Python and Django to build a fitness-oriented web application with a user-friendly interface focused on gym and workout enthusiasts.',
    features: [
      'Fitness-focused web application',
      'Workout-oriented user experience',
      'Python and Django-based application structure',
      'Web interface for fitness-related activities',
    ],
    architecture: [
      'Python for application logic',
      'Django for web application development',
      'HTML and CSS for interface structure and styling',
    ],
    challenges: [
      'Structuring a web application around a fitness-related use case.',
      'Combining backend functionality with a clear user interface.',
    ],
    learnings: [
      'Practical application development using Python and Django.',
      'Understanding the structure of a web-based application.',
      'Designing a domain-focused user experience.',
    ],
    screenshots: [],
  },

  {
    id: 'foodie-search-engine',
    title: 'Foodie',
    subtitle: 'Food Search & Nutritional Information',
    category: 'web',
    description:
      'A food search engine that provides detailed food information and nutritional values through a Python and Django web application.',
    technologies: ['Python', 'Django', 'HTML', 'CSS'],
    image: 'https://thumbs.dreamstime.com/b/nutrition-health-isolated-cartoon-vector-illustration-medical-education-food-pyramid-learn-healthy-eating-plate-ingredients-261545255.jpg',
    featured: false,
    github: '',
    demo: '',
    overview:
      'Foodie is a food-focused search engine developed to help users explore food items and view their nutritional information. The application emphasizes information discovery through a structured web interface.',
    problem:
      'Finding detailed information about food items and their nutritional values can require navigating multiple sources.',
    solution:
      'Foodie provides a centralized web interface for searching food-related information and presenting detailed nutritional values.',
    features: [
      'Food item search',
      'Detailed food information views',
      'Nutritional value presentation',
      'Python and Django web application',
    ],
    architecture: [
      'Python for application logic',
      'Django for backend web development',
      'HTML and CSS for the search and information interface',
    ],
    challenges: [
      'Organizing food information into a clear and readable presentation.',
      'Building a useful search-oriented web experience.',
    ],
    learnings: [
      'Building search-oriented applications using Django.',
      'Structuring information for clear user presentation.',
      'Developing web applications around a specific domain.',
    ],
    screenshots: [],
  },

  {
    id: 'image-generator',
    title: 'Image Generator',
    subtitle: 'Image Discovery Web Application',
    category: 'web',
    description:
      'A React JS application that helps users fetch and discover images based on their search needs, with a focus on watermark-free results.',
    technologies: ['React JS', 'JavaScript', 'HTML', 'CSS'],
    image: 'https://storage.ghost.io/c/5c/9e/5c9e8aed-b496-4ee3-ab9c-d1f57e27302b/content/images/size/w800/format/webp/2026/01/54a8e6ef-1e08-4915-867a-24d31085d865.png',
    featured: false,
    github: '',
    demo: '',
    overview:
      'Image Generator is a React JS-based image discovery application developed to help users find visual assets based on their requirements. The project focuses on simplifying image retrieval through a web interface.',
    problem:
      'Finding suitable visual assets for different needs can involve manually searching through multiple image sources.',
    solution:
      'The application provides a search-driven interface for retrieving images according to user requirements, with a focus on watermark-free image results.',
    features: [
      'Search images based on user requirements',
      'Image retrieval through a web interface',
      'Visual image discovery experience',
      'React JS-based interactive interface',
    ],
    architecture: [
      'React JS for component-based UI development',
      'JavaScript for application interactions',
      'Image retrieval integration for displaying search results',
    ],
    challenges: [
      'Creating an intuitive interface for image discovery.',
      'Integrating image retrieval functionality into a React application.',
    ],
    learnings: [
      'React JS component-based development.',
      'Working with image retrieval and external integrations.',
      'Creating interactive search-oriented user interfaces.',
    ],
    screenshots: [],
  },
];
