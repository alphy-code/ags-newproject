import { createState } from "ags"

export type PowerAction = "shutdown" | "reboot" | "hibernate" | "suspend"

export const [powerAction, setPowerAction] =
  createState<PowerAction>("shutdown")
