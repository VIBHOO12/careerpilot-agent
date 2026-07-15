import { motion } from "framer-motion";

const Card = ({
  children,
  className = "",
  hover = true,
}) => {
  return (
    <motion.div
      whileHover={hover ? { y: -4 } : {}}
      className={`
        rounded-3xl
        border
        border-[var(--border)]
        bg-[var(--card)]
        p-6
        transition-all
        duration-300
        ${hover ? "hover:border-[var(--primary)]" : ""}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};

export default Card;
