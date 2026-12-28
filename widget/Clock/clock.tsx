import { Gtk } from "ags/gtk4";
import app from "ags/gtk4/app";
import { createPoll } from "ags/time";

export default function Clock() {

  const jam = createPoll("", 1000, "date '+%H'")
  const menit = createPoll("", 1000, 'date "+%M"')

  return (
    <button
      cssClasses={["clock-button", "flat"]}
      onClicked={() => {
        const calender = app.get_window("calender")

        if (calender) {
          calender.visible = !calender.visible
        }
      }}
    >
      <box
        orientation={Gtk.Orientation.VERTICAL}
      >
        <label class={"clock"} label={jam}></label>
        <label class={"clock"} label={menit}></label>
      </box>
    </button>
  )
}
