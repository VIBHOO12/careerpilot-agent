const Input = ({
  label,
  placeholder,
  value,
  onChange,
  type = "text",
}) => {
  return (
    <div className="space-y-2">
      {label && (
        <label className="text-sm text-[var(--muted)]">
          {label}
        </label>
      )}

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="
          w-full
          rounded-2xl
          border
          border-[var(--border)]
          bg-[var(--sidebar)]
          px-5
          py-3
          outline-none
          transition
          focus:border-[var(--primary)]
        "
      />
    </div>
  );
};

export default Input;