import app from "ags/gtk4/app"
import { Gtk, Gdk, Astal } from "ags/gtk4"
import { createPoll } from "ags/time"
import { sideState, setSideState } from "./sideState"
import { With } from "ags"
import Status from "./sideContent/status"

export default function SideWindow(gdkmonitor: Gdk.Monitor) {
  const { TOP, BOTTOM, LEFT, RIGHT } = Astal.WindowAnchor

  return (
    <window
      name={"side-window"}
      visible={false}
      anchor={RIGHT | TOP | BOTTOM}
      exclusivity={Astal.Exclusivity.EXCLUSIVE}
      keymode={Astal.Keymode.ON_DEMAND}
      gdkmonitor={gdkmonitor}
      application={app}
      $={(self) => {
        const controller = new Gtk.EventControllerKey()

        controller.connect("key-pressed", (_, keyval) => {
          if (keyval === Gdk.KEY_Escape) {
            self.visible = false
            return true
          }
          return false
        })
        self.add_controller(controller)
      }}
    >
      <box>
        <box class={"side-window"} orientation={Gtk.Orientation.VERTICAL}>

          <box class={"side-content"}>
            <With value={sideState}>
              {(value) => {
                if (value === "launcher") {
                  return <label label={"Launcher"}></label>
                }

                if (value === "wallpaper") {
                  return <label label={"Wallpaper"}></label>
                }

                if (value === "status") {
                  return (
                    <Status></Status>
                  )
                }
              }}
            </With>
          </box>
        </box>

        <box class={"chooser"} orientation={Gtk.Orientation.VERTICAL}>
          <button
            cssClasses={["chooser-button", "flat"]}
            onClicked={() => {
              setSideState("status")
            }}
            label={"A"}
          ></button>
          <button
            cssClasses={["chooser-button", "flat"]}
            onClicked={() => {
              setSideState("launcher")
            }}
            label={"B"}
          ></button>
          <button
            cssClasses={["chooser-button", "flat"]}
            onClicked={() => {
              setSideState("wallpaper")
            }}
            label={"C"}
          ></button>
        </box>
      </box>
    </window>
  )
}
