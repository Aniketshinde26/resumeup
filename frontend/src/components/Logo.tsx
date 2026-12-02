type LogoProps = {
  className?: string;
  variant?: "auto" | "light" | "dark";
};

export default function Logo({
  className = "h-9 w-auto",
  variant = "auto",
}: LogoProps) {
  if (variant === "light") {
    return (
      <img
        src="/logo-light.svg?v=2"
        alt="TheUnit"
        className={className}
      />
    );
  }

  if (variant === "dark") {
    return (
      <img
        src="/logo.svg?v=2"
        alt="TheUnit"
        className={className}
      />
    );
  }

  return (
    <>
      <img
        src="/logo-light.svg?v=2"
        alt="TheUnit"
        className={`${className} dark:hidden`}
      />
      <img
        src="/logo.svg?v=2"
        alt="TheUnit"
        className={`hidden dark:block ${className}`}
      />
    </>
  );
}
