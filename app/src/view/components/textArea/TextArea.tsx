interface TextareaProps {
  placeholder: string;
  rows?: number;
  value?: string;
  onChange: (value: string) => void;
  required?: boolean;
}

const Textarea: React.FC<TextareaProps> = ({
  placeholder,
  rows = 8,
  onChange,
  value,
  required,
}) => {
  return (
    <div className={`relative flex flex-col gap-1 ${required ? 'pb-5' : ''}`}>
      <textarea
        rows={rows}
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
        py-2.5
        text-sm
        outline-none
        transition-all
        duration-200

        resize-none
        overflow-y-auto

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

export default Textarea;
