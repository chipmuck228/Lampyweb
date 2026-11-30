export type InstallOptions = { channel: "testflight" } | { channel: "app-store"; appStoreUrl: string };

export function resolveInstallOptions(env: {
  NEXT_PUBLIC_IOS_INSTALL_CHANNEL?: string;
  NEXT_PUBLIC_IOS_APP_URL?: string;
}): InstallOptions {
  const channel = env.NEXT_PUBLIC_IOS_INSTALL_CHANNEL?.trim() || "testflight";
  if (channel === "testflight") return { channel };
  if (channel !== "app-store") throw new Error("NEXT_PUBLIC_IOS_INSTALL_CHANNEL must be testflight or app-store");
  const raw = env.NEXT_PUBLIC_IOS_APP_URL?.trim() || "";
  let url: URL;
  try { url = new URL(raw); } catch { throw new Error("App Store installation requires NEXT_PUBLIC_IOS_APP_URL"); }
  if (url.protocol !== "https:" || url.hostname !== "apps.apple.com" || url.username || url.password || url.port ||
      !/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?app\/(?:[^/]+\/)?id[1-9]\d*\/?$/i.test(url.pathname)) {
    throw new Error("NEXT_PUBLIC_IOS_APP_URL must be a valid https://apps.apple.com/.../id... app link");
  }
  return { channel, appStoreUrl: url.href };
}

export function getInstallOptions(): InstallOptions {
  return resolveInstallOptions({
    NEXT_PUBLIC_IOS_INSTALL_CHANNEL: process.env.NEXT_PUBLIC_IOS_INSTALL_CHANNEL,
    NEXT_PUBLIC_IOS_APP_URL: process.env.NEXT_PUBLIC_IOS_APP_URL,
  });
}
