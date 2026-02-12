import React from "react";
import { tw } from "../utils/tw";

import LoadingIcon from "../assets/loading.svg?react";

export type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  size?: "small" | "medium" | "large";
  loading?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = React.forwardRef(function Button(
  props: ButtonProps,
  ref: React.Ref<HTMLButtonElement>,
) {
  const {
    children,
    onClick,
    variant = "primary",
    size = "medium",
    loading = false,
    ...buttonProps
  } = props;

  const buttonClasses = tw(
    "px-4 py-2 rounded-sm font-normal cursor-pointer flex flex-row justify-between items-center gap-2",
    "focus:outline-2 focus:-outline-offset-2",
    "transition-all duration-200",
    {
      "text-sm": size === "small",
      "text-base": size === "medium",
      "text-lg": size === "large",
    },
    {
      "bg-clay-300 text-clay-900": variant === "primary",
      "bg-clay-300/50 text-clay-900": variant === "secondary",
    },
    {
      "hover:bg-clay-200 hover:text-clay-950": variant === "primary",
      "hover:bg-clay-300/70 hover:text-clay-950": variant === "secondary",
    },
    {
      "focus:outline-clay-100": variant === "primary",
      "focus:outline-clay-300": variant === "secondary",
    },
  );

  return (
    <button className={buttonClasses} onClick={onClick} ref={ref} {...buttonProps}>
      {children}
      {loading && <LoadingIcon className="w-4 h-4" />}
    </button>
  );
});
