import React from "react";
import { Button, Stack, Typography } from "@mui/material";

import { Modal } from "src/shared/ui";
import { QuillEditor } from "src/features";
import { BlogType, ModalIDs } from "src/shared/config";
import { useAppDispatch, useAppSelector } from "src/shared/hooks";
import { blogsModel } from "src/entities/blogs";
import { modalModel } from "src/entities/modal";

export const SectionCreationModal: React.FC = () => {
  const dispatch = useAppDispatch();

  const blogData = useAppSelector(blogsModel.selectors.selectNewBlog);

  const handleChange = (data: Partial<BlogType>) => {
    dispatch(blogsModel.actions.changeNewBlog(data));
  };

  const handleCloseModal = () => {
    dispatch(modalModel.actions.closeModal(ModalIDs.SECTION_CREATION_MODAL));
  };

  return (
    <Modal
      modalID={ModalIDs.SECTION_CREATION_MODAL}
      containerSx={{
        width: 0.9,
        height: 0.9,
      }}
    >
      <Stack width={1} height={1} direction="column" spacing={2}>
        <Typography variant="h5">Preview</Typography>

        <QuillEditor
          value={blogData.section}
          onChange={(value) => {
            handleChange({ section: value });
          }}
          style={{
            height: "100%",
            overflowY: "hidden",
            border: "1px solid #ccc",
          }}
        />

        <Stack direction="row" alignSelf="flex-end" spacing={2}>
          <Button color="inherit" onClick={handleCloseModal}>
            Cancel
          </Button>

          <Button
            variant="contained"
            sx={{
              alignSelf: "flex-end",
            }}
            onClick={handleCloseModal}
          >
            Add section
          </Button>
        </Stack>
      </Stack>
    </Modal>
  );
};
