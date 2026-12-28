import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface IconActionProps extends ComponentProps<typeof Button> {
  label: string;
  side?: ComponentProps<typeof TooltipContent>["side"];
}

export function IconAction({
  label,
  side = "bottom",
  className,
  variant = "outline",
  size = "icon-lg",
  ...props
}: IconActionProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant={variant}
          size={size}
          aria-label={label}
          className={cn("rounded-full", className)}
          {...props}
        />
      </TooltipTrigger>
      <TooltipContent side={side}>{label}</TooltipContent>
    </Tooltip>
  );
}
