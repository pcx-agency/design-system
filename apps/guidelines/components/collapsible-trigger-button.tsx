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
// at its end. The chevron points down while the panel is closed and up while it is open, as the
// accordion's does. It turns at once, because only the height of the panel moves.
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
          className={`aria-expanded:[&_svg]:-rotate-90 ${className}`}
        />
      }>
      {children}
      <IconChevron data-icon="inline-end" className="rotate-90" />
    </CollapsibleTrigger>
  );
};
