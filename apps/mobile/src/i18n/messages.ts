import type { MobileLocale } from "./locales";

export const mobileEnMessages = {
  // Navigation & not-found
  "notFound.headerTitle": "Oops!",
  "notFound.title": "This screen doesn't exist.",
  "notFound.goHome": "Go to home screen!",

  // Language switcher
  "locale.switchToZh": "中文",
  "locale.switchToEn": "EN",
  "locale.toggleA11yToZh": "Switch language to Simplified Chinese",
  "locale.toggleA11yToEn": "Switch language to English",

  // WebView load errors
  "webview.missingBaseUrl":
    "Set EXPO_PUBLIC_WEB_URL in apps/mobile/.env.local (see .env.local.example).",
  "webview.tryAgain": "Try again",
  "webview.error.networkTitle": "Can't reach Better Memory",
  "webview.error.networkMessage": "Check your internet connection and try again.",
  "webview.error.httpTitle": "Better Memory didn't load",
  "webview.error.httpMessage":
    "The server returned an error (HTTP {status}). Try again in a moment.",

  // File upload button & alerts
  "upload.addSourceTitle": "Add source",
  "upload.addSourceMessage": "Choose a source",
  "upload.optionFile": "File",
  "upload.optionPhotoLibrary": "Photo library",
  "upload.optionCamera": "Camera",
  "upload.optionCancel": "Cancel",
  "upload.signInRequiredTitle": "Sign in required",
  "upload.signInRequiredPrompt":
    "Open the Home tab and complete sign-in in the web view so your session syncs to the app. Then try again.",
  "upload.uploadedTitle": "Uploaded",
  "upload.uploadedMessage": "Your file was added to this notebook.",

  // Upload error copy
  "upload.error.cameraPermissionTitle": "Camera access needed",
  "upload.error.cameraPermissionMessage":
    "Allow camera access in your device settings to take a photo.",
  "upload.error.photoPermissionTitle": "Photo library access needed",
  "upload.error.photoPermissionMessage":
    "Allow photo access in your device settings to choose an image.",
  "upload.error.fileReadTitle": "Couldn't read file",
  "upload.error.fileReadMessage":
    "We couldn't read that file from your device. Try choosing it again.",
  "upload.error.storageUploadTitle": "Upload failed",
  "upload.error.storageUploadMessage":
    "Couldn't upload your file right now. Check your internet connection and try again.",
  "upload.error.storageInvalidTitle": "Upload failed",
  "upload.error.storageInvalidMessage":
    "The server returned an unexpected response while uploading. Please try again.",
  "upload.error.defaultTitle": "Upload failed",
  "upload.error.defaultMessage": "Couldn't upload your file right now. Please try again.",
  "upload.error.sessionExpiredMessage":
    "Your session expired. Open the Home tab to sign in again, then try uploading.",
  "upload.error.connectionTitle": "Connection issue",
  "upload.error.connectionMessage":
    "Couldn't reach Better Memory. Check your internet connection and try again.",
  "upload.error.sourceLimitTitle": "Source limit reached",
  "upload.error.sourceLimitMessage": "This notebook has reached its source limit.",
  "upload.error.proRequiredTitle": "Pro plan required",
  "upload.error.proRequiredMessage": "This feature requires Better Memory Pro.",
  "upload.error.limitTitle": "Limit reached",
  "upload.error.limitMessage": "You've reached your current plan limit.",
  "upload.error.forbiddenTitle": "Upload not allowed",
  "upload.error.forbiddenMessage": "You don't have permission to add sources to this notebook.",
  "upload.error.notFoundTitle": "Notebook not found",
  "upload.error.notFoundMessage": "This notebook could not be found.",
  "upload.error.serviceUnavailableTitle": "Service unavailable",
  "upload.error.serviceUnavailableMessage":
    "Better Memory is temporarily unavailable. Try again in a moment.",
  "upload.error.invalidFileTitle": "Invalid file",
  "upload.error.invalidFileMessage":
    "This file couldn't be accepted. Check the file and try again.",
} as const;

export type MobileMessageKey = keyof typeof mobileEnMessages;

