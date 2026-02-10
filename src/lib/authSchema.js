import { APIError } from "better-auth/api";

const PASSWORD_REGEX = {
  hasLetter: /[A-Za-z]/,
  hasNumber: /\d/,
  hasSpecial: /[@$!%*#?&!]/,
};

export const authHooks = {
  before: async (ctx) => {
    // Better Auth default path for email signup is /sign-up/email
    if (ctx.path !== "/sign-up/email") {
      return;
    }

    const { name, email, password } = ctx.body || {};

    // Validate name
    if (!name || name.length < 2) {
      throw new APIError("BAD_REQUEST", {
        message: "Name must be at least 2 characters!",
      });
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      throw new APIError("BAD_REQUEST", {
        message: "Enter a valid email",
      });
    }

    // Validate password
    if (!password || password.length < 8) {
      throw new APIError("BAD_REQUEST", {
        message: "Password must be at least 8 characters",
      });
    }

    if (!PASSWORD_REGEX.hasLetter.test(password)) {
      throw new APIError("BAD_REQUEST", {
        message: "Password must contain at least one letter",
      });
    }

    if (!PASSWORD_REGEX.hasNumber.test(password)) {
      throw new APIError("BAD_REQUEST", {
        message: "Password must contain at least one number",
      });
    }

    if (!PASSWORD_REGEX.hasSpecial.test(password)) {
      throw new APIError("BAD_REQUEST", {
        message: "Password must contain at least one special character",
      });
    }
  },
};
