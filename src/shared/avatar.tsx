import { Avatar as UIAvatar, AvatarFallback } from "@/components/ui/avatar";

type Props = {
  initials?: string;
  size?: number;
  onClick?: () => void;
};

export function Avatar({ initials = "OL", size = 38, onClick }: Props) {
  return (
    <UIAvatar
      onClick={onClick}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      className={onClick ? "cursor-pointer" : ""}
    >
      <AvatarFallback>{initials}</AvatarFallback>
    </UIAvatar>
  );
}
