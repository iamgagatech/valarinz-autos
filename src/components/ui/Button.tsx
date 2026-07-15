import type { ReactNode, ButtonHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

interface ButtonAsButton extends ButtonBaseProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> {
  href?: never;
  to?: never;
}

interface ButtonAsLink extends ButtonBaseProps {
  href: string;
  to?: never;
  target?: string;
  rel?: string;
}

interface ButtonAsRouterLink extends ButtonBaseProps {
  to: string;
  href?: never;
}

type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsRouterLink;

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-dark hover:bg-accent/90',
  secondary: 'bg-secondary text-white hover:bg-secondary/90',
  outline: 'border border-white/20 text-white hover:bg-white/10',
  ghost: 'text-neutral hover:text-white hover:bg-white/5',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export const Button = (props: ButtonProps) => {
  const {
    variant = 'primary',
    size = 'md',
    icon,
    children,
    className,
    ...rest
  } = props;

  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-xl font-inter font-medium transition-all duration-300 focus:ring-2 focus:ring-accent/50 focus:outline-none disabled:opacity-50',
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes}>
        {icon}
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    const { href, target, rel, ...anchorRest } = rest as { href: string; target?: string; rel?: string };
    void anchorRest;
    return (
      <a href={href} target={target} rel={rel} className={classes}>
        {icon}
        {children}
      </a>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button className={classes} {...buttonRest}>
      {icon}
      {children}
    </button>
  );
};
