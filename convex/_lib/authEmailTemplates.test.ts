import { describe, expect, it } from "vitest";
import { buildPasswordResetOtpEmail, buildVerificationOtpEmail } from "./authEmailTemplates";

describe("authEmailTemplates", () => {
  it("builds a bilingual verification email containing the token in both languages", () => {
    const email = buildVerificationOtpEmail("12345678");
    expect(email.subject).toContain("Verify your email for Better Memory");
    expect(email.subject).toContain("验证你的 Better Memory 邮箱");
    expect(email.text).toContain("Your verification code is: 12345678");
    expect(email.text).toContain("你的 Better Memory 邮箱验证码为：12345678");
  });

  it("builds a bilingual password reset email containing the token in both languages", () => {
    const email = buildPasswordResetOtpEmail("87654321");
    expect(email.subject).toContain("Reset your Better Memory password");
    expect(email.subject).toContain("重置你的 Better Memory 密码");
    expect(email.text).toContain("Your password reset code is: 87654321");
    expect(email.text).toContain("你的 Better Memory 密码重置验证码为：87654321");
  });
});