export const mobileZhCNMessages: Record<MobileMessageKey, string> = {
  // Navigation & not-found
  "notFound.headerTitle": "页面未找到",
  "notFound.title": "该页面不存在。",
  "notFound.goHome": "返回首页",

  // Language switcher
  "locale.switchToZh": "中文",
  "locale.switchToEn": "EN",
  "locale.toggleA11yToZh": "将界面语言切换为简体中文",
  "locale.toggleA11yToEn": "Switch language to English",

  // WebView load errors
  "webview.missingBaseUrl":
    "请在 apps/mobile/.env.local 中设置 EXPO_PUBLIC_WEB_URL（参考 .env.local.example）。",
  "webview.tryAgain": "重试",
  "webview.error.networkTitle": "无法连接 Better Memory",
  "webview.error.networkMessage": "请检查网络连接后重试。",
  "webview.error.httpTitle": "Better Memory 加载失败",
  "webview.error.httpMessage": "服务器返回错误（HTTP {status}），请稍后重试。",

  // File upload button & alerts
  "upload.addSourceTitle": "添加来源",
  "upload.addSourceMessage": "请选择来源方式",
  "upload.optionFile": "文件",
  "upload.optionPhotoLibrary": "相册",
  "upload.optionCamera": "拍照",
  "upload.optionCancel": "取消",
  "upload.signInRequiredTitle": "请先登录",
  "upload.signInRequiredPrompt": "请先在首页完成登录以同步账号会话，然后再尝试上传。",
  "upload.uploadedTitle": "上传成功",
  "upload.uploadedMessage": "文件已添加到当前笔记本。",

  // Upload error copy
  "upload.error.cameraPermissionTitle": "需要相机权限",
  "upload.error.cameraPermissionMessage": "请在系统设置中允许访问相机以拍照上传。",
  "upload.error.photoPermissionTitle": "需要相册权限",
  "upload.error.photoPermissionMessage": "请在系统设置中允许访问相册以选择图片。",
  "upload.error.fileReadTitle": "无法读取文件",
  "upload.error.fileReadMessage": "无法从设备读取该文件，请重新选择后再试。",
  "upload.error.storageUploadTitle": "上传失败",
  "upload.error.storageUploadMessage": "当前无法上传文件，请检查网络后重试。",
  "upload.error.storageInvalidTitle": "上传失败",
  "upload.error.storageInvalidMessage": "上传时服务器返回了异常响应，请稍后重试。",
  "upload.error.defaultTitle": "上传失败",
  "upload.error.defaultMessage": "当前无法上传文件，请稍后重试。",
  "upload.error.sessionExpiredMessage": "登录状态已过期，请返回首页重新登录后再上传。",
  "upload.error.connectionTitle": "网络异常",
  "upload.error.connectionMessage": "无法连接 Better Memory，请检查网络后重试。",
  "upload.error.sourceLimitTitle": "已达来源上限",
  "upload.error.sourceLimitMessage": "当前笔记本的来源数量已达到上限。",
  "upload.error.proRequiredTitle": "需要 Pro 方案",
  "upload.error.proRequiredMessage": "此功能需要升级至 Better Memory Pro。",
  "upload.error.limitTitle": "已达用量上限",
  "upload.error.limitMessage": "已达到当前方案的用量上限。",
  "upload.error.forbiddenTitle": "无上传权限",
  "upload.error.forbiddenMessage": "你没有权限向此笔记本添加来源。",
  "upload.error.notFoundTitle": "未找到笔记本",
  "upload.error.notFoundMessage": "找不到此笔记本。",
  "upload.error.serviceUnavailableTitle": "服务暂不可用",
  "upload.error.serviceUnavailableMessage": "Better Memory 服务暂时不可用，请稍后重试。",
  "upload.error.invalidFileTitle": "文件无效",
  "upload.error.invalidFileMessage": "无法接收此文件，请检查文件格式后重试。",
};

const CATALOGS: Record<MobileLocale, Record<MobileMessageKey, string>> = {
  en: mobileEnMessages,
  "zh-CN": mobileZhCNMessages,
};

export function translateMobile(
  locale: MobileLocale,
  key: MobileMessageKey,
  params?: Record<string, string | number>
): string {
  const template = CATALOGS[locale][key] ?? mobileEnMessages[key];
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_match, name: string) =>
    name in params ? String(params[name]) : `{${name}}`
  );
}
