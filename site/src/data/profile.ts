export const profile = {
  name: 'Yu Liu',
  chineseName: '刘昱',
  title: 'Staff Software Engineer & Modeling Tech Lead',
  location: 'San Francisco Bay Area',
  description: 'Yu Liu (刘昱), Staff Software Engineer and Modeling Tech Lead at Google. Machine learning, large-scale AI systems, and computational biology. Ph.D., UC Irvine.',
  linkedin: 'https://www.linkedin.com/in/yu-liu-extrainfo/',
  github: 'https://github.com/darlliu',
  scholar: 'https://scholar.google.com/citations?user=4CDnUJEAAAAJ&hl=en',
};

export const focus = [
  { title: 'Learning from sequences', label: 'REPRESENTATION LEARNING', text: 'Transformer architectures that turn long user journeys into useful representations, with the efficiency that real-time systems demand.', tags: ['Transformers', 'User modeling', 'Efficient training'] },
  { title: 'Making relevance work', label: 'RANKING & DISTILLATION', text: 'Loss design, knowledge distillation, and ranking systems. Connecting better modeling ideas to better outcomes in production.', tags: ['Loss engineering', 'Search & ranking', 'Distillation'] },
  { title: 'Evaluating generative systems', label: 'GENERATIVE AI', text: 'Modeling, inference, and evaluation for generative AI. Designing experiments that distinguish promising ideas from dependable outcomes.', tags: ['LLMs', 'Inference', 'Evaluation'] },
];

export const experience = [
  { company: 'Google', dates: '2021 — present', role: 'Staff Software Engineer · Modeling Tech Lead', text: 'Leading and co-leading modeling and engineering work across user representation, ranking, knowledge distillation, and applied generative AI in Ads.', details: ['Led and co-led successive generations of transformer-based user modeling, from experiments through production integration.', 'Applied layer distillation to make training across model generations more efficient.', 'Built reusable inference and evaluation infrastructure, with components adopted by partner teams.'] },
  { company: 'LinkedIn', dates: '2018 — 2021', role: 'Senior Software Engineer · Core Search', text: 'Built entity search, query auto-completion, and multi-vertical blending for a global professional network.', details: ['Led architecture for a blending layer in type-ahead instant search.', 'Worked across modeling and the systems that serve search results.'] },
  { company: 'UC Irvine', dates: '2013 — 2018', role: 'Graduate Researcher · Baldi Group', text: 'Applied statistical machine learning to high-throughput biological data, with research spanning circadian rhythms, metabolism, and RNA-binding proteins.', details: ['Ph.D. in Computer Science, 2018.', 'Research published in Cell, Cell Metabolism, PNAS, and Nature Communications.'] },
];

export const workHighlights = [
  { title: 'From a model to a working system', text: 'My work spans representation learning, experiment design, and the data and serving paths that make a model usable. I have led and co-led user-modeling work across multiple model generations.' },
  { title: 'Making good ideas practical', text: 'I develop and productionize ranking-loss and distillation methods, adapting useful techniques to real constraints. Implementation, evaluation, and reliable rollout are substantial parts of that work.' },
  { title: 'Foundations other teams can build on', text: 'I build reusable modeling and inference components, document the assumptions behind them, and help partner teams adopt them. The aim is useful work that lasts beyond one experiment.' },
];

export const recognition = [
  { title: 'Google Tech Impact Award', year: '2024', detail: '' },
  { title: 'Ads Tech Impact Award', year: '2023', detail: '' },
  { title: 'SAGE Excellence Award · Innovation', year: 'Q1 2025', detail: 'First Runner-Up' },
];
