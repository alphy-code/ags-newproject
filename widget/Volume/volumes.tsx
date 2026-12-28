import { Astal, Gdk, Gtk } from "ags/gtk4"
import app from "ags/gtk4/app"
import AstalWp from "gi://AstalWp?version=0.1"
import { createBinding } from "ags"

let revealer: Gtk.Revealer | undefined

export function toggleVolumes() {
  const volumes = app.get_window("volumes")

  if (!revealer || !volumes) return

  if (!volumes.visible) {
    volumes.visible = true
    revealer.reveal_child = true
  } else {
    revealer.reveal_child = false
  }
}

export default function Volumes(gdkmonitor: Gdk.Monitor) {
  const { RIGHT, BOTTOM, LEFT } = Astal.WindowAnchor

  const WP = AstalWp.get_default()
  const Mic = WP.defaultMicrophone
  const Volume = WP.defaultSpeaker

  return (
    <window
      visible={false}
      anchor={LEFT | BOTTOM}
      name={"volumes"}
      class={"window-volumes"}
      exclusivity={Astal.Exclusivity.NORMAL}
      gdkmonitor={gdkmonitor}
      keymode={Astal.Keymode.ON_DEMAND}
      marginLeft={3}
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
      <revealer
        $={(self) => {
          revealer = self

          self.connect("notify::child-revealed", () => {
            if (!self.child_revealed && !self.reveal_child) {
              const volumes = app.get_window("volumes")

              if (volumes) {
                volumes.visible = false
              }
            }
          })
        }}
        reveal_child={false}
        transition_type={Gtk.RevealerTransitionType.CROSSFADE}
        transition_duration={500}
      >
        <box class={"box-volumes"} orientation={Gtk.Orientation.VERTICAL}>
          <label class="label" label={"🎤︎︎ Mic"}></label>
          <slider
            class={"slider"}
            value={createBinding(Mic, "volume")}
            min={0}
            max={1}
            onChangeValue={({ value }) => {
              Mic.volume = value
            }}
          ></slider>
          <label class="label" label={"♫ Volume"}></label>

          <slider
            class={"slider"}
            value={createBinding(Volume, "volume")}
            min={0}
            max={1}
            onChangeValue={({ value }) => {
              Volume.volume = value
            }}
          ></slider>
        </box>
      </revealer>
    </window>
  )
}
