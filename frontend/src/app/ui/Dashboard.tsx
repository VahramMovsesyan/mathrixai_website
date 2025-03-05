import React from "react";
import { Container, Stack } from "@mui/material";
import { Outlet } from "react-router-dom";

import { ContactWidget } from "src/widgets/ContactWidget";
import { Header } from "src/widgets/Header";
import { Footer } from "src/widgets/Footer";

export const Dashboard: React.FC = () => {
  return (
    <Stack
      width={1}
      minHeight="100vh"
      direction="column"
      justifyContent="center"
      alignItems="center"
      spacing={8}
      bgcolor="#fafafa"
      useFlexGap
    >
      <Container maxWidth={false}>
        <Header />
      </Container>

      <Outlet />

      <Stack
        width={1}
        direction="row"
        sx={{
          maxWidth: {
            xs: "sm",
            md: "md",
            lg: "lg",
          },
        }}
      >
        <ContactWidget />
      </Stack>

      <Footer />
    </Stack>
  );
};
