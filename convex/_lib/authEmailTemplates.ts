export interface AuthOtpEmail {
  subject: string;
  text: string;
}

/**
 * Bilingual (English + Simplified Chinese) verification email.
 * Auth verification runs before a user may have saved preferences in Convex, so including both
 * languages ensures both English and Chinese users immediately see clear instructions.
 */
export function buildVerificationOtpEmail(token: string): AuthOtpEmail {
  return {
    subject: "Verify your email for Better Memory | 验证你的 Better Memory 邮箱",
    text: [
      `Your verification code is: ${token}`,
      "",
      "If you did not request this, you can ignore this email.",
      "",
      "---",
      "",
      `你的 Better Memory 邮箱验证码为：${token}`,
      "",
      "如果这不是你本人操作，请直接忽略此邮件。",
    ].join("\n"),
  };
}

/**
 * Bilingual (English + Simplified Chinese) password reset email.
 */
export function buildPasswordResetOtpEmail(token: string): AuthOtpEmail {
  return {
    subject: "Reset your Better Memory password | 重置你的 Better Memory 密码",
    text: [
      `Your password reset code is: ${token}`,
      "",
      "If you did not request a reset, you can ignore this email.",
      "",
      "---",
      "",
      `你的 Better Memory 密码重置验证码为：${token}`,
      "",
      "如果这不是你本人申请重置密码，请直接忽略此邮件。",
    ].join("\n"),
  };
}
