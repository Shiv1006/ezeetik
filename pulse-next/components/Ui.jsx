"use client";
import { useEffect } from "react";
import { useApp } from "@/lib/app-context";
import { CAT_ICON } from "@/lib/constants";
import Image from "next/image";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  BarChart3,
  BookOpen,
  Brain,
  Briefcase,
  Check,
  ChevronDown,
  Circle,
  Clapperboard,
  Copy,
  Film,
  Flame,
  FlaskConical,
  Gamepad2,
  Globe,
  GraduationCap,
  GripVertical,
  Hash,
  Headphones,
  Heart,
  HeartPulse,
  Laptop,
  Leaf,
  LockKeyhole,
  Mail,
  MessageCircle,
  MessageSquare,
  PartyPopper,
  Pencil,
  Plane,
  Shirt,
  Sparkles,
  Star,
  Target,
  Trash2,
  TrendingUp,
  Trophy,
  Type,
  Users,
  Utensils,
  Vote,
  Wallet,
  X,
} from "lucide-react";

const ICONS = {
  alert: AlertTriangle,
  lock: LockKeyhole,
  check: Check,
  circle: Circle,
  chevronDown: ChevronDown,
  text: Type,
  hash: Hash,
  mail: Mail,
  bars: BarChart3,
  arrowUp: ArrowUp,
  arrowDown: ArrowDown,
  copy: Copy,
  pencil: Pencil,
  trash: Trash2,
  grip: GripVertical,
  x: X,
  star: Star,
  laptop: Laptop,
  graduation: GraduationCap,
  briefcase: Briefcase,
  message: MessageSquare,
  flask: FlaskConical,
  users: Users,
  heartPulse: HeartPulse,
  leaf: Leaf,
  clapperboard: Clapperboard,
  trophy: Trophy,
  gamepad: Gamepad2,
  vote: Vote,
  plane: Plane,
  utensils: Utensils,
  heart: Heart,
  sparkles: Sparkles,
  brain: Brain,
  wallet: Wallet,
  shirt: Shirt,
  film: Film,
  headphones: Headphones,
  globe: Globe,
  book: BookOpen,
  trending: TrendingUp,
  poll: MessageCircle,
  party: PartyPopper,
  target: Target,
  flame: Flame,
};

export function Icon({ name, size = 16, strokeWidth = 1.65, ...props }) {
  const Component = ICONS[name] || Circle;
  return <Component size={size} strokeWidth={strokeWidth} aria-hidden="true" {...props} />;
}

export function CategoryIcon({ category, size = 20, strokeWidth = 1.65, className = "" }) {
  const iconKey = CAT_ICON[category] || "sparkles";
  return <Icon name={iconKey} size={size} strokeWidth={strokeWidth} className={className} />;
}

export function StatusDot({ tone = "good" }) {
  return <span className={`status-dot status-dot-${tone}`} aria-hidden="true" />;
}

export function Loading() {
  return (
    <div className="wrap page"><div className="empty"><div className="spinner" />Loading…</div></div>
  );
}

export function Fail({ error, onRetry }) {
  return (
    <div className="wrap page">
      <div className="card empty">
        <div className="big icon-status"><Icon name="alert" size={32} strokeWidth={1.5} /></div>
        <b>Something went wrong</b>
        <p className="small" style={{ margin: ".5rem 0 1.25rem" }}>{String((error && error.message) || error)}</p>
        <button className="btn btn-k" onClick={onRetry}>Try again</button>
      </div>
    </div>
  );
}

export function NeedAuth({ msg }) {
  const { authModal } = useApp();
  useEffect(() => { authModal("in"); /* eslint-disable-next-line */ }, []);
  return (
    <div className="wrap page">
      <div className="card empty">
        <div className="big icon-status"><Icon name="lock" size={32} strokeWidth={1.5} /></div>
        <p style={{ marginBottom: "1.25rem" }}>{msg}</p>
        <button className="btn btn-p" onClick={() => authModal("in")}>Sign in / Sign up</button>
      </div>
    </div>
  );
}

export function Logo() {
  return (
    <Image
      src="/logo/Ezeetik%20Survey%20Insights%20Logo%20(1).png"
      alt="EzeeTik"
      width={1672}
      height={941}
      sizes="148px"
      className="brand-image"
      priority
    />
  );
}
