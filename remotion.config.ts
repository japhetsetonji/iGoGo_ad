// Configuration for the Remotion CLI (`remotion studio` and `remotion render`).
// This file is NOT used by the Vite web app — only by the CLI commands.
import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);

// Render output defaults. Override on the CLI as needed, e.g.
//   npm run remotion:render -- --codec=h264 --crf=18
Config.setCodec("h264");
