import React from "react";
import { Container, Stack, TextField } from "@mui/material";
import { LoadingButton } from "@mui/lab";
import moment from "moment";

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
        spacing={2}
        useFlexGap
        padding={2}
        borderRadius={3}
        sx={{
          backgroundColor: "primary.light",
        }}
      >
        <TextField
          size="small"
          label="Title"
          value={title}
          onChange={(event) => handleChange({ title: event.target.value })}
        />

        <Dropzone uploadTitle="Upload blog image" onChange={(image) => handleChange({image: image}) } />

        <TextField
          size="small"
          label="Description"
          value={description}
          onChange={(event) =>
            handleChange({ description: event.target.value })
          }
        />

        <DatePicker
          value={moment(date)}
          onChange={(value) =>
            handleChange({ date: value.format("MMMM dd, yyyy") })
          }
        />

        <LoadingButton
          variant="contained"
          sx={{
            alignItems: "flex-end",
          }}
          onClick={handleAddBlog}
        >
          Add blog
        </LoadingButton>
      </Stack>
    </Container>
  );
};
