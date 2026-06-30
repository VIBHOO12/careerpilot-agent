import { motion } from "framer-motion";

const Button = ({
  children,
  variant = "primary",
  size = "md",
  icon,
  fullWidth = false,
  disabled = false,
  onClick,
  type = "button",
}) => {
  const variants = {
    primary:
      "bg-[var(--primary)] text-black hover:brightness-95",

    secondary:
      "bg-[var(--card)] border border-[var(--border)] hover:border-[var(--primary)]",

    ghost:
      "bg-transparent hover:bg-[var(--card)]",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",

    md: "px-5 py-3",

    lg: "px-6 py-4 text-lg",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      whileHover={{ scale: 1.02 }}
      disabled={disabled}
      type={type}
      onClick={onClick}
      className={`
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        rounded-2xl
        font-medium
        transition-all
        duration-300
        flex
        items-center
        justify-center
        gap-2
        disabled:opacity-60
      `}
    >
      {icon}

      {children}
    </motion.button>
  );
};

export default Button;