import { tv, type VariantProps } from "tailwind-variants";

export const shortcutCap = tv({
  base: [
    "inline-flex items-center justify-center font-medium font-sans tabular-nums",
    // A cap depresses while its combo is held; reduced motion keeps only the colour change.
    "transition-[translate,background-color,color] duration-(--duration-instant) ease-(--ease-ui-out) data-[pressed]:translate-y-px motion-reduce:transition-none motion-reduce:data-[pressed]:translate-y-0",
    // On a solid-filled button the cap turns to glass: a tint of the button's own text with a top highlight.
    // Tailwind drops arbitrary variants with commas, so "solid" is every Button variant but the light ones.
    "[[data-slot=button]:not([data-variant=outline]):not([data-variant=ghost]):not([data-variant^=secondary]):not([data-variant=light]):not([data-variant=link]):not([data-variant=raw]):not([data-variant*=soft])_&]:border-transparent",
    "[[data-slot=button]:not([data-variant=outline]):not([data-variant=ghost]):not([data-variant^=secondary]):not([data-variant=light]):not([data-variant=link]):not([data-variant=raw]):not([data-variant*=soft])_&]:bg-current/15",
    "[[data-slot=button]:not([data-variant=outline]):not([data-variant=ghost]):not([data-variant^=secondary]):not([data-variant=light]):not([data-variant=link]):not([data-variant=raw]):not([data-variant*=soft])_&]:text-inherit",
    "[[data-slot=button]:not([data-variant=outline]):not([data-variant=ghost]):not([data-variant^=secondary]):not([data-variant=light]):not([data-variant=link]):not([data-variant=raw]):not([data-variant*=soft])_&]:shadow-[inset_0_1px_0_rgb(255_255_255/0.18)]",
  ],
  variants: {
    /** `default` a soft tint, `ghost` bare text, `solid` an inverted cap, `outline` a hairline edge. */
    variant: {
      default:
        "bg-foreground/[0.06] text-muted-foreground data-[pressed]:bg-foreground/[0.1] data-[pressed]:text-foreground",
      ghost: "text-muted-foreground data-[pressed]:text-foreground",
      solid: "bg-foreground text-background data-[pressed]:bg-foreground/85",
      outline:
        "border border-border text-muted-foreground data-[pressed]:bg-foreground/[0.06] data-[pressed]:text-foreground",
    },
    size: {
      sm: "h-4 min-w-4 rounded-[3px] px-1 text-2xs",
      default: "h-5 min-w-5 rounded px-1.5 text-xs",
      lg: "h-6 min-w-6 rounded-sm px-1.5 text-xs",
      xl: "h-7 min-w-7 rounded-md px-2 text-sm",
    },
  },
  defaultVariants: { variant: "default", size: "default" },
});

export type ShortcutVariant = NonNullable<VariantProps<typeof shortcutCap>["variant"]>;
export type ShortcutSize = NonNullable<VariantProps<typeof shortcutCap>["size"]>;
