import { Button } from "@pcx.agency/design-system/components/button";
import type { ButtonProps } from "@pcx.agency/design-system/components/button";
import { CollapsibleTrigger } from "@pcx.agency/design-system/components/collapsible";
import { IconChevron } from "@pcx.agency/design-system/components/icons";
import type { ReactNode } from "react";

type CollapsibleTriggerButtonProps = {
  children: ReactNode;
  // The look of the Button, which every example takes from the Button's own looks.
  variant?: ButtonProps["variant"];
  // The size of the Button.
  size?: ButtonProps["size"];
  // A trigger that can't be pressed.
  isDisabled?: boolean;
  // More classes for the Button, such as the held focus outline or a width.
  className?: string;
};

// The trigger of every example: a Button through `render`, with the chevron of the design system
// at its end. The chevron points to the end while the panel is closed and down while it is open.
// It turns in the motion time of the system, as the chevron of a row of the Side bar does, and at
// once with reduced motion.
export const CollapsibleTriggerButton = function CollapsibleTriggerButton({
  children,
  variant = "outline",
  size = "default",
  isDisabled = false,
  className = "",
}: CollapsibleTriggerButtonProps) {
  return (
    <CollapsibleTrigger
      disabled={isDisabled}
      render={
        <Button
          variant={variant}
          size={size}
          color="ink"
          className={`[&_svg]:transition-transform [&_svg]:duration-motion aria-expanded:[&_svg]:rotate-90 motion-reduce:[&_svg]:transition-none ${className}`}
        />
      }>
      {children}
      <IconChevron data-icon="inline-end" />
    </CollapsibleTrigger>
  );
};
