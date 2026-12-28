import { Astal, Gdk } from "ags/gtk4"
import app from "ags/gtk4/app"
import Gtk from "gi://Gtk?version=4.0"
import { powerAction } from "./state"
import { execAsync } from "ags/process"

export default function Confirmation() {
  return (
    <window
      name={"confirmation"}
      class={"confirmation"}
      visible={false}
      anchor={Astal.WindowAnchor.NONE}
      keymode={Astal.Keymode.EXCLUSIVE}
      exclusivity={Astal.Exclusivity.EXCLUSIVE}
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
      <box class={"box-confirm"} orientation={Gtk.Orientation.VERTICAL}>
        <box orientation={Gtk.Orientation.VERTICAL} class={"box-text"}>
          <label
            valign={Gtk.Align.CENTER}
            halign={Gtk.Align.CENTER}
            hexpand
            vexpand
            class={"text"}
            label={powerAction((value) => `Are you sure want to ${value}?`)}
          ></label>
        </box>
        <box class={"box-button"} spacing={12}>
          <button
            valign={Gtk.Align.CENTER}
            halign={Gtk.Align.CENTER}
            hexpand
            vexpand
            class={"button"}
            label={"Yes"}
            onClicked={() => {
              const command = {
                shutdown: ["systemctl", "poweroff"],
                reboot: ["systemctl", "reboot"],
                hibernate: ["systemctl", "hibernate"],
                suspend: ["systemctl", "suspend"],
              }

              execAsync(command[powerAction.get()])
              const win = app.get_window("confirmation")
              if (win) win.visible = false
            }}
          ></button>
          <button
            valign={Gtk.Align.CENTER}
            halign={Gtk.Align.CENTER}
            hexpand
            vexpand
            class={"button"}
            label={"No"}
            onClicked={(self) => {
              const win = self.get_root()
              if (win instanceof Gtk.Window) {
                win.visible = false
              }
            }}
          ></button>
        </box>
      </box>
    </window>
  )
}
