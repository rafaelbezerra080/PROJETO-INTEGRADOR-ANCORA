export default function Card({ children, className = "", onClick, ...props }) {
  const Component = onClick ? "button" : "div";

  return (
    <Component
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={`min-w-0 rounded-2xl border border-ancora-linha bg-ancora-card text-left shadow-[0_4px_14px_rgba(23,63,67,0.07)] ${
        onClick
          ? "w-full cursor-pointer transition-[border-color,transform,box-shadow] hover:-translate-y-0.5 hover:border-ancora-escuro/35 hover:shadow-[0_10px_26px_rgba(23,63,67,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ancora-coral focus-visible:ring-offset-2"
          : ""
      } ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
