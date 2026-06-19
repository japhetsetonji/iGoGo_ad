// Entry point for the Remotion CLI (Studio + render).
// `remotion studio src/remotion/index.ts` and the render script both
// load this file and expect registerRoot() to be called.
import { registerRoot } from "remotion";
import { RemotionRoot } from "./Root";

registerRoot(RemotionRoot);
