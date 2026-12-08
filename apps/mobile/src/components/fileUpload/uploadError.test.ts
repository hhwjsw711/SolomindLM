import { ConvexError } from "convex/values";
import { FileUploadError, getUploadErrorCopy } from "./uploadError";

describe("getUploadErrorCopy", () => {
  it("maps camera and photo library permission denials to actionable copy", () => {
    expect(getUploadErrorCopy(new FileUploadError("CAMERA_PERMISSION_DENIED"))).toEqual({
      title: "Camera access needed",
      message: "Allow camera access in your device settings to take a photo.",
    });
    expect(getUploadErrorCopy(new FileUploadError("PHOTO_LIBRARY_PERMISSION_DENIED"))).toEqual({
      title: "Photo library access needed",
      message: "Allow photo access in your device settings to choose an image.",
    });
  });

  it("maps local read, storage upload, and malformed response errors", () => {
    expect(getUploadErrorCopy(new FileUploadError("FILE_READ_FAILED")).title).toBe(
      "Couldn't read file"
    );
    expect(getUploadErrorCopy(new FileUploadError("STORAGE_UPLOAD_FAILED")).message).toMatch(
      /internet connection/
    );
    expect(getUploadErrorCopy(new FileUploadError("STORAGE_INVALID_RESPONSE")).message).toMatch(
      /unexpected response/
    );
  });

  it("preserves structured source limit ConvexErrors with a clear title", () => {
    const err = new ConvexError({
      code: "SOURCE_LIMIT_REACHED",
      message: "Source limit reached (20/20). Upgrade to Pro for up to 200 sources per notebook.",
      limitType: "source",
      current: 20,
      limit: 20,
      isPro: false,
    });

    expect(getUploadErrorCopy(err)).toEqual({
      title: "Source limit reached",
      message: "Source limit reached (20/20). Upgrade to Pro for up to 200 sources per notebook.",
    });
  });

  it("maps UNAUTHENTICATED and FORBIDDEN ConvexErrors cleanly", () => {
    expect(
      getUploadErrorCopy(new ConvexError({ code: "UNAUTHENTICATED", message: "Unauthenticated" }))
    ).toEqual({
      title: "Sign in required",
      message: "Your session expired. Open the Home tab to sign in again, then try uploading.",
    });

    expect(
      getUploadErrorCopy(
        new ConvexError({ code: "FORBIDDEN", message: "Only notebook editors can add sources." })
      )
    ).toEqual({
      title: "Upload not allowed",
      message: "Only notebook editors can add sources.",
    });
  });

  it("extracts structured ConvexError payloads wrapped inside Convex transport messages", () => {
    const wrapped = new Error(
      '[CONVEX M(documents/index:upload)] [Request ID: req_123] Server Error\nUncaught ConvexError: {"code":"BAD_REQUEST","message":"This file type is not supported."}\nCalled by client'
    );

    expect(getUploadErrorCopy(wrapped)).toEqual({
      title: "Upload failed",
      message: "This file type is not supported.",
    });
  });

  it("maps network fetch failures and AbortErrors to a connection message", () => {
    expect(getUploadErrorCopy(new TypeError("Network request failed"))).toEqual({
      title: "Connection issue",
      message: "Couldn't reach Better Memory. Check your internet connection and try again.",
    });

    const abortErr = new Error("Aborted");
    abortErr.name = "AbortError";
    expect(getUploadErrorCopy(abortErr).title).toBe("Connection issue");
  });

  it("never leaks opaque runtime errors or Convex boilerplate to users", () => {
    for (const raw of [
      new TypeError("Cannot read properties of undefined (reading 'storageId')"),
      new Error("[CONVEX M(documents/index:upload)] [Request ID: abc] Server Error"),
      new SyntaxError("JSON Parse error: Unexpected character: <"),
      null,
      undefined,
      42,
    ]) {
      const copy = getUploadErrorCopy(raw);
      expect(copy).toEqual({
        title: "Upload failed",
        message: "Couldn't upload your file right now. Please try again.",
      });
      expect(copy.message).not.toMatch(/CONVEX|Request ID|TypeError|SyntaxError|Unknown error/i);
    }
  });
});
