import { ConvexError } from "convex/values";
import { describe, expect, it } from "vitest";
import { getConvexAuthUserMessage } from "./authErrorMessage";

describe("getConvexAuthUserMessage", () => {
  it("localizes known ConvexError identifiers in zh-CN and en", () => {
    expect(
      getConvexAuthUserMessage(new ConvexError("Invalid credentials"), "登录失败", "zh-CN")
    ).toBe("邮箱或密码不正确。");
    expect(
      getConvexAuthUserMessage(new ConvexError("Invalid credentials"), "Sign-in failed", "en")
    ).toBe("Email or password is incorrect.");
    expect(
      getConvexAuthUserMessage(new ConvexError("TooManyFailedAttempts"), "登录失败", "zh-CN")
    ).toBe("登录尝试次数过多，请等待几分钟后再试。");
    expect(getConvexAuthUserMessage(new ConvexError("Invalid code"), "验证失败", "zh-CN")).toBe(
      "验证码不正确或已过期，请重新获取验证码后再试。"
    );
    expect(getConvexAuthUserMessage(new ConvexError("Invalid password"), "登录失败", "zh-CN")).toBe(
      "密码长度至少需要 8 位。"
    );
  });

  it("falls back to localized fallback instead of leaking raw English errors in zh-CN", () => {
    expect(
      getConvexAuthUserMessage(new Error("Unexpected OAuth state mismatch"), "登录失败", "zh-CN")
    ).toBe("登录失败");
    expect(
      getConvexAuthUserMessage(new Error("Unexpected OAuth state mismatch"), "Sign-in failed", "en")
    ).toBe("Unexpected OAuth state mismatch");
  });
});
