"use client";

import React from "react";
import { Button, ButtonProps } from "@mui/material";
import { AppColors } from "@/utils/enum";

export default function AppButton({
  variant = "contained",
  sx,
  children,
  ...props
}: ButtonProps) {
  return (
    <Button
      variant={variant}
      {...props}
      sx={[
        {
          borderRadius: 0,
          padding: "12px 28px",
          fontSize: "0.75rem",
          fontFamily:
            "var(--font-sans), -apple-system, BlinkMacSystemFont, sans-serif",
          letterSpacing: "0.14em",
          fontWeight: 500,
          textTransform: "uppercase",
          transition: "all 0.35s cubic-bezier(0.22, 1, 0.36, 1)",
          ...(variant === "contained" && {
            backgroundColor: AppColors.PRIMARY,
            color: AppColors.BACKGROUND,
            "&:hover": {
              backgroundColor: AppColors.SECONDARY,
            },
          }),
          ...(variant === "outlined" && {
            borderColor: "rgba(244, 241, 234, 0.3)",
            color: AppColors.PRIMARY,
            "&:hover": {
              borderColor: AppColors.PRIMARY,
              backgroundColor: "rgba(244, 241, 234, 0.06)",
            },
          }),
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {children}
    </Button>
  );
}
