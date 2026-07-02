/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";
import { enableTailwind } from '@remotion/tailwind-v4';

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.overrideWebpackConfig(enableTailwind);

// The sandbox blocks downloading Remotion's own headless Chrome
// (remotion.media is not on the network allowlist). Reuse the
// Playwright-provisioned Chromium headless shell instead.
if (process.env.CLAUDE_CODE_REMOTE) {
  Config.setBrowserExecutable(
    "/opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell",
  );
}
