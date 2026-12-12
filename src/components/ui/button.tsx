import * as React from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { LoaderCircle } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold ring-offset-background press motion-safe:transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-muted hover:text-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-muted hover:text-foreground",
      },
      size: {
        md: "h-11 px-4",
        sm: "h-9 px-3",
        lg: "h-13 px-6",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading = false, disabled, children, onClickCapture, ...props }, ref) => {
    const styles = cn(buttonVariants({ variant, size, className }));
    const unavailable = disabled || loading;

    if (asChild) {
      return (
        <Slot
          ref={ref}
          {...props}
          className={styles}
          aria-busy={loading || undefined}
          aria-disabled={unavailable || props["aria-disabled"]}
          tabIndex={unavailable ? -1 : props.tabIndex}
          onClickCapture={unavailable ? (event) => {
            event.preventDefault();
            event.stopPropagation();
          } : onClickCapture}
        >
          {loading && <LoaderCircle aria-hidden="true" className="motion-safe:animate-spin" />}
          <Slottable>{children}</Slottable>
        </Slot>
      );
    }

    return (
      <button ref={ref} {...props} className={styles} disabled={unavailable} aria-busy={loading || undefined} onClickCapture={onClickCapture}>
        {loading && <LoaderCircle aria-hidden="true" className="motion-safe:animate-spin" />}
        {children}
      </button>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
