interface ButtonProps {
  label: string;
  classNames: string;
  onClick?: () => void;
}

export function Button({ label, classNames, onClick }: ButtonProps) {
  return (
    <button
      className={`text-white text-sm px-3 py-2 ${classNames} hover:opacity-80 rounded-lg`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}