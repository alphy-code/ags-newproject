import app from "ags/gtk4/app"
import { Gtk, Gdk, Astal } from "ags/gtk4"

export default function StorageInfo(gdkmonitor: Gdk.Monitor) {
  const { TOP, BOTTOM, LEFT, RIGHT } = Astal.WindowAnchor
  return (
    <window
      visible={false}
      name={"storage"}
      class={"storage"}
      anchor={BOTTOM | LEFT}
      gdkmonitor={gdkmonitor}
      exclusivity={Astal.Exclusivity.NORMAL}
      keymode={Astal.Keymode.ON_DEMAND}
      application={app}
      marginLeft={3}
      marginBottom={36}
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
      <box
        widthRequest={100}
        heightRequest={250}
        class={"storage-container"}
      ></box>
    </window>
  )
}
