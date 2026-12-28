import app from "ags/gtk4/app"
import { Gtk, Gdk, Astal } from "ags/gtk4"

export default function Calender(gdkmonitor: Gdk.Monitor) {
  const { TOP, BOTTOM, RIGHT, LEFT } = Astal.WindowAnchor

  return (
    <window
      visible={false}
      name={"calender"}
      class={"window-calender"}
      gdkmonitor={gdkmonitor}
      exclusivity={Astal.Exclusivity.NORMAL}
      keymode={Astal.Keymode.ON_DEMAND}
      anchor={TOP | LEFT}
      application={app}
      marginTop={10}
      marginLeft={5}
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
      <box class={"calender-container"}>
        <Gtk.Calendar class={"calender"}></Gtk.Calendar>
      </box>
    </window>
  )
}
