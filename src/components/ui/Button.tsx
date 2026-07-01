import Link from "next/link";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva("btn", {
  variants: {
    variant: {
      ghost: "btn-ghost",
      "ghost-light": "btn-ghost-light",
      "ghost-ember": "btn-ghost-ember",
      "ember-fill": "btn-ember-fill",
    },
    size: {
      md: "btn-md",
      lg: "btn-lg",
    },
  },
  defaultVariants: { variant: "ghost", size: "md" },
});

type CommonProps = VariantProps<typeof buttonVariants> & {
  className?: string;
  children: ReactNode;
};

interface ButtonLinkProps extends CommonProps {
  href: string;
  external?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
}

interface ButtonButtonProps
  extends CommonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {}

export type ButtonProps = ButtonLinkProps | ButtonButtonProps;

function isLink(props: ButtonProps): props is ButtonLinkProps {
  return "href" in props;
}

export const Button = forwardRef<HTMLAnchorElement | HTMLButtonElement, ButtonProps>(
  function Button(props, ref) {
    const { variant, size, className, children } = props;

    if (isLink(props)) {
      const { href, external, onClick, ariaLabel } = props;
      const isExternal =
        external || /^(https?:|tel:|wa\.me|mailto:)/.test(href);
      const classes = cn(buttonVariants({ variant, size }), className);

      if (isExternal) {
        return (
          <a
            ref={ref as React.Ref<HTMLAnchorElement>}
            href={href}
            onClick={onClick}
            className={classes}
            aria-label={ariaLabel}
            target="_blank"
            rel="noopener noreferrer"
          >
            {children}
          </a>
        );
      }
      return (
        <Link
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          onClick={onClick}
          className={classes}
          aria-label={ariaLabel}
        >
          {children}
        </Link>
      );
    }

    const { asChild, ...rest } = props as ButtonButtonProps & { asChild?: boolean };
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref as never}
        className={cn(buttonVariants({ variant, size }), className)}
        {...rest}
      >
        {children}
      </Comp>
    );
  }
);
