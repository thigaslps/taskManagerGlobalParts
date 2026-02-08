interface ButtonProps {
  label: string;
  type?: "submit" | "button";
  onClick?: () => void;
  dark?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  label,
  type = "button",
  onClick,
  dark = false,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        w-full
        px-4
        py-2.5
        rounded-sm
        text-sm
        font-semibold
        transition-all
        duration-200
        cursor-pointer
        outline-none

        ${
          dark
            ? `
              bg-foreground
              text-coolGray
              hover:bg-foreground/90
              focus:ring-2
              focus:ring-foreground/40
            `
            : `
              bg-coolGray
              text-darkGray
              border
              border-darkGray/40
              hover:border-foreground/70
              hover:text-foreground
              focus:ring-2
              focus:ring-foreground/30
            `
        }
      `}
    >
      {label}
    </button>
  );
};

export default Button;
