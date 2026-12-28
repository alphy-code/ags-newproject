import { createState } from "ags";

export type sideState = "wallpaper" | "launcher" | "status"

export const [sideState, setSideState] = createState<sideState>("launcher")
