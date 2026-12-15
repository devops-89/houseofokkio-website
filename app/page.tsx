import { Box } from "@mui/material";
import Header from "@/components/widgets/Header";
import HomeLayout from "@/components/layouts/HomeLayouts";
import Footer from "@/components/widgets/Footer";

export default function HomePage() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Header />
      <Box component="main" sx={{ flexGrow: 1 }}>
        <HomeLayout />
      </Box>
      <Footer />
    </Box>
  );
}
