import React from "react";
import { Container, Stack } from "@mui/material";
import { Outlet } from "react-router-dom";

import { ContactWidget } from "../../widgets/ContactWidget";
import { Header } from "../../widgets/Header";
import { Footer } from "../../widgets/Footer";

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

      <Stack width={1} direction="row" maxWidth="lg">
        <ContactWidget />
      </Stack>

      <Footer />
    </Stack>
  );
};
