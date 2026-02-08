interface CheckboxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}
const Checkbox: React.FC<CheckboxProps> = ({
  label,
  checked,
  onChange,
}) => {
  return (
    <div className="flex items-center">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="
          w-4
          h-4
          text-foreground
          bg-coolGray
          border
          border-darkGray/40
          rounded
          focus:ring-2
          focus:ring-foreground/30
        "
      />
      <label className="ml-2 text-sm font-medium text-darkGray">
        {label}
      </label>
    </div>
  );
};

export default Checkbox