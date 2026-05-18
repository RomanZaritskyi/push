type Props = {
  initials?: string;
  size?: number;
  onClick?: () => void;
};

export function Avatar({ initials = "OL", size = 38, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background:
          "linear-gradient(135deg, var(--accent2) 0%, var(--accent3) 100%)",
      }}
      className={
        "rounded-full flex items-center justify-center font-bold text-bg " +
        "tracking-wider select-none " +
        (onClick ? "cursor-pointer" : "")
      }
    >
      {initials}
    </div>
  );
}
