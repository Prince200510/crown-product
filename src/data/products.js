export const PRODUCTS = [
  {
    id: 'crown-db',
    name: 'Crown DB',
    category: 'dev',
    kind: 'Database',
    platform: 'C++17 file-based database',
    shortTag: 'Embedded database engine',
    description:
      'Crown DB is a lightweight embedded database engine you ship with your application. It stores data on disk in a simple folder layout and comes with an interactive CLI terminal (crownDB.exe) and a C++ wrapper library.',
    accent: '#E59A00',
    status: 'Download available',
    liveUrl: 'https://crown-db.vercel.app/',
    ctaLabel: 'Open the Crown DB site',
    stack: ['C++17', 'Binary .tbl storage', 'SQL subset', 'Crowndb.h'],
    highlights: [
      'Interactive, login-protected CLI terminal (crownDB.exe)',
      'Embeddable C++ wrapper library with the public header Crowndb.h',
      'Databases, tables, inserts, selects and aggregates in a small SQL subset',
      'Zero external runtime dependencies',
    ],
  },
  {
    id: 'crown-sync',
    name: 'Crown Sync',
    category: 'app',
    kind: 'Android + web',
    platform: 'Android app and website',
    shortTag: 'Phone notifications on your laptop',
    description:
      'Crown Sync is a personal notification bridge. Sign in with the same account on your Android phone and laptop, and calls and notifications from the phone show up on the laptop.',
    accent: '#5B21B6',
    status: 'Website live',
    liveUrl: 'https://crown-sync-beryl.vercel.app/',
    ctaLabel: 'Open Crown Sync',
    stack: ['Android app', 'Web app', 'Firebase Cloud Messaging'],
    highlights: [
      'Incoming call alerts on your laptop',
      'Android notifications on your laptop',
      'One account on both devices',
      'Email or Google sign-in',
    ],
  },
  {
    id: 'crown-nutritions',
    name: 'Crown Nutritions',
    category: 'app',
    kind: 'Android',
    platform: 'Android app',
    shortTag: 'Routines and nutrition',
    description:
      "Crown Nutritions tracks your routines and macros, reminds you about routines, and uses AI to predict a food's calories, protein, carbs and more.",
    accent: '#16A34A',
    status: 'Android',
    liveUrl: null,
    stack: ['Android', 'AI nutrition prediction'],
    highlights: [
      'Routine tracking',
      'Macro tracking',
      'AI prediction of calories, protein, carbs and more',
      'Routine reminders',
    ],
  },
  {
    id: 'crown-kit',
    name: 'Crown Kit',
    category: 'dev',
    kind: 'Command line',
    platform: 'Web3 developer CLI',
    shortTag: 'Web3 app scaffolding',
    description:
      'CrownKit is an open-source command-line tool that scaffolds Web3 apps with smart contracts, a React frontend, test suites and deployment scripts for EVM chains.',
    accent: '#9333EA',
    status: 'Open source · v1.0.2',
    liveUrl: 'https://crown-kit.vercel.app/',
    ctaLabel: 'Open the Crown Kit site',
    stack: ['Hardhat', 'Ethers.js', 'Viem', 'Wagmi', 'React', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      '5 project templates, from a basic dApp to DAO governance',
      '8 commands, from create to deploy',
      'Add auth or NFT features with crownkit add',
      'MIT license, no sign-up required',
    ],
  },
  {
    id: 'crown-board',
    name: 'Crown Board',
    category: 'app',
    kind: 'Web canvas',
    platform: 'Web visual workspace',
    shortTag: 'System design canvas',
    description:
      'Crown Board is an infinite, multi-page canvas for architecture blueprints, DBMS schemas, DSA trees, live code cards and tables.',
    accent: '#0F172A',
    status: 'Website live',
    liveUrl: 'https://board0.vercel.app/',
    ctaLabel: 'Open Crown Board',
    stack: ['Infinite canvas', 'Multiple pages', 'Cloud sync'],
    highlights: [
      'UML, ER and DSA kits',
      'Spreadsheet-style tables with formulas',
      'Live code cards',
      'Private and cloud synced',
    ],
  },
  {
    id: 'crown-ledger',
    name: 'CrownLedger',
    category: 'app',
    kind: 'Web app',
    platform: 'Expense & savings tracker',
    shortTag: 'Expenses, budgets & FD vault',
    description:
      'CrownLedger is a personal expense and wealth tracker backed by Firebase Realtime Database. Log daily transactions, set monthly budget caps, inspect an 84-day spending heatmap and cash flow charts, and track bank-wise Fixed Deposits and savings goals.',
    accent: '#22D3EE',
    status: 'Website live',
    liveUrl: 'https://spendp.vercel.app/',
    ctaLabel: 'Open CrownLedger',
    stack: ['React', 'Vite', 'Firebase Realtime DB', 'Analytics charts', 'PWA'],
    highlights: [
      'Daily transactions, balance tracking and monthly budget caps',
      '12-week (84-day) spending heatmap, cash flow spline and category mix',
      'Bank-wise Fixed Deposits (FD) and savings with compounding maturity analysis',
      'User login protected with live Firebase Realtime Database sync',
    ],
  },
];

export const KIT_TEMPLATES = [
  { name: 'Basic dApp', level: 'Beginner', about: 'Simple state reader and writer with a React UI' },
  { name: 'ERC-20 Token', level: 'Intermediate', about: 'Mintable and burnable custom ERC-20 token' },
  { name: 'NFT Marketplace', level: 'Advanced', about: 'ERC-721 collection with listing and trading' },
  { name: 'DAO Governance', level: 'Advanced', about: 'On-chain proposals, voting and execution' },
  { name: 'Escrow Contract', level: 'Intermediate', about: 'Buyer and seller with arbiter resolution' },
];

export const KIT_CHAINS = [
  'Ethereum',
  'Polygon',
  'Arbitrum',
  'Optimism',
  'Avalanche',
  'BNB Chain',
  'Base',
  'Monad',
];

export const KIT_COMMANDS = [
  { name: 'create', about: 'Scaffold a new dApp from templates', usage: 'crownkit create my-app' },
  { name: 'deploy', about: 'Compile and deploy to any EVM chain', usage: 'crownkit deploy' },
  { name: 'wallet', about: 'Generate and inject a burner wallet', usage: 'crownkit wallet' },
  { name: 'compile', about: 'Compile Solidity smart contracts', usage: 'crownkit compile' },
  { name: 'test', about: 'Run Hardhat unit test suites', usage: 'crownkit test' },
  { name: 'add', about: 'Add feature plugins such as auth or NFT', usage: 'crownkit add auth' },
  { name: 'doctor', about: 'Diagnose environment and RPC health', usage: 'crownkit doctor' },
  { name: 'clean', about: 'Clear build artifacts and cache', usage: 'crownkit clean' },
];

export const SUITE_STATS = [
  { value: '6', suffix: '', label: 'Products', detail: 'Developer tools, web, finance & Android' },
  { value: '<0.4', suffix: 'ms', label: 'Crown DB local read', detail: 'C++17 engine' },
  { value: '8', suffix: '', label: 'Crown Kit commands', detail: 'From create to deploy' },
  { value: '5', suffix: '', label: 'Crown Kit templates', detail: 'Beginner to advanced' },
];
