import { Gtk } from "ags/gtk4"
import app from "ags/gtk4/app"
import { execAsync } from "ags/process"
import { powerAction, setPowerAction } from "./state"

export default function Power() {
  let secondaryBar: Gtk.Revealer

  function showConfirm(
    action: "shutdown" | "reboot" | "hibernate" | "suspend",
  ) {
    setPowerAction(action)

    const confirm = app.get_window("confirmation")

    if (confirm) {
      confirm.visible = !confirm.visible
    }
  }

  let power: Gtk.Button
  return (
    <box class={"power-box"} orientation={Gtk.Orientation.VERTICAL}>
      <Gtk.EventControllerMotion
        onEnter={() => {
          secondaryBar.reveal_child = true
        }}
        onLeave={() => {
          secondaryBar.reveal_child = false
        }}
      />
      {/* Secondary bar */}
      <revealer
        $={(self) => (secondaryBar = self)}
        reveal_child={false}
        transition_type={Gtk.RevealerTransitionType.SLIDE_UP}
        transition_duration={500}
      >
        <box orientation={Gtk.Orientation.VERTICAL}>
          <button
            cssClasses={["sleep-button", "flat"]}
            onClicked={() => {
              showConfirm("suspend")
            }}
          >
            ⏾
          </button>
          <button
            cssClasses={["hibernate-button", "flat"]}
            onClicked={() => {
              showConfirm("hibernate")
            }}
          >
            ❄
          </button>
          <button
            cssClasses={["reboot-button", "flat"]}
            onClicked={() => {
              showConfirm("reboot")
            }}
          >
            ⟳
          </button>
        </box>
      </revealer>

      {/* Main bar */}
      <box>
        <button
          $={(self) => {
            power = self
          }}
          cssClasses={["power-button", "flat"]}
          onClicked={() => {
            showConfirm("shutdown")
          }}
        >
          ⏻
        </button>
      </box>
    </box>
  )
}
