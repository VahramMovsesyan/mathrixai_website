import React from "react";
import { useNavigate, useParams, Navigate } from "react-router-dom";
import { Button, Container, Divider, Stack, Typography } from "@mui/material";
import { ArrowCircleLeft } from "@mui/icons-material";

import { blogsModel } from "src/entities/blogs";
import { useAppSelector } from "src/shared/hooks";
import { BlogType } from "src/shared/config";
import { Logo } from "src/shared/ui";
import { RoutePaths } from "src/app/model";
import { BlogItem } from "src/widgets/BlogItem";

export const AboutBlogPage: React.FC = () => {
  const params = useParams();
  const navigate = useNavigate();

  const blogId = params.blogId as BlogType["id"];

  const blog = useAppSelector((state) =>
    blogsModel.selectors.selectBlogByID(state, blogId),
  );
  const sortedBlogsByTags = useAppSelector((state) => {
    return blogsModel.selectors.selectSortedBlogsByTags(
      state,
      blog?.tags,
      blogId,
    );
  });

  if (!blog) {
    return <Navigate to={RoutePaths.BLOG} />;
  }

  return (
    <Container maxWidth="xl">
      <Stack
        width={1}
        direction="column"
        alignItems="flex-start"
        spacing={2}
        padding={4}
        borderRadius={4}
      >
        <Logo />

        <Stack
          flex={5}
          width={1}
          direction="row"
          alignItems="stretch"
          spacing={4}
        >
          <Stack
            flex={4}
            width={1}
            direction="column"
            alignItems="flex-start"
            padding={4}
            spacing={2}
            useFlexGap
            borderRadius={4}
            bgcolor="info.main"
          >
            <Button
              startIcon={<ArrowCircleLeft fontSize="small" />}
              size="small"
              color="primary"
              onClick={() => navigate(RoutePaths.BLOG)}
            >
              Back to Blogs
            </Button>

            <Stack direction="column">
              <Typography
                variant="h5"
                color="primary.dark"
                textTransform="uppercase"
              >
                {blog.title}
              </Typography>

              <img
                src={blog.imagePath}
                alt={blog.title}
                width="100%"
                style={{ borderRadius: 12 }}
              />

              {/*<Typography variant="subtitle2">*/}
              {/*  {employmentLabels[career.employmentType]}, {career.location}*/}
              {/*</Typography>*/}
            </Stack>

            <Divider
              component="div"
              color="info.dark"
              sx={{
                width: 1,
                marginY: 2,
              }}
            />

            <div
              dangerouslySetInnerHTML={{ __html: blog.section }}
              className="ql-editor"
              style={{
                width: "100%",
                minHeight: "100px",
              }}
            />

            <Divider
              component="div"
              color="info.dark"
              sx={{
                width: 1,
                marginY: 2,
              }}
            />

            {/*<Typography variant="subtitle2">*/}
            {/*  Application Deadline: {career.deadline}*/}
            {/*</Typography>*/}
          </Stack>
          <Stack
            flex={1}
            direction="column"
            alignItems="flex-start"
            justifyContent="flex-end"
            spacing={2}
          >
            <Typography variant="h4" textTransform="uppercase" color="primary">
              See Also
            </Typography>
            {sortedBlogsByTags.map((blog, index) => {
              return index <= 2 ? <BlogItem blog={blog} key={blog.id} /> : null;
            })}
          </Stack>
        </Stack>
      </Stack>
    </Container>
  );
};
