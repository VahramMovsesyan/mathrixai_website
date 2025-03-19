import React from "react";
import { IconButton, Stack, Link as MuiLink, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { blueGrey } from "@mui/material/colors";
import moment from "moment";

import mapImage from "src/shared/assets/world_map.png";
import { RoutePaths } from "src/app/model";

import { mediaLinksData } from "../model/constants";
import { mediaLinkClick } from "../utils/mediaLinkClick";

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
        height: {
          sm: 300,
          xs: 350,
        },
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
        gap={12}
        sx={{
          gap: {
            sm: 12,
            xs: 1,
          },
        }}
      >
        <Stack direction="column" spacing={1}>
          <Typography color={blueGrey[50]} variant="h6" sx={{}}>
            Pages
          </Typography>
          <MuiLink
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">Home</Typography>
          </MuiLink>
          <MuiLink
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">Career</Typography>
          </MuiLink>
          <MuiLink
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">Products</Typography>
          </MuiLink>
          <MuiLink
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">About us</Typography>
          </MuiLink>
          <MuiLink
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">Contact us</Typography>
          </MuiLink>
          <MuiLink
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">Blog</Typography>
          </MuiLink>
        </Stack>

        <Stack direction="column" spacing={1}>
          <Typography color={blueGrey[50]} variant="h6">
            Products
          </Typography>
          <MuiLink
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">SICHERO</Typography>
          </MuiLink>
          <MuiLink
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">Search agent</Typography>
          </MuiLink>
          <MuiLink
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">Dynamic pricing</Typography>
          </MuiLink>
          <MuiLink
            sx={{
              cursor: "pointer",
            }}
          >
            <Typography variant="subtitle2">Scraper agent</Typography>
          </MuiLink>
        </Stack>

        <Stack direction="column" alignItems="center" spacing={1}>
          <Typography color={blueGrey[50]} variant="h6">
            Follow us
          </Typography>

          <Stack
            direction="row"
            gap={1}
            sx={{
              gap: {
                sm: 1,
                xs: 0,
              },
            }}
          >
            {mediaLinksData.map((linkData) => (
              <IconButton
                key={linkData.link}
                size="small"
                color="info"
                onClick={() => mediaLinkClick(linkData.link)}
              >
                {linkData.icon}
              </IconButton>
            ))}
          </Stack>
        </Stack>
      </Stack>

      <Typography
        variant="subtitle2"
        color="info"
        sx={{
          fontSize: {
            sm: "0.875rem",
            xs: "0.75rem",
          },
          cursor: "pointer",
        }}
      >
        {moment().format("YYYY")} © MathrixAI LLC | All rights reserved |
        <Link to={RoutePaths.PRIVACY_POLICY}>Privacy Policy</Link>
      </Typography>
    </Stack>
  );
};
