import app from "ags/gtk4/app"
import { Astal, Gtk, Gdk } from "ags/gtk4"
import Power from "./Power/power"
import Volume from "./Volume/volume"
import Network from "./Network/network"
import Storage from "./Storage/storage"
import Clock from "./Clock/clock"
import Workspace from "./Workspace/workspace"
import Button from "./Side/button"
import { createState } from "gnim"

export default function Bar(gdkmonitor: Gdk.Monitor) {
  const { TOP, LEFT, RIGHT, BOTTOM } = Astal.WindowAnchor

  const [leftVisible, setLeftVisible] = createState(false)

  return (
    <window
      visible
      name="bar"
      class="window-bar"
      gdkmonitor={gdkmonitor}
      exclusivity={Astal.Exclusivity.EXCLUSIVE}
      anchor={TOP | LEFT | BOTTOM}
      application={app}
      $={() => {
        app.get_window("bar")
      }}
    >
      <box cssClasses={["box-bar"]}>
        <centerbox orientation={Gtk.Orientation.VERTICAL}>
          <box spacing={10} marginTop={10} class="start-box" $type="start" orientation={Gtk.Orientation.VERTICAL}>
            <Button></Button>
            <Clock></Clock>
            <Workspace></Workspace>
          </box>
          <box class="center-box" $type="center"></box>
          <box
            valign={Gtk.Align.CENTER}
            halign={Gtk.Align.CENTER}
            class="end-box"
            $type="end"
            orientation={Gtk.Orientation.VERTICAL}
            spacing={5}
          >
            <Network></Network>
            <Storage></Storage>
            <Volume></Volume>
            <Power></Power>
          </box>
        </centerbox>
      </box>
    </window>
  )
}
