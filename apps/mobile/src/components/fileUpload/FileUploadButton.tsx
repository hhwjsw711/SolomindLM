import { api } from "@convex/_generated/api";
import type { Id } from "@convex/_generated/dataModel";
import { FileUploadError, getUploadErrorCopy } from "@mobile/components/fileUpload/uploadError";
import { useMobileI18n } from "@mobile/i18n/useMobileI18n";
import {
  pickDocument,
  pickFromCamera,
  pickFromLibrary,
} from "@mobile/services/fileUpload/nativeFilePicker";
import { uploadPickedFileToNotebook } from "@mobile/services/fileUpload/uploadService";
import { log } from "@mobile/utils/logger";
import { useConvexAuth, useMutation } from "convex/react";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  type ViewStyle,
} from "react-native";

export function FileUploadButton({ notebookId, style }: { notebookId: string; style?: ViewStyle }) {
  const { isAuthenticated } = useConvexAuth();
  const { locale, t } = useMobileI18n();
  const generateUploadUrl = useMutation(api.documents.index.generateUploadUrl);
  const createDocument = useMutation(api.documents.index.upload);
  const [busy, setBusy] = useState(false);

  const runUpload = async (
    picker: () => Promise<{
      uri: string;
      name: string;
      mimeType?: string;
      size?: number;
    } | null>
  ) => {
    if (!isAuthenticated) {
      Alert.alert(t("upload.signInRequiredTitle"), t("upload.signInRequiredPrompt"));
      return;
    }
    try {
      setBusy(true);
      const picked = await picker();
      if (!picked) return;
      await uploadPickedFileToNotebook({
        generateUploadUrl: () => generateUploadUrl(),
        createDocument: (args) =>
          createDocument({
            notebookId: notebookId as Id<"notebooks">,
            type: "file",
            storageId: args.storageId,
            fileName: args.fileName,
            fileSize: args.fileSize,
            contentType: args.contentType,
          }),
        notebookId,
        fileUri: picked.uri,
        fileName: picked.name,
        mimeType: picked.mimeType,
        fileSize: picked.size,
      });
      Alert.alert(t("upload.uploadedTitle"), t("upload.uploadedMessage"));
    } catch (e) {
      const isPermissionError =
        e instanceof FileUploadError &&
        (e.code === "CAMERA_PERMISSION_DENIED" || e.code === "PHOTO_LIBRARY_PERMISSION_DENIED");
      if (!isPermissionError) {
        log.error("[FileUpload] Upload failed", e);
      }
      const copy = getUploadErrorCopy(e, locale);
      Alert.alert(copy.title, copy.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Pressable
      style={[styles.fab, style]}
      disabled={busy}
      accessibilityLabel={t("upload.addSourceTitle")}
      onPress={() =>
        Alert.alert(t("upload.addSourceTitle"), t("upload.addSourceMessage"), [
          { text: t("upload.optionFile"), onPress: () => void runUpload(pickDocument) },
          { text: t("upload.optionPhotoLibrary"), onPress: () => void runUpload(pickFromLibrary) },
          { text: t("upload.optionCamera"), onPress: () => void runUpload(pickFromCamera) },
          { text: t("upload.optionCancel"), style: "cancel" },
        ])
      }
    >
      {busy ? <ActivityIndicator color="#fff" /> : <Text style={styles.fabText}>＋</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    right: 20,
    bottom: 28,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#2f95dc",
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  fabText: { color: "#fff", fontSize: 28, lineHeight: 32, marginTop: -2 },
});
