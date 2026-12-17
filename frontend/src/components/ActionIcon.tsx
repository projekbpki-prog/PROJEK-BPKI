import {
  BookOpenText,
  CalendarDays,
  Download,
  ExternalLink,
  FilePlus2,
  FileText,
  MapPin,
  MessageCircleMore,
  MessageCircleQuestion,
  SearchCheck,
  type LucideIcon,
} from 'lucide-react';

const icons = {
  calendar: CalendarDays,
  download: Download,
  external: ExternalLink,
  file: FileText,
  new: FilePlus2,
  location: MapPin,
  message: MessageCircleMore,
  consultation: MessageCircleQuestion,
  search: SearchCheck,
  guide: BookOpenText,
} satisfies Record<string, LucideIcon>;

export type ActionIconName = keyof typeof icons;

export function ActionIcon({ name }: { name: ActionIconName }) {
  const Icon = icons[name];
  return (
    <span className="flow-link-icon" aria-hidden="true">
      <Icon focusable="false" />
    </span>
  );
}
