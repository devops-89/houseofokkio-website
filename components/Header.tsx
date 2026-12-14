"use client";

import React from "react";
import Link from "next/link";
import { Box, Typography, Stack, IconButton, Badge } from "@mui/material";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { useCart } from "@/store/CartContext";
import logo from "@/logo/logo.png";
import Image from "next/image";
export default function Header() {
  const { totalItems, openCart } = useCart();

  return (
    <Box
      component="header"
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        px: { xs: 3, md: 8 },
        pt: { xs: 2, md: 2.5 },
        pb: 2,
        backgroundColor: "rgba(255, 255, 255, 0.12)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(20, 20, 20, 0.12)",
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center",
        }}
      >
        <Stack direction="row" spacing={{ xs: 2.5, md: 4 }}>
          {[
            { label: "GLASSES", href: "/#showcase" },
            { label: "ABOUT", href: "/#story" },
            { label: "CONTACT", href: "/#footer" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              style={{ textDecoration: "none" }}
            >
              <Typography
                variant="overline"
                sx={{
                  color: "#141414",
                  fontSize: "0.7rem",
                  letterSpacing: "0.18em",
                  cursor: "pointer",
                  "&:hover": { opacity: 0.65 },
                }}
              >
                {item.label}
              </Typography>
            </Link>
          ))}
        </Stack>

        <Link href="/" style={{ textDecoration: "none" }}>
          {/* <Typography
            sx={{
              fontFamily: "var(--font-serif)",
              fontWeight: 600,
              letterSpacing: "0.22em",
              fontSize: { xs: "0.85rem", md: "1rem" },
              color: "#141414",
            }}
          >
            HOUSE OF OKKIO
          </Typography> */}
          <Image src={logo} alt="" width={150} />
        </Link>

        <Box sx={{ justifySelf: "end" }}>
          <IconButton
            onClick={openCart}
            aria-label="Open shopping bag"
            sx={{ color: "#141414" }}
          >
            <Badge
              badgeContent={totalItems}
              sx={{
                "& .MuiBadge-badge": {
                  backgroundColor: "#141414",
                  color: "#FFFFFF",
                  fontSize: "0.65rem",
                  height: 16,
                  minWidth: 16,
                },
              }}
            >
              <ShoppingBagOutlinedIcon fontSize="small" />
            </Badge>
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}
