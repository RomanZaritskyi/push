type Props = {
  label: string;
  onClick: () => void;
  small?: boolean;
};

export function BigStepBtn({ label, onClick, small = false }: Props) {
  const w = small ? "w-[54px] h-11" : "w-16 h-14";
  const text = small ? "text-base" : "text-[22px]";
  return (
    <button
      onClick={onClick}
      className={
        `${w} ${text} rounded-full bg-surface/75 backdrop-blur-sm border border-border ` +
        "flex items-center justify-center font-bold text-ink cursor-pointer select-none " +
        "transition active:scale-95"
      }
    >
      {label}
    </button>
  );
}
