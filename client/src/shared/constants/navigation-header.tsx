import { PATHS } from "@/config/paths";

export const NAVIGATION_HEADER = [
  {
    label: "choice",
    pathname: PATHS.ADMISSION,
  },
  {
    label: "commision",
    pathname: PATHS.CONTACTS,
  },
  {
    label: "education-programs",
    pathname: PATHS.EDU_PROGRAMS,
  },
  {
    label: "questions",
    pathname: PATHS.QUESTIONS,
  },
] as const;
