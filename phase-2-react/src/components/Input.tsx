interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  isLabelHidden: boolean;
}

export function Input({ label, isLabelHidden, error, id, className = '', ...props }: InputProps) {
  return (
    <div className={"flex flex-col gap-1.5 w-full"}>

      <label htmlFor={id} className={isLabelHidden ? "sr-only" : "text-sm font-bold text-gray-700"}>
        {label}
      </label>

      <input
        id={id}
        className={`w-full px-3 py-2 border rounded-lg text-sm transition-colors focus:outline-none focus:ring-2 ${
          error
            ? 'border-red-500 focus:ring-red-100'
            : 'border-gray-300 focus:ring-blue-100'
        } ${className}`}
        {...props}
      />

      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}