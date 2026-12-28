import { Gtk } from "ags/gtk4"
import AstalNetwork from "gi://AstalNetwork?version=0.1"
import { createBinding } from "gnim"
import { toggleNetInfo } from "./netInfo"

export default function Network() {
  const Network = AstalNetwork.get_default()

  const icon = createBinding(Network, "primary").as((primary) => {
    if (primary === AstalNetwork.Primary.WIFI) return "󰤨"
    if (primary === AstalNetwork.Primary.WIRED) return "󰈀"
    return "✘"
  })
  return (
    <box class={"box-network"}>
      <button
        cssClasses={["network-button", "flat"]}
        onClicked={() => {
          toggleNetInfo()
        }}
      >
        <label cssClasses={["icon-network"]} label={icon}></label>
      </button>
    </box>
  )
}
