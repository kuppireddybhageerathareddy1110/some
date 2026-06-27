import { BookOpen, Brain, Compass, Database, ServerCog } from 'lucide-react';

export const categories = [
  'Frontend',
  'Backend',
  'System Design',
  'Data & AI',
  'Cloud & DevOps',
] as const;

export const levels = ['Beginner', 'Intermediate', 'Advanced'] as const;

export type Resource = {
  id: string;
  title: string;
  provider: string;
  url: string;
  category: (typeof categories)[number];
  level: (typeof levels)[number];
  format: 'Docs' | 'Course' | 'Guide' | 'Repository' | 'Tutorials';
  duration: string;
  source: 'Official' | 'Community';
  featured?: boolean;
  summary: string;
  whyItMatters: string;
  tags: string[];
};

export const resources: Resource[] = [
  {
    id: 'mdn-learn',
    title: 'MDN Learn Web Development',
    provider: 'MDN',
    url: 'https://developer.mozilla.org/en-US/docs/Learn',
    category: 'Frontend',
    level: 'Beginner',
    format: 'Docs',
    duration: 'Self-paced',
    source: 'Official',
    featured: true,
    summary: 'The strongest browser-first foundation for HTML, CSS, JavaScript, accessibility, and performance.',
    whyItMatters: 'Use this as your web platform baseline before framework-heavy learning.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Accessibility', 'Web Platform'],
  },
  {
    id: 'react-learn',
    title: 'React Learn',
    provider: 'React',
    url: 'https://react.dev/learn',
    category: 'Frontend',
    level: 'Intermediate',
    format: 'Docs',
    duration: 'Self-paced',
    source: 'Official',
    featured: true,
    summary: 'Modern React guidance for components, state, effects, and thinking in UI trees.',
    whyItMatters: 'Best source for React mental models after you understand vanilla web fundamentals.',
    tags: ['React', 'Components', 'State', 'Hooks', 'UI Architecture'],
  },
  {
    id: 'typescript-handbook',
    title: 'TypeScript Handbook',
    provider: 'TypeScript',
    url: 'https://www.typescriptlang.org/docs/handbook/intro.html',
    category: 'Frontend',
    level: 'Intermediate',
    format: 'Docs',
    duration: 'Self-paced',
    source: 'Official',
    summary: 'The main reference for learning static typing, narrowing, generics, and scalable TypeScript patterns.',
    whyItMatters: 'Critical for shipping safer React and Node codebases at scale.',
    tags: ['TypeScript', 'Generics', 'Typing', 'DX'],
  },
  {
    id: 'node-learn',
    title: 'Node.js Learn',
    provider: 'Node.js',
    url: 'https://nodejs.org/en/learn',
    category: 'Backend',
    level: 'Beginner',
    format: 'Docs',
    duration: 'Self-paced',
    source: 'Official',
    featured: true,
    summary: 'Introductory and intermediate material for the Node runtime, async I/O, modules, and core APIs.',
    whyItMatters: 'Good bridge from browser JavaScript to server-side systems.',
    tags: ['Node.js', 'Runtime', 'Async I/O', 'Modules'],
  },
  {
    id: 'fastapi-tutorial',
    title: 'FastAPI Tutorial',
    provider: 'FastAPI',
    url: 'https://fastapi.tiangolo.com/tutorial/',
    category: 'Backend',
    level: 'Intermediate',
    format: 'Guide',
    duration: '6-8 hours',
    source: 'Official',
    summary: 'Practical API design with validation, OpenAPI generation, dependency injection, and async Python.',
    whyItMatters: 'Useful if you want a productive backend path outside Node.',
    tags: ['APIs', 'Python', 'Validation', 'OpenAPI'],
  },
  {
    id: 'postgres-docs',
    title: 'PostgreSQL Current Documentation',
    provider: 'PostgreSQL',
    url: 'https://www.postgresql.org/docs/current/',
    category: 'Backend',
    level: 'Intermediate',
    format: 'Docs',
    duration: 'Reference',
    source: 'Official',
    summary: 'Current PostgreSQL reference with tutorials, SQL, indexing, transactions, and administration topics.',
    whyItMatters: 'A durable backend skill that improves both app design and system design decisions.',
    tags: ['SQL', 'Postgres', 'Indexes', 'Transactions', 'Database'],
  },
  {
    id: 'system-design-primer',
    title: 'System Design Primer',
    provider: 'GitHub',
    url: 'https://github.com/donnemartin/system-design-primer',
    category: 'System Design',
    level: 'Intermediate',
    format: 'Repository',
    duration: '2-4 weeks',
    source: 'Community',
    featured: true,
    summary: 'Well-known structured repository covering scalability, tradeoffs, networking, storage, caching, and interview-style design prompts.',
    whyItMatters: 'A strong index for system design topics when you need breadth fast.',
    tags: ['Scalability', 'Caching', 'Distributed Systems', 'Interviews'],
  },
  {
    id: 'aws-architecture',
    title: 'AWS Architecture Center',
    provider: 'AWS',
    url: 'https://aws.amazon.com/architecture/',
    category: 'System Design',
    level: 'Advanced',
    format: 'Guide',
    duration: 'Reference',
    source: 'Official',
    summary: 'Reference architectures, Well-Architected guidance, and service decision guides for real production systems.',
    whyItMatters: 'Translates abstract design concepts into production infrastructure choices.',
    tags: ['AWS', 'Architecture', 'Reliability', 'Tradeoffs'],
  },
  {
    id: 'git-pro',
    title: 'Pro Git',
    provider: 'Git',
    url: 'https://git-scm.com/book/en/v2',
    category: 'System Design',
    level: 'Beginner',
    format: 'Guide',
    duration: 'Self-paced',
    source: 'Official',
    summary: 'Free, comprehensive Git book covering commit models, branching, remotes, rebasing, and workflows.',
    whyItMatters: 'Version control fluency is a non-negotiable engineering system skill.',
    tags: ['Git', 'Version Control', 'Branching', 'Workflow'],
  },
  {
    id: 'docker-get-started',
    title: 'Docker Get Started',
    provider: 'Docker',
    url: 'https://docs.docker.com/get-started/',
    category: 'Cloud & DevOps',
    level: 'Beginner',
    format: 'Tutorials',
    duration: '45-90 minutes',
    source: 'Official',
    featured: true,
    summary: 'Hands-on walkthrough of container basics, images, Dockerfiles, and shipping apps consistently.',
    whyItMatters: 'Helps you move from local-only code to portable application packaging.',
    tags: ['Docker', 'Containers', 'Images', 'Deployment'],
  },
  {
    id: 'kubernetes-docs',
    title: 'Kubernetes Documentation',
    provider: 'Kubernetes',
    url: 'https://kubernetes.io/docs/',
    category: 'Cloud & DevOps',
    level: 'Advanced',
    format: 'Docs',
    duration: 'Reference',
    source: 'Official',
    summary: 'Canonical guide for pods, workloads, services, deployments, cluster operations, and production concerns.',
    whyItMatters: 'Necessary once your systems or teams outgrow single-service deployment simplicity.',
    tags: ['Kubernetes', 'Orchestration', 'Pods', 'Scaling'],
  },
  {
    id: 'ml-crash-course',
    title: 'Machine Learning Crash Course',
    provider: 'Google',
    url: 'https://developers.google.com/machine-learning/crash-course',
    category: 'Data & AI',
    level: 'Beginner',
    format: 'Course',
    duration: '15+ hours',
    source: 'Official',
    featured: true,
    summary: 'Hands-on ML introduction with videos, exercises, and modern modules including production ML and LLM basics.',
    whyItMatters: 'A strong practical gateway into applied ML without requiring a graduate-level start.',
    tags: ['Machine Learning', 'Regression', 'Classification', 'LLMs'],
  },
  {
    id: 'pytorch-tutorials',
    title: 'PyTorch Tutorials',
    provider: 'PyTorch',
    url: 'https://docs.pytorch.org/tutorials/',
    category: 'Data & AI',
    level: 'Intermediate',
    format: 'Tutorials',
    duration: 'Reference',
    source: 'Official',
    summary: 'Task-oriented tutorials for model training, inference, data loading, distributed workloads, and optimization.',
    whyItMatters: 'Useful once you move from ML concepts into implementation work.',
    tags: ['PyTorch', 'Training', 'Inference', 'Deep Learning'],
  },
  {
    id: 'huggingface-course',
    title: 'Hugging Face Course',
    provider: 'Hugging Face',
    url: 'https://huggingface.co/course',
    category: 'Data & AI',
    level: 'Intermediate',
    format: 'Course',
    duration: 'Self-paced',
    source: 'Official',
    summary: 'Free course covering transformers, datasets, tokenizers, fine-tuning, sharing models, and modern LLM workflows.',
    whyItMatters: 'Great bridge from model usage into open-source AI tooling and deployment patterns.',
    tags: ['Transformers', 'Datasets', 'NLP', 'LLMs'],
  },
];

