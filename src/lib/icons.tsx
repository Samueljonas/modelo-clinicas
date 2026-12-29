import type { LucideIcon, LucideProps } from "lucide-react";
import {
  Accessibility,
  Award,
  BadgeCheck,
  Building2,
  Calendar,
  CalendarCheck,
  Car,
  CheckCircle2,
  Clock,
  Cpu,
  Gem,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Mail,
  MapPin,
  MessageCircle,
  Microscope,
  Navigation,
  Phone,
  ScanLine,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Stethoscope,
  Sun,
  Syringe,
  ThumbsUp,
  UserCheck,
  Users,
  Wand2,
} from "lucide-react";
import type { IconName, SocialPlatform } from "@/config/clinic";

export const ICON_MAP: Record<IconName, LucideIcon> = {
  Sparkles,
  Smile,
  ScanLine,
  Syringe,
  HeartPulse,
  Stethoscope,
  Gem,
  Sun,
  Wand2,
  ShieldCheck,
  Award,
  BadgeCheck,
  CheckCircle2,
  HeartHandshake,
  Star,
  ThumbsUp,
  Microscope,
  Cpu,
  Clock,
  Calendar,
  CalendarCheck,
  MapPin,
  Navigation,
  Phone,
  Mail,
  MessageCircle,
  Car,
  Accessibility,
  Users,
  UserCheck,
  GraduationCap,
  Building2,
};

interface ClinicIconProps extends LucideProps {
  name: IconName;
}

export function ClinicIcon({ name, ...props }: ClinicIconProps) {
  const IconComponent = ICON_MAP[name];
  return <IconComponent aria-hidden="true" {...props} />;
}

interface SocialIconProps {
  platform: SocialPlatform;
  className?: string;
}

export function SocialIcon({
  platform,
  className = "h-4 w-4",
}: SocialIconProps) {
  if (platform === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={className}
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }

  if (platform === "facebook") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={className}
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}
