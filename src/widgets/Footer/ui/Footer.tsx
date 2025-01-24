import React from "react";
import { IconButton, Link, Stack, Typography } from "@mui/material";
import { blueGrey } from "@mui/material/colors";
import { Facebook, Instagram, LinkedIn, Twitter } from "@mui/icons-material";
import moment from "moment";

import mapImage from "src/shared/assets/world_map.png";

export const Footer: React.FC = () => {
  return (
    <Stack
      width={1}
      height={300}
      direction="column"
      justifyContent="center"
      alignItems="center"
      spacing={4}
      bgcolor={blueGrey[900]}
      padding={4}
      borderRadius={2}
      sx={{
        backgroundImage: `url(${mapImage})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "contain",
        backgroundPosition: "center",
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
      }}
    >
      <Stack
        width={1}
        maxWidth="lg"
        direction="row"
        justifyContent="center"
        alignItems="flex-start"
        spacing={12}
      >
        <Stack direction="column" spacing={1}>
          <Typography color={blueGrey[50]} variant="h6">
            Pages
          </Typography>
          <Link
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">Home</Typography>
          </Link>
          <Link
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">Career</Typography>
          </Link>
          <Link
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">Products</Typography>
          </Link>
          <Link
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">About us</Typography>
          </Link>
          <Link
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">Contact us</Typography>
          </Link>
          <Link
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">Blog</Typography>
          </Link>
        </Stack>

        <Stack direction="column" spacing={1}>
          <Typography color={blueGrey[50]} variant="h6">
            Products
          </Typography>
          <Link
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">SICHERO</Typography>
          </Link>
          <Link
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">Search agent</Typography>
          </Link>
          <Link
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">Dynamic pricing</Typography>
          </Link>
          <Link
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">Scraper agent</Typography>
          </Link>
        </Stack>

        <Stack direction="column" alignItems="center" spacing={1}>
          <Typography color={blueGrey[50]} variant="h6">
            Follow us
          </Typography>

          <Stack direction="row" spacing={1}>
            <IconButton size="small" color="info">
              <Instagram />
            </IconButton>
            <IconButton size="small" color="info">
              <Facebook />
            </IconButton>
            <IconButton size="small" color="info">
              <LinkedIn />
            </IconButton>
            <IconButton size="small" color="info">
              <Twitter />
            </IconButton>
          </Stack>
        </Stack>
      </Stack>

      <Typography variant="subtitle2" color="info">
        {moment().format("YYYY")} © MathrixAI LLC | All rights reserved |
        Privacy Policy
      </Typography>
    </Stack>
  );
};