export const categoryMeta: Record<
  (typeof categories)[number],
  { icon: typeof Compass; tone: string }
> = {
  Frontend: {
    icon: Compass,
    tone: 'rgba(176, 220, 201, 0.45)',
  },
  Backend: {
    icon: Database,
    tone: 'rgba(198, 214, 244, 0.55)',
  },
  'System Design': {
    icon: BookOpen,
    tone: 'rgba(239, 218, 179, 0.55)',
  },
  'Data & AI': {
    icon: Brain,
    tone: 'rgba(219, 198, 245, 0.45)',
  },
  'Cloud & DevOps': {
    icon: ServerCog,
    tone: 'rgba(245, 204, 179, 0.52)',
  },
};

export const learningTracks = [
  {
    id: 'fullstack-core',
    name: 'Full-Stack Core',
    audience: 'For builders shipping apps',
    duration: '4-6 weeks',
    summary:
      'Build a strong path from browser fundamentals to typed frontend work, backend APIs, storage, and deployment packaging.',
    steps: [
      {
        title: 'Master the platform first',
        description:
          'Start with browser primitives before framework abstractions so later choices make sense.',
        outcome: 'Foundation',
        resourceId: 'mdn-learn',
      },
      {
        title: 'Move into component architecture',
        description:
          'Learn modern React state and rendering patterns after you understand HTML, CSS, and JavaScript properly.',
        outcome: 'UI fluency',
        resourceId: 'react-learn',
      },
      {
        title: 'Add type safety early',
        description:
          'Use TypeScript to reduce regressions and make component and API contracts clearer.',
        outcome: 'Reliability',
        resourceId: 'typescript-handbook',
      },
      {
        title: 'Own the backend basics',
        description:
          'Pick up runtime and API concepts so you can model data flow end-to-end.',
        outcome: 'Server thinking',
        resourceId: 'node-learn',
      },
      {
        title: 'Make persistence and packaging real',
        description:
          'Learn relational storage and containers so your apps stop being local-only prototypes.',
        outcome: 'Production base',
        resourceId: 'postgres-docs',
      },
    ],
  },
  {
    id: 'systems-lens',
    name: 'Systems Lens',
    audience: 'For engineers growing into architecture',
    duration: '3-5 weeks',
    summary:
      'Study scalable tradeoffs, infrastructure patterns, reliability thinking, and deployment orchestration in a deliberate order.',
    steps: [
      {
        title: 'Build a tradeoff vocabulary',
        description:
          'Work through the common patterns behind scale, availability, storage, and throughput.',
        outcome: 'Mental models',
        resourceId: 'system-design-primer',
      },
      {
        title: 'Translate theory into cloud patterns',
        description:
          'Use AWS reference architectures to see how abstract design decisions map into production components.',
        outcome: 'Applied design',
        resourceId: 'aws-architecture',
      },
      {
        title: 'Learn portable deployment packaging',
        description:
          'Understand how containers reduce environment drift and simplify release flows.',
        outcome: 'Deployment packaging',
        resourceId: 'docker-get-started',
      },
      {
        title: 'Study orchestration only after containers click',
        description:
          'Kubernetes is much easier once you already understand images, networking, and service boundaries.',
        outcome: 'Scale operations',
        resourceId: 'kubernetes-docs',
      },
    ],
  },
  {
    id: 'applied-ai',
    name: 'Applied AI Builder',
    audience: 'For engineers moving into ML and LLM tooling',
    duration: '4-6 weeks',
    summary:
      'Start with fundamentals, then move into model implementation and open-source LLM tooling without skipping core concepts.',
    steps: [
      {
        title: 'Learn the core ML vocabulary',
        description:
          'Begin with practical introductions to models, evaluation, and data quality rather than jumping straight into fine-tuning.',
        outcome: 'Fundamentals',
        resourceId: 'ml-crash-course',
      },
      {
        title: 'Implement models and workflows',
        description:
          'Use PyTorch tutorials to move from concept to code and understand training loops and inference pipelines.',
        outcome: 'Implementation',
        resourceId: 'pytorch-tutorials',
      },
      {
        title: 'Adopt modern open-source LLM tooling',
        description:
          'Study transformer workflows, datasets, tokenizers, and practical sharing patterns.',
        outcome: 'LLM tooling',
        resourceId: 'huggingface-course',
      },
    ],
  },
] as const;

export const weeklyPlaybook: Array<{
  title: string;
  description: string;
  icon: typeof Compass;
}> = [
  {
    title: 'Monday: Pick one deep topic',
    description:
      'Choose one domain to push forward meaningfully. Avoid carrying five parallel beginner tracks.',
    icon: Compass,
  },
  {
    title: 'Wednesday: Build a small artifact',
    description:
      'Convert at least one resource into code, notes, a diagram, or a prototype so learning compounds.',
    icon: BookOpen,
  },
  {
    title: 'Friday: Review your bookmarks',
    description:
      'Delete stale saves. A smaller active queue beats a giant archive you never revisit.',
    icon: Database,
  },
  {
    title: 'Weekend: Connect systems',
    description:
      'Relate frontend, backend, infra, and data choices together. Engineering maturity comes from those joins.',
    icon: ServerCog,
  },
];
