interface InputProps {
  placeholder: string;
  type?: "text" | "number";
  value?: string;
  onChange: (value: string) => void;
  required?: boolean;
}

const Input: React.FC<InputProps> = ({
  placeholder,
  type = "text",
  onChange,
  value,
  required
}) => {
  return (
    <div className={`relative flex flex-col gap-1 ${required ? 'pb-5' : ''}`}>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
        w-full
        bg-coolGray
        text-darkGray
        placeholder:text-darkGray/60
        border
        border-darkGray/40
        rounded-sm
        px-3
        py-[0.6rem]
        text-sm
        outline-none
        transition-all
        duration-200

        focus:border-foreground
        focus:ring-2
        focus:ring-foreground/30

        hover:border-foreground/70
      "
      />
      {required ? <span className="absolute text-[12px] left-0 bottom-0 text-darkGray">(Obrigatório)</span> : null}
    </div>
  );
};

export default Input;
