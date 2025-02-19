import React from "react";
import {
  LocalizationProvider,
  DatePicker as MUIDaterPicker,
} from "@mui/x-date-pickers";
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
import { Moment } from "moment";
import { SxProps } from "@mui/material";

type DatePickerProps = {
  onChange: (date: Moment) => void;
  value?: Moment;
  defaultValue?: Moment;
  disabled?: boolean;
  sx?: SxProps;
};

export const DatePicker: React.FC<DatePickerProps> = (props) => {
  const { onChange, value, defaultValue, disabled = false, sx = {} } = props;

  const handleChange = (value: Moment) => {
    onChange(value);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterMoment}>
      <MUIDaterPicker
        label="Enter date here..."
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
        disabled={disabled}
        sx={{ minWidth: "150px", ...sx }}
        slotProps={{
          textField: {
            size: "small",
            error: false,
          },
        }}
      />
    </LocalizationProvider>
  );
};
