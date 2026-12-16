"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Box,
  Typography,
  Stack,
  IconButton,
  Badge,
  Drawer,
  Divider,
} from "@mui/material";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useCart } from "@/store/CartContext";
import { AppColors } from "@/utils/enum";
import logo from "@/logo/logo.png";
import Image from "next/image";
import CartDrawer from "./CartDrawer";

const isDarkColor = (bg: string): boolean => {
  const match = bg.match(/\d+(\.\d+)?/g);
  if (!match || match.length < 3) return false;
  const [r, g, b] = match.map(Number);
  const alpha = match[3] !== undefined ? Number(match[3]) : 1;
  if (alpha < 0.2) return false;
  return (r * 299 + g * 587 + b * 114) / 1000 < 128;
};

const NAV_ITEMS = [
  { label: "GLASSES", href: "/#showcase" },
  { label: "GALLERY", href: "/#gallery" },
  { label: "SERVICES", href: "/#services" },
  { label: "FAQ", href: "/#faq" },
  { label: "BLOG", href: "/#journal" },
  { label: "CONTACT", href: "/#footer" },
];

export default function Header() {
  const { totalItems, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkBg, setIsDarkBg] = useState(false);

  useEffect(() => {
    const checkHeaderBackground = () => {
      const probeY = 36;
      const sections = Array.from(
        document.querySelectorAll<HTMLElement>("section, footer")
      );
      let inDarkSection = false;
      for (const el of sections) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          const bg = window.getComputedStyle(el).backgroundColor;
          if (isDarkColor(bg)) {
            inDarkSection = true;
            break;
          }
        }
      }
      setIsDarkBg(inDarkSection);
    };

    checkHeaderBackground();
    window.addEventListener("scroll", checkHeaderBackground, { passive: true });
    window.addEventListener("resize", checkHeaderBackground);
    return () => {
      window.removeEventListener("scroll", checkHeaderBackground);
      window.removeEventListener("resize", checkHeaderBackground);
    };
  }, []);

  const navColor = isDarkBg ? AppColors.PRIMARY : "#141414";

  return (
    <>
      <Box
        component="header"
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          px: { xs: 2, md: 6 },
          pt: { xs: 1.5, md: 2 },
          pb: 1.5,
          backgroundColor: isDarkBg
            ? "rgba(7, 7, 7, 0.55)"
            : "rgba(255, 255, 255, 0.14)",
          backdropFilter: "blur(12px)",
          borderBottom: isDarkBg
            ? "1px solid rgba(244, 241, 234, 0.12)"
            : "1px solid rgba(20, 20, 20, 0.12)",
          transition: "background-color 0.3s ease, border-color 0.3s ease",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "center",
          }}
        >
          {/* Mobile Menu Button */}
          <Box sx={{ display: { xs: "flex", lg: "none" } }}>
            <IconButton
              aria-label="Open navigation menu"
              onClick={() => setMobileMenuOpen(true)}
              sx={{ color: navColor, transition: "color 0.3s ease" }}
            >
              <MenuIcon fontSize="small" />
            </IconButton>
          </Box>

          {/* Desktop Navigation */}
          <Stack
            direction="row"
            spacing={3}
            sx={{ display: { xs: "none", lg: "flex" } }}
          >
            {NAV_ITEMS.slice(0, 3).map((item) => (
              <Link
                key={item.label}
                href={item.href}
                style={{ textDecoration: "none" }}
              >
                <Typography
                  variant="overline"
                  sx={{
                    color: navColor,
                    fontSize: "0.68rem",
                    letterSpacing: "0.18em",
                    cursor: "pointer",
                    transition: "color 0.3s ease, opacity 0.2s ease",
                    "&:hover": { opacity: 0.65 },
                  }}
                >
                  {item.label}
                </Typography>
              </Link>
            ))}
          </Stack>

          {/* Center Brand Logo */}
          <Link href="/" style={{ textDecoration: "none", display: "flex" }}>
            <Image
              src={logo}
              alt="House of Okkio"
              width={140}
              style={{ height: "auto", width: "clamp(110px, 14vw, 145px)" }}
            />
          </Link>

          {/* Right Nav + Bag */}
          <Stack
            direction="row"
            spacing={3}
            sx={{ justifySelf: "end", alignItems: "center" }}
          >
            <Stack
              direction="row"
              spacing={3}
              sx={{ display: { xs: "none", lg: "flex" } }}
            >
              {NAV_ITEMS.slice(3).map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  style={{ textDecoration: "none" }}
                >
                  <Typography
                    variant="overline"
                    sx={{
                      color: navColor,
                      fontSize: "0.68rem",
                      letterSpacing: "0.18em",
                      cursor: "pointer",
                      transition: "color 0.3s ease, opacity 0.2s ease",
                      "&:hover": { opacity: 0.65 },
                    }}
                  >
                    {item.label}
                  </Typography>
                </Link>
              ))}
            </Stack>

            <IconButton
              onClick={openCart}
              aria-label="Open shopping bag"
              sx={{ color: navColor, transition: "color 0.3s ease" }}
            >
              <Badge
                badgeContent={totalItems}
                sx={{
                  "& .MuiBadge-badge": {
                    backgroundColor: isDarkBg ? AppColors.PRIMARY : "#141414",
                    color: isDarkBg ? AppColors.BACKGROUND : AppColors.WHITE,
                    fontSize: "0.65rem",
                    height: 16,
                    minWidth: 16,
                    transition: "background-color 0.3s ease, color 0.3s ease",
                  },
                }}
              >
                <ShoppingBagOutlinedIcon fontSize="small" />
              </Badge>
            </IconButton>
          </Stack>
        </Box>
      </Box>

      {/* Mobile Navigation Drawer */}
      <Drawer
        anchor="left"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 280,
              backgroundColor: "#0B0B0B",
              color: "#F4F1EA",
              borderRight: "1px solid rgba(200, 176, 138, 0.25)",
              p: 3,
            },
          },
        }}
      >
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center", mb: 2 }}
        >
          <Typography
            variant="overline"
            sx={{ color: "#C8B08A", letterSpacing: "0.22em" }}
          >
            HOUSE OF OKKIO
          </Typography>
          <IconButton
            aria-label="Close navigation menu"
            onClick={() => setMobileMenuOpen(false)}
            sx={{ color: "#F4F1EA" }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Stack>
        <Divider sx={{ mb: 3 }} />
        <Stack spacing={2.5}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{ textDecoration: "none" }}
            >
              <Typography
                sx={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "1.4rem",
                  color: "#F4F1EA",
                  "&:hover": { color: "#C8B08A" },
                }}
              >
                {item.label}
              </Typography>
            </Link>
          ))}
        </Stack>
      </Drawer>
      <CartDrawer />
    </>
  );
}
