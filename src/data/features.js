import {
  SquareTerminal,
  Package,
  FolderTree,
  Database,
  PhoneCall,
  Bell,
  UserCheck,
  Cloud,
  ListChecks,
  ChartPie,
  ScanSearch,
  AlarmClock,
  LayoutTemplate,
  Command,
  Puzzle,
  Scale,
  Network,
  Table2,
  CodeXml,
  Lock,
} from 'lucide-react';

/* Four facts shown under each demo */
export const FEATURES = {
  'crown-db': [
    { icon: SquareTerminal, title: 'Login-protected CLI', text: 'Register, sign in and run queries inside crownDB.exe' },
    { icon: Package, title: 'C++ wrapper', text: 'Use it from your own program through the Crowndb.h header' },
    { icon: FolderTree, title: 'Plain folders', text: 'Each database is a folder and each table is a binary .tbl file' },
    { icon: Database, title: 'SQL subset', text: 'Create, insert, select and aggregate. It is not MySQL compatible' },
  ],
  'crown-sync': [
    { icon: PhoneCall, title: 'Call alerts', text: 'An incoming call on your phone shows up on your laptop' },
    { icon: Bell, title: 'Notifications', text: 'Android notifications reach the laptop while you work' },
    { icon: UserCheck, title: 'One account', text: 'Sign in on both devices with email or Google' },
    { icon: Cloud, title: 'Firebase delivery', text: 'Alerts travel through Firebase Cloud Messaging' },
  ],
  'crown-nutritions': [
    { icon: ListChecks, title: 'Routine tracking', text: 'Keep your daily routines in one list and tick them off' },
    { icon: ChartPie, title: 'Macro tracking', text: 'Follow protein, carbs and more through the day' },
    { icon: ScanSearch, title: 'AI food estimate', text: 'Predicts calories, protein, carbs and more for a food' },
    { icon: AlarmClock, title: 'Reminders', text: 'Get reminded about a routine' },
  ],
  'crown-kit': [
    { icon: LayoutTemplate, title: '5 templates', text: 'From a basic dApp to DAO governance' },
    { icon: Command, title: '8 commands', text: 'Create, compile, test, deploy and more' },
    { icon: Puzzle, title: 'Add features', text: 'Plug in extras such as auth or NFT with crownkit add' },
    { icon: Scale, title: 'Open source', text: 'MIT licensed, with no sign-up required' },
  ],
  'crown-board': [
    { icon: Network, title: 'Diagram kits', text: 'Ready-made UML, ER and DSA building blocks' },
    { icon: CodeXml, title: 'Live code cards', text: 'Keep code beside the diagram it explains' },
    { icon: Table2, title: 'Tables with formulas', text: 'Work out totals directly on the canvas' },
    { icon: Lock, title: 'Private and synced', text: 'Your boards are private and cloud synced' },
  ],
};
