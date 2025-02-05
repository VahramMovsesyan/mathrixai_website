import React from "react";
import {
  Button,
  Card,
  CardContent,
  Typography,
  Stack,
  Container,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

import { RoutePaths } from "src/app/model";

export const AdminPage = () => {
  const navigate = useNavigate();

  const handleNavigateToBlog = () => {
    navigate(RoutePaths.ADD_BLOG);
  };

  const handleNavigateToCareer = () => {
    navigate(RoutePaths.ADD_CAREER);
  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        height: 1,
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Card sx={{ p: 3, boxShadow: 3, borderRadius: 2 }}>
        <CardContent>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Content Management
          </Typography>
          <Typography variant="body1" color="textSecondary" paragraph>
            This component provides quick access to content management actions,
            allowing users to efficiently create new <strong>blogs</strong> and{" "}
            <strong>career opportunities</strong>.
          </Typography>
          <Typography variant="body2" color="textSecondary">
            - <strong>Create Blog</strong> navigates to the blog creation page,
            where you can draft and publish new posts.
            <br /> - <strong>Create Career</strong> allows you to add new job
            openings or career opportunities.
          </Typography>

          <Stack spacing={2} mt={3} direction="row" justifyContent="center">
            <Button
              variant="contained"
              color="primary"
              onClick={handleNavigateToBlog}
            >
              Create Blog
            </Button>
            <Button
              variant="contained"
              color="secondary"
              onClick={handleNavigateToCareer}
            >
              Create Career
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
};
