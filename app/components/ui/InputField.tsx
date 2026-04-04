type InputFieldProps = {
  id: string;
  label?: string;
  placeholder?: string;
  type?: React.InputHTMLAttributes<HTMLInputElement>["type"];
  className?: string;
  inputClassName?: string;
  labelClassName?:string;
} & React.InputHTMLAttributes<HTMLInputElement>;

const InputField = ({
  id,
  label,
  placeholder,
  type = "text",
  className,
  inputClassName,
  labelClassName,
  ...props
}: InputFieldProps) => {
  return (
    <div className={`space-y-2 ${className || ""}`}>
      <label
        htmlFor={id}
        className={`font-mono text-xs uppercase tracking-widest text-muted-foreground ${labelClassName || ""}`}
      >
        {label}
      </label>

      <input
        id={id}
        type={type}
        placeholder={placeholder}
        className={`h-14 w-full rounded-lg border border-white/5  px-3 outline-none focus:outline-none focus:ring-1 focus:ring-[#ff790a] ${
          inputClassName || ""
        }`}
        {...props}
      />
    </div>
  );
};

export default InputField;