import React from "react";
import {
  Button,
  Dialog as MUIDialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";

type DialogProps = {
  open: boolean;
  onClose?: () => void;
  onAgree?: () => void;
  title?: React.ReactNode;
  content?: React.ReactNode;
  agreeText?: React.ReactNode;
  disagreeText?: React.ReactNode;
};

export const Dialog: React.FC<DialogProps> = (props) => {
  const {
    open,
    onClose = () => {},
    onAgree = () => {},
    title = "",
    content = "",
    agreeText = "Agree",
    disagreeText = "Disagree",
  } = props;

  return (
    <MUIDialog open={open} onClose={onClose}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>{content}</DialogContent>
      <DialogActions>
        <Button onClick={onClose} size="small" color="secondary">
          {disagreeText}
        </Button>
        <Button onClick={onAgree} autoFocus variant="contained">
          {agreeText}
        </Button>
      </DialogActions>
    </MUIDialog>
  );
};
