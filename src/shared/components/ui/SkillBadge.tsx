import type { IconType } from "react-icons";

export function SkillBadge({ name, icon: Icon }: { name: string; icon?: IconType }) {
  return (
    <div className="badge flex gap-2 items-center pl-4 px-4 py-2 border-1">
      {Icon && <Icon size={20} aria-label={`${name} Icon`} />}
      <p className="text-nowrap text-md tracking-wide">{name}</p>
    </div>
  );
}
