import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "@/lib/prisma";
import { authHooks } from "@/lib/authSchema";
import { sendEmail } from "@/lib/email";

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "client",
        input: false,
      },
    },
  },

  socialProviders: {
    google: {
      enabled: true,
      prompt: "select_account",
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },

  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
    requireEmailVerification: true,
    minPasswordLength: 8,
    sendResetPassword: async ({ user, url }) => {
      await sendEmail({
        to: user.email,
        subject: "Reset your Threadly password",
        html: `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
  </head>
  <body style="margin: 0; padding: 0; background-color: #0a0a0a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #0a0a0a; padding: 40px 20px;">
      <tr>
        <td align="center">
          <table width="100%" style="max-width: 480px; background-color: #18181b; border-radius: 12px; border: 1px solid #27272a;">
            <tr>
              <td style="padding: 32px 32px 24px; text-align: center;">
                <h1 style="margin: 0; color: #a855f7; font-size: 24px; font-weight: 700;">Threadly</h1>
              </td>
            </tr>
            <tr>
              <td style="padding: 0 32px 32px;">
                <h2 style="color: #fafafa; font-size: 20px; margin: 0 0 16px;">Reset your password</h2>
                <p style="color: #a1a1aa; font-size: 14px; line-height: 1.6; margin: 0 0 24px;">
                  Hi ${user.name || "there"},<br><br>
                  We received a request to reset your password. Click the button below to create a new one.
                </p>
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td align="center">
                      <a href="${url}" style="display: inline-block; background: linear-gradient(135deg, #7c3aed, #a855f7); color: #ffffff; text-decoration: none; font-weight: 600; font-size: 14px; padding: 14px 32px; border-radius: 8px;">
                        Reset Password
                      </a>
                    </td>
                  </tr>
                </table>
                <p style="color: #71717a; font-size: 12px; margin: 24px 0 0; padding-top: 24px; border-top: 1px solid #27272a;">
                  This link expires in 1 hour. If you didn't request this, you can safely ignore this email.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding: 24px 32px; background-color: #0f0f10; border-radius: 0 0 12px 12px;">
                <p style="color: #52525b; font-size: 12px; margin: 0; text-align: center;">
                  © 2024 Threadly. All rights reserved.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
          `,
      });
    },
    onPasswordReset: async ({ user }) => {
      console.log(`Password reset for: ${user.email}`);
    },
  },

  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) => {
      await sendEmail({
        to: user.email,
        subject: "Email Verification",
        html: `Click the link to verify your email: ${url}`,
      });
    },
  },

  session: {
    expiresIn: 60 * 60,
    updateAge: 60 * 15,
    cookieCache: {
      enabled: true,
      maxAge: 60 * 2,
    },
  },

  hooks: authHooks,
});
