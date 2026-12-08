import { FileUploadError } from "@mobile/components/fileUpload/uploadError";

export async function uploadPickedFileToNotebook(options: {
  generateUploadUrl: () => Promise<string>;
  createDocument: (args: {
    notebookId: string;
    type: "file";
    storageId: string;
    fileName: string;
    fileSize?: number;
    contentType?: string;
  }) => Promise<{ documentId: string }>;
  notebookId: string;
  fileUri: string;
  fileName: string;
  mimeType?: string;
  fileSize?: number;
}): Promise<{ documentId: string }> {
  const uploadUrl = await options.generateUploadUrl();

  const fileRes = await fetch(options.fileUri);
  if (!fileRes.ok) {
    throw new FileUploadError("FILE_READ_FAILED");
  }
  const buffer = await fileRes.arrayBuffer();

  const uploadResponse = await fetch(uploadUrl, {
    method: "POST",
    headers: {
      "Content-Type": options.mimeType || "application/octet-stream",
    },
    body: buffer,
  });

  if (!uploadResponse.ok) {
    throw new FileUploadError("STORAGE_UPLOAD_FAILED");
  }

  let storageId: unknown;
  try {
    const body = (await uploadResponse.json()) as { storageId?: unknown };
    storageId = body?.storageId;
  } catch {
    throw new FileUploadError("STORAGE_INVALID_RESPONSE");
  }
  if (typeof storageId !== "string" || storageId.length === 0) {
    throw new FileUploadError("STORAGE_INVALID_RESPONSE");
  }

  const result = await options.createDocument({
    notebookId: options.notebookId,
    type: "file",
    storageId,
    fileName: options.fileName,
    fileSize: options.fileSize,
    contentType: options.mimeType,
  });

  return { documentId: result.documentId };
}
