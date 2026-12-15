"use client";

import React from "react";
import {
  Drawer,
  Box,
  Typography,
  Stack,
  IconButton,
  Divider,
} from "@mui/material";
import AppButton from "./AppButton";
import CloseIcon from "@mui/icons-material/Close";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import { useCart } from "@/store/CartContext";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    totalItems,
    subtotal,
  } = useCart();

  return (
    <Drawer
      anchor="right"
      open={isOpen}
      onClose={closeCart}
      slotProps={{
        paper: {
          sx: {
            width: { xs: "100%", sm: 420 },
            backgroundColor: "#0B0B0B",
            color: "#F4F1EA",
            borderLeft: "1px solid rgba(200, 176, 138, 0.25)",
            p: 3,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          },
        },
      }}
    >
      <Box>
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center", mb: 2.5 }}
        >
          <Box>
            <Typography
              variant="overline"
              sx={{ color: "#C8B08A", display: "block", fontSize: "0.66rem" }}
            >
              ATELIER SELECTION
            </Typography>
            <Typography variant="h5" sx={{ fontFamily: "var(--font-serif)" }}>
              Your Bag ({totalItems})
            </Typography>
          </Box>
          <IconButton
            aria-label="Close shopping bag"
            onClick={closeCart}
            sx={{ color: "#F4F1EA" }}
          >
            <CloseIcon />
          </IconButton>
        </Stack>

        <Divider sx={{ mb: 3 }} />

        {items.length === 0 ? (
          <Box sx={{ py: 8, textAlign: "center" }}>
            <Typography
              variant="body1"
              sx={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.3rem",
                mb: 1,
              }}
            >
              Your bag is currently empty.
            </Typography>
            <Typography variant="body2" sx={{ color: "#9A958E", mb: 3 }}>
              Explore our curated silhouettes to add a frame.
            </Typography>
            <AppButton variant="outlined" onClick={closeCart} href="/#showcase">
              Explore Collections
            </AppButton>
          </Box>
        ) : (
          <Stack spacing={2.5} sx={{ maxHeight: "62vh", overflowY: "auto" }}>
            {items.map((item, idx) => (
              <Box
                key={`${item.product.id}-${item.frameColor}-${item.lensColor}`}
                sx={{
                  p: 2,
                  border: "1px solid rgba(244, 241, 234, 0.12)",
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                }}
              >
                <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                  <Box
                    sx={{
                      width: 72,
                      height: 72,
                      background: item.product.accentBg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      p: 1,
                      flexShrink: 0,
                    }}
                  >
                    <Box
                      component="img"
                      src={item.product.image}
                      alt={item.product.name}
                      sx={{
                        maxWidth: "100%",
                        maxHeight: "100%",
                        objectFit: "contain",
                      }}
                    />
                  </Box>

                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography
                      variant="subtitle2"
                      sx={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "1.05rem",
                        color: "#F4F1EA",
                      }}
                    >
                      {item.product.name}
                    </Typography>
                    <Stack
                      direction="row"
                      spacing={1}
                      sx={{ alignItems: "center", my: 0.5 }}
                    >
                      <Box
                        sx={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          backgroundColor: item.frameColor,
                          border: "1px solid rgba(255,255,255,0.3)",
                        }}
                      />
                      <Typography variant="caption" sx={{ color: "#9A958E" }}>
                        Frame
                      </Typography>
                      <Box
                        sx={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          backgroundColor: item.lensColor,
                          border: "1px solid rgba(255,255,255,0.3)",
                        }}
                      />
                      <Typography variant="caption" sx={{ color: "#9A958E" }}>
                        Lens
                      </Typography>
                    </Stack>

                    <Stack
                      direction="row"
                      sx={{
                        justifyContent: "space-between",
                        alignItems: "center",
                        mt: 1,
                      }}
                    >
                      <Stack
                        direction="row"
                        spacing={0.5}
                        sx={{ alignItems: "center" }}
                      >
                        <IconButton
                          size="small"
                          aria-label="Decrease quantity"
                          onClick={() => updateQuantity(idx, -1)}
                          sx={{ color: "#F4F1EA", p: 0.5 }}
                        >
                          <RemoveIcon sx={{ fontSize: 15 }} />
                        </IconButton>
                        <Typography variant="body2" sx={{ px: 1 }}>
                          {item.quantity}
                        </Typography>
                        <IconButton
                          size="small"
                          aria-label="Increase quantity"
                          onClick={() => updateQuantity(idx, 1)}
                          sx={{ color: "#F4F1EA", p: 0.5 }}
                        >
                          <AddIcon sx={{ fontSize: 15 }} />
                        </IconButton>
                      </Stack>

                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{ alignItems: "center" }}
                      >
                        <Typography
                          sx={{
                            fontFamily: "var(--font-serif)",
                            color: "#C8B08A",
                            fontSize: "1.05rem",
                          }}
                        >
                          ${item.product.price * item.quantity}
                        </Typography>
                        <IconButton
                          size="small"
                          aria-label="Remove item"
                          onClick={() => removeItem(idx)}
                          sx={{ color: "#9A958E" }}
                        >
                          <DeleteOutlinedIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                      </Stack>
                    </Stack>
                  </Box>
                </Stack>
              </Box>
            ))}
          </Stack>
        )}
      </Box>

      {items.length > 0 && (
        <Box sx={{ pt: 2.5, borderTop: "1px solid rgba(244, 241, 234, 0.14)" }}>
          <Stack
            direction="row"
            sx={{ justifyContent: "space-between", alignItems: "baseline", mb: 2 }}
          >
            <Typography
              variant="overline"
              sx={{ color: "#9A958E", letterSpacing: "0.18em" }}
            >
              Subtotal
            </Typography>
            <Typography
              sx={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.6rem",
                color: "#C8B08A",
              }}
            >
              ${subtotal}
            </Typography>
          </Stack>
          <AppButton
            fullWidth
            variant="contained"
            href="tel:+919217111400"
            sx={{ mb: 1 }}
          >
            Reserve in Noida Atelier
          </AppButton>
          <Typography
            variant="caption"
            sx={{
              display: "block",
              textAlign: "center",
              color: "#9A958E",
            }}
          >
            Complimentary Zeiss lens consultation included
          </Typography>
        </Box>
      )}
    </Drawer>
  );
}
