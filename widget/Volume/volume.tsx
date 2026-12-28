import { Gtk } from "ags/gtk4"
import app from "ags/gtk4/app"
import AstalWp from "gi://AstalWp?version=0.1"
import GLib from "gi://GLib?version=2.0"
import { toggleVolumes } from "./volumes"
import { createBinding } from "gnim"

export default function Volume() {
  const Wp = AstalWp.get_default()
  const Speaker = Wp.defaultSpeaker

  const volume = createBinding(Speaker, "volume")
  const mute = createBinding(Speaker, "mute")
  return (
    <box
      orientation={Gtk.Orientation.VERTICAL}
      cssClasses={["contain-volume"]}
      $={(self) => {
        const icon = new Gtk.Button({
          label: "𝄞",
          cssClasses: ["icon-volume", "flat"],
        })

        icon.connect("clicked", () => {
          const volumes = app.get_window("volumes")

          if (volumes) {
            toggleVolumes()
          }
        })

        const percent = new Gtk.Label({
          label: `${Math.round(Speaker.volume * 100)}%`,
          cssClasses: ["percent-volume"],
        })

        const stack = new Gtk.Stack()

        let timeoitId = 0

        function updateVolume() {
          const volume = Math.round(Speaker.volume * 100)

          percent.label = `${volume}%`
          if (Speaker.mute || volume === 0) {
            icon.set_label("×\uFE0E")
          } else if (volume <= 25) {
            icon.set_label("♪\uFE0E")
          } else if (volume < 75) {
            icon.set_label("𝄞\uFE0E")
          } else {
            icon.set_label("𝄞𝄢\uFE0E")
          }
        }

        function showPercent() {
          if (timeoitId) {
            GLib.source_remove(timeoitId)
            timeoitId = 0
          }

          stack.set_visible_child_name("percent")

          timeoitId = GLib.timeout_add(GLib.PRIORITY_DEFAULT, 1000, () => {
            stack.set_visible_child_name("icon")

            timeoitId = 0
            return GLib.SOURCE_REMOVE
          })
        }

        const scroll = new Gtk.EventControllerScroll({
          flags: Gtk.EventControllerScrollFlags.VERTICAL,
        })

        scroll.connect("scroll", (_controller, _dx, dy) => {
          const step = 0.05

          if (dy < 0) {
            Speaker.volume = Math.min(1, Speaker.volume + step)
          } else if (dy > 0) {
            Speaker.volume = Math.max(0, Speaker.volume - step)
          }

          updateVolume()
          showPercent()

          return true
        })

        Speaker.connect("notify::volume", updateVolume)
        Speaker.connect("notify::mute", updateVolume)

        updateVolume()
        self.append(stack)
        stack.add_named(icon, "icon")
        stack.add_named(percent, "percent")
        self.add_controller(scroll)
      }}
    ></box>
  )
}
