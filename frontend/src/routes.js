// src/routes.js
export const ROUTES = {
  STUDENTS: {
    INDEX: "/",
    CREATE: "/students/create",
    EDIT: (id = ":id") => `/students/edit/${id}`,
  },
  LECTURERS: {
    INDEX: "/lecturers",
    CREATE: "/lecturers/create",
    EDIT: (id = ":id") => `/lecturers/${id}/edit`,
  },
  CHATBOT: {
    INDEX: "/chatbot",
  },
  VOICE: {
    INDEX: "/voice",
  },
  FILES: {
    INDEX: "/files",
  },
  AI: {
    INDEX: "/ai",
  },
};
