// Static articles data — 之後串接 Notion API 時替換
export const articles = [
  {
    id: 1,
    slug: 'on-brand-restraint',
    title: 'On Brand Restraint',
    titleZh: '論品牌的克制',
    excerpt: 'Why the most effective brand systems are built on what is left out, not what is included.',
    excerptZh: '為什麼最有效的品牌系統，是建立在「留白」而非「填滿」之上。',
    date: '2024-11-15',
    readTime: '6 min',
    tags: ['Branding', 'Design Thinking'],
  },
  {
    id: 2,
    slug: 'typography-as-tone',
    title: 'Typography as Tone of Voice',
    titleZh: '字體作為語氣',
    excerpt: 'How type choices communicate personality before a single word is read.',
    excerptZh: '在讀到任何文字之前，字體選擇如何傳達個性。',
    date: '2024-09-03',
    readTime: '8 min',
    tags: ['Typography', 'Branding'],
  },
  {
    id: 3,
    slug: 'kinfolk-aesthetics',
    title: 'What Kinfolk Got Right',
    titleZh: 'Kinfolk 做對了什麼',
    excerpt: 'Dissecting the visual grammar of a magazine that redefined slow living aesthetics.',
    excerptZh: '解析一本重新定義慢生活美學的雜誌視覺語法。',
    date: '2024-07-20',
    readTime: '10 min',
    tags: ['Editorial', 'Art Direction'],
  },
]

export const getArticleBySlug = (slug) => articles.find(a => a.slug === slug)
