import { FileUploadError, getUploadErrorCopy } from "@mobile/components/fileUpload/uploadError";
import { getLoadErrorCopy } from "@mobile/components/web/webViewLoadError";
import { normalizeMobileLocale } from "./locales";
import { mobileEnMessages, mobileZhCNMessages, translateMobile } from "./messages";

function extractPlaceholders(value: string): string[] {
  return [...value.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
}

describe("mobile i18n", () => {
  it("normalizes English and Chinese locale codes", () => {
    expect(normalizeMobileLocale("zh-Hans-CN")).toBe("zh-CN");
    expect(normalizeMobileLocale("zh_CN")).toBe("zh-CN");
    expect(normalizeMobileLocale("en-US")).toBe("en");
    expect(normalizeMobileLocale("fr-FR")).toBeNull();
  });

  it("keeps en and zh-CN catalogs strictly in sync with matching placeholders", () => {
    const enKeys = Object.keys(mobileEnMessages).sort();
    const zhKeys = Object.keys(mobileZhCNMessages).sort();
    expect(zhKeys).toEqual(enKeys);

    for (const key of enKeys as Array<keyof typeof mobileEnMessages>) {
      expect(mobileEnMessages[key].trim().length).toBeGreaterThan(0);
      expect(mobileZhCNMessages[key].trim().length).toBeGreaterThan(0);
      expect(extractPlaceholders(mobileZhCNMessages[key])).toEqual(
        extractPlaceholders(mobileEnMessages[key])
      );
    }
  });

  it("translates and interpolates parameters in both locales", () => {
    expect(translateMobile("en", "webview.error.httpMessage", { status: 503 })).toContain(
      "HTTP 503"
    );
    expect(translateMobile("zh-CN", "webview.error.httpMessage", { status: 503 })).toContain(
      "HTTP 503"
    );
    expect(translateMobile("zh-CN", "upload.addSourceTitle")).toBe("添加来源");
  });

  it("localizes WebView load error copy into zh-CN", () => {
    const netCopy = getLoadErrorCopy(
      { kind: "network" },
      "https://better-memory.com",
      false,
      "zh-CN"
    );
    expect(netCopy.title).toBe("无法连接 Better Memory");

    const httpCopy = getLoadErrorCopy(
      { kind: "http", status: 502 },
      "https://better-memory.com",
      false,
      "zh-CN"
    );
    expect(httpCopy.title).toBe("Better Memory 加载失败");
    expect(httpCopy.message).toContain("502");
  });

  it("localizes upload error copy into zh-CN", () => {
    expect(getUploadErrorCopy(new FileUploadError("CAMERA_PERMISSION_DENIED"), "zh-CN").title).toBe(
      "需要相机权限"
    );
    expect(
      getUploadErrorCopy({ data: { code: "SOURCE_LIMIT_REACHED", message: "limit" } }, "zh-CN")
        .title
    ).toBe("已达来源上限");
    expect(getUploadErrorCopy(new Error("Network request failed"), "zh-CN").title).toBe("网络异常");
  });
});
