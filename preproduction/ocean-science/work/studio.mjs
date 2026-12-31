import upper from "../trials/shutter.matte" with { type: "text" };
import lower from "../trials/receiver.matte" with { type: "text" };
import { rig } from "./trial.mjs";

export const studio = rig(upper, lower);
