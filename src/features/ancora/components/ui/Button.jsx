export default function Button({
  children,
  as: Component = "button",
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  const base =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl font-display font-semibold transition-[background-color,color,border-color,transform,box-shadow] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral focus-visible:ring-offset-2 focus-visible:ring-offset-ancora-fundo disabled:pointer-events-none disabled:opacity-50";

  const variants = {
    primary:
      "bg-ancora-escuro text-white shadow-[0_4px_0_#0d292c] hover:-translate-y-0.5 hover:bg-[#20545a] active:translate-y-0 active:shadow-none",
    verde:
      "bg-ancora-verde text-ancora-escuro shadow-[0_4px_0_#779e88] hover:-translate-y-0.5 hover:bg-[#b9d6c3] active:translate-y-0 active:shadow-none",
    outline:
      "border border-ancora-escuro/35 bg-transparent text-ancora-escuro hover:border-ancora-escuro hover:bg-ancora-escuro hover:text-white",
    ghost: "text-ancora-escuro hover:bg-ancora-escuro/8",
    danger: "bg-red-700 text-white hover:bg-red-800",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <Component
      type={Component === "button" ? props.type || "button" : undefined}
      className={`${base} ${variants[variant] ?? variants.primary} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
