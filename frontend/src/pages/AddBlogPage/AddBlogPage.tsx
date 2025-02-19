import React from "react";
import { Button, Container, Stack, TextField, Typography } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import moment from "moment";
import { Add } from "@mui/icons-material";

import { useAppDispatch, useAppSelector } from "src/shared/hooks";
import { blogsModel } from "src/entities/blogs";
import { BlogType } from "src/shared/config";
import { DatePicker, Dropzone } from "src/shared/ui";

export const AddBlogPage: React.FC = () => {
  const dispatch = useAppDispatch();

  const { title, description, date } = useAppSelector(
    blogsModel.selectors.selectNewBlog,
  );

  const handleChange = (data: Partial<BlogType>) => {
    dispatch(blogsModel.actions.changeNewBlog(data));
  };

  const handleAddBlog = () => {
    dispatch(blogsModel.thunks.createBlog());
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
      <Stack
        width={1}
        direction="column"
        justifyContent="center"
        alignItems="center"
        spacing={2}
        useFlexGap
        padding={2}
        borderRadius={3}
        sx={{
          backgroundColor: "info.main",
        }}
      >
        <TextField
          size="small"
          label="Title"
          value={title}
          fullWidth
          onChange={(event) => handleChange({ title: event.target.value })}
        />

        <Dropzone
          uploadTitle="Upload blog image"
          onChange={(image) => handleChange({ image: image })}
          sx={{ alignSelf: "flex-start" }}
        />

        <TextField
          size="small"
          fullWidth
          label="Description"
          value={description}
          multiline
          minRows={8}
          maxRows={8}
          onChange={(event) =>
            handleChange({ description: event.target.value })
          }
        />

        <DatePicker
          value={moment(date)}
          onChange={(value) =>
            handleChange({ date: value.format("MMMM dd, yyyy") })
          }
          sx={{ width: 1 }}
        />

        <Button variant="outlined" endIcon={<Add />} size="small">
          Create Section
        </Button>

        <LoadingButton
          variant="contained"
          sx={{
            alignItems: "flex-end",
          }}
          fullWidth
          onClick={handleAddBlog}
        >
          Add blog
        </LoadingButton>
      </Stack>
    </Container>
  );
};
