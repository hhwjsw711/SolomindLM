import { FileUploadError } from "@mobile/components/fileUpload/uploadError";
import { uploadPickedFileToNotebook } from "./uploadService";

describe("uploadPickedFileToNotebook", () => {
  const originalFetch = global.fetch;

  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  it("uploads the file bytes and creates the notebook document", async () => {
    const fileBuffer = new Uint8Array([1, 2, 3]).buffer;
    const fetchMock = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        arrayBuffer: jest.fn().mockResolvedValue(fileBuffer),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValue({ storageId: "storage_123" }),
      });
    global.fetch = fetchMock as unknown as typeof fetch;

    const createDocument = jest.fn().mockResolvedValue({ documentId: "doc_456" });

    const result = await uploadPickedFileToNotebook({
      generateUploadUrl: jest.fn().mockResolvedValue("https://upload.example.com/put"),
      createDocument,
      notebookId: "nb_1",
      fileUri: "file:///tmp/notes.pdf",
      fileName: "notes.pdf",
      mimeType: "application/pdf",
      fileSize: 3,
    });

    expect(result).toEqual({ documentId: "doc_456" });
    expect(createDocument).toHaveBeenCalledWith({
      notebookId: "nb_1",
      type: "file",
      storageId: "storage_123",
      fileName: "notes.pdf",
      fileSize: 3,
      contentType: "application/pdf",
    });
  });

  it("throws FILE_READ_FAILED when the local file cannot be read", async () => {
    global.fetch = jest.fn().mockResolvedValueOnce({ ok: false }) as unknown as typeof fetch;

    await expect(
      uploadPickedFileToNotebook({
        generateUploadUrl: jest.fn().mockResolvedValue("https://upload.example.com/put"),
        createDocument: jest.fn(),
        notebookId: "nb_1",
        fileUri: "file:///tmp/missing.pdf",
        fileName: "missing.pdf",
      })
    ).rejects.toMatchObject({
      name: "FileUploadError",
      code: "FILE_READ_FAILED",
    });
  });

  it("throws STORAGE_UPLOAD_FAILED when storage returns a non-OK HTTP status", async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        arrayBuffer: jest.fn().mockResolvedValue(new ArrayBuffer(4)),
      })
      .mockResolvedValueOnce({ ok: false }) as unknown as typeof fetch;

    await expect(
      uploadPickedFileToNotebook({
        generateUploadUrl: jest.fn().mockResolvedValue("https://upload.example.com/put"),
        createDocument: jest.fn(),
        notebookId: "nb_1",
        fileUri: "file:///tmp/notes.pdf",
        fileName: "notes.pdf",
      })
    ).rejects.toBeInstanceOf(FileUploadError);
  });

  it("throws STORAGE_INVALID_RESPONSE when storage returns malformed or empty JSON", async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        arrayBuffer: jest.fn().mockResolvedValue(new ArrayBuffer(4)),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: jest.fn().mockResolvedValue({}),
      }) as unknown as typeof fetch;

    await expect(
      uploadPickedFileToNotebook({
        generateUploadUrl: jest.fn().mockResolvedValue("https://upload.example.com/put"),
        createDocument: jest.fn(),
        notebookId: "nb_1",
        fileUri: "file:///tmp/notes.pdf",
        fileName: "notes.pdf",
      })
    ).rejects.toMatchObject({
      name: "FileUploadError",
      code: "STORAGE_INVALID_RESPONSE",
    });
  });
});
