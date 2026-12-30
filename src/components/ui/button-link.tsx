import Link from "next/link";

const box = "inline-flex min-h-13 items-center justify-center px-7 text-center";
const styles = {
  solid: `${box} bg-white text-ink hover:bg-white/80`,
  outline: `${box} border border-white/45 hover:border-white hover:bg-white hover:text-ink`,
  text: "inline-flex min-h-11 items-center self-start underline decoration-1 underline-offset-8 decoration-white/45 hover:decoration-white",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof styles;
  className?: string;
};

export function ButtonLink({ href, children, variant = "solid", className = "" }: Props) {
  const classes = `caps transition-colors duration-300 ${styles[variant]} ${className}`;
  return href.startsWith("/") ? (
    <Link href={href} className={classes}>
      {children}
    </Link>
  ) : (
    <a href={href} className={classes} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}
