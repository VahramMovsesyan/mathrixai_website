import { EmploymentTypes } from "src/shared/config";

export const BASE_URL = "http://localhost:5111/api/";
export const URL_PATH = "http://mathix.ai";

export const endPoints: {
  [key in "careers" | "blogs"]: string;
} = {
  careers: "career/",
  blogs: "blog/",
};

export const employmentLabels: Record<EmploymentTypes, string> = {
  [EmploymentTypes.CONTACT]: "Contact",
  [EmploymentTypes.FULL_TIME]: "Full time",
  [EmploymentTypes.REMOTE]: "Remote",
  [EmploymentTypes.HALF_TIME]: "Half time",
};
