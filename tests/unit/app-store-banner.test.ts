import { describe, expect, it } from "vitest";
import { appStoreBanner } from "@/lib/app-store-banner";

describe("appStoreBanner", () => {
  it("reads the app id from an App Store link", () => {
    const banner = { "apple-itunes-app": "app-id=6754865693" };
    expect(appStoreBanner("https://apps.apple.com/app/id6754865693")).toEqual(banner);
    expect(appStoreBanner("https://apps.apple.com/us/app/instarep-ly/id6754865693?pt=1&ct=site")).toEqual(banner);
  });

  it("adds nothing without an App Store link", () => {
    for (const url of [null, undefined, "", "https://example.com/id6754865693", "https://testflight.apple.com/join/abc"]) {
      expect(appStoreBanner(url)).toEqual({});
    }
  });
});
