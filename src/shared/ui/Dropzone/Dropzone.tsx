import React from "react";
import { useDropzone } from "react-dropzone";
import { Button, Stack, Typography } from "@mui/material";
import { FileUpload, InsertDriveFile } from "@mui/icons-material";

type DropzoneProps = {
  uploadTitle?: string;
  emptyTitle?: string;
};

export const Dropzone: React.FC<DropzoneProps> = (props) => {
  const { uploadTitle = "Upload file", emptyTitle = "No file selected" } =
    props;

  const { getRootProps, getInputProps, acceptedFiles } = useDropzone({
    maxFiles: 1,
  });

  return (
    <Stack direction="row" alignItems="center" spacing={2}>
      <Button
        {...getRootProps()}
        variant="outlined"
        size="small"
        color="primary"
        startIcon={<FileUpload />}
      >
        <input {...getInputProps()} />
        {uploadTitle}
      </Button>

      <Stack direction="row" spacing={1}>
        <InsertDriveFile
          fontSize="small"
          sx={{
            color: "primary.dark",
          }}
        />
        {!acceptedFiles.length && (
          <Typography variant="subtitle2" color="primary.dark">
            {emptyTitle}
          </Typography>
        )}
      </Stack>
    </Stack>
  );
};
