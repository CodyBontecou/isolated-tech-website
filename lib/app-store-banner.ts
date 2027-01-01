/**
 * Metadata for Apple's Smart App Banner, which Safari on iPhone and iPad draws at the top of an app's page.
 * Empty when the app has no App Store link.
 */
export function appStoreBanner(storeUrl: string | null | undefined): Record<string, string> {
  const id = storeUrl?.match(/^https:\/\/(?:apps|itunes)\.apple\.com\/.*\bid(\d+)/)?.[1];
  return id ? { "apple-itunes-app": `app-id=${id}` } : {};
}
