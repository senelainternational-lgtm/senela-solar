import {
  Search,
  TrendingUp,
  MonitorSmartphone,
  Instagram,
  PlayCircle,
  FileText,
  Megaphone,
  ShoppingCart,
  Palette,
  Code,
  LayoutTemplate,
  Target,
  Rocket,
  BarChart3,
  Lightbulb,
  MessagesSquare,
  SlidersHorizontal,
  MousePointerClick,
  RefreshCw,
  Compass,
  Sparkles,
} from 'lucide-react';

// Maps an icon key (used in src/data files) to a Lucide icon.
const map = {
  'google-ads': Target,
  youtube: PlayCircle,
  social: Instagram,
  content: FileText,
  'facebook-ads': Megaphone,
  seo: Search,
  agency: Sparkles,
  web: MonitorSmartphone,
  software: Code,
  ecommerce: ShoppingCart,
  wordpress: LayoutTemplate,
  design: Palette,
  // process
  search: Search,
  strategy: Compass,
  rocket: Rocket,
  chart: BarChart3,
  // why choose us
  data: BarChart3,
  idea: Lightbulb,
  chat: MessagesSquare,
  custom: SlidersHorizontal,
  conversion: MousePointerClick,
  optimize: RefreshCw,
  growth: TrendingUp,
};

export default function ServiceIcon({ name, size = 24, strokeWidth = 1.8 }) {
  const Icon = map[name] || Sparkles;
  return <Icon size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
}
