import app from "ags/gtk4/app"
import { Astal, Gdk } from "ags/gtk4"
import Gtk from "gi://Gtk?version=4.0"
import AstalNetwork from "gi://AstalNetwork?version=0.1"
import GLib from "gi://GLib?version=2.0"
import Gio from "gi://Gio?version=2.0"
import { createBinding, createState } from "ags"

let netInfo: Gtk.Window

export function toggleNetInfo() {
  netInfo.visible = !netInfo.visible
}

export default function NetInfo(gdkmonitor: Gdk.Monitor) {
  const network = AstalNetwork.get_default()
  const connectivity = network.wired?.internet
  const speed = network.wired?.speed

  function getNetworkName() {
    if (network.primary === AstalNetwork.Primary.WIFI) {
      return network.wifi?.ssid ?? "Unknown"
    }

    if (network.primary === AstalNetwork.Primary.WIRED) {
      return network.wired?.device?.interface ?? "Ethernet"
    }

    return "Disconnected"
  }

  function getColor() {
    if (connectivity === AstalNetwork.Internet.CONNECTED) {
      console.log("green")
      return "#00ff00"
    } else if (connectivity === AstalNetwork.Internet.CONNECTING) {
      console.log("yellow")
      return "#fff000"
    } else {
      console.log("red")
      return "#ff0000"
    }

    return "#26233a"
  }

  function getDevice() {
    if (network.primary === AstalNetwork.Primary.WIFI) {
      return network.wifi?.device?.interface
    }

    if (network.primary === AstalNetwork.Primary.WIRED) {
      return network.wired?.device?.interface
    }

    return undefined
  }

  function readBytes(interfaceName: string, type: "rx" | "tx") {
    const path = `/sys/class/net/${interfaceName}/statistics/${type}_bytes`

    try {
      const [success, contents] = GLib.file_get_contents(path)

      if (!success) return 0

      return Number(new TextDecoder().decode(contents).trim())
    } catch {
      return 0
    }
  }

  function formatSpeed(bytesPerSecond: number) {
    if (bytesPerSecond >= 1024 * 1024) {
      return `${(bytesPerSecond / 1024 / 1024).toFixed(1)} MB/s`
    }

    if (bytesPerSecond >= 1024) {
      return `${(bytesPerSecond / 1024).toFixed(1)} KB/s`
    }

    return `${bytesPerSecond.toFixed(0)} B/s`
  }

  let device = getDevice()
  let rxPrev = device ? readBytes(device, "rx") : 0
  let txPrev = device ? readBytes(device, "tx") : 0
  let timePrev = GLib.get_monotonic_time()

  const [download, setDownload] = createState(0)
  const [upload, setUpload] = createState(0)

  GLib.timeout_add(GLib.PRIORITY_DEFAULT, 1000, () => {
    const currentDevice = getDevice()

    if (!currentDevice) {
      device = undefined
      rxPrev = 0
      txPrev = 0
      timePrev = GLib.get_monotonic_time()

      return GLib.SOURCE_CONTINUE
    }

    const rxNow = readBytes(currentDevice, "rx")
    const txNow = readBytes(currentDevice, "tx")
    const timeNow = GLib.get_monotonic_time()

    if (device !== currentDevice) {
      device = currentDevice
      rxPrev = rxNow
      txPrev = txNow
      timePrev = timeNow

      return GLib.SOURCE_CONTINUE
    }

    const elapsed = (timeNow - timePrev) / 1_000_000

    if (elapsed > 0) {
      setDownload(Math.max(0, (rxNow - rxPrev) / elapsed))
      setUpload(Math.max(0, (txNow - txPrev) / elapsed))
    }

    rxPrev = rxNow
    txPrev = txNow
    timePrev = timeNow

    return GLib.SOURCE_CONTINUE
  })

  const wired = network.wired!

  const state = createBinding(wired, "state")

  const [ping, setPing] = createState("0 ms")

  let isPinging = false

  function getPing() {
    // Mencegah proses ping berjalan bersamaan
    if (isPinging) return

    isPinging = true

    try {
      const process = Gio.Subprocess.new(
        ["ping", "-n", "-c", "1", "-W", "1", "1.1.1.1"],
        Gio.SubprocessFlags.STDOUT_PIPE,
      )

      process.communicate_utf8_async(null, null, (proc, result) => {
        try {
          const [, stdout] = process.communicate_utf8_finish(result)

          const match = stdout.match(/time[=<]([\d.]+)\s*ms/)

          setPing(match ? `${match[1]} ms` : "Timeout")
        } catch {
          setPing("Error")
        } finally {
          isPinging = false
        }
      })
    } catch {
      setPing("Error")
      isPinging = false
    }
  }

  GLib.timeout_add(GLib.PRIORITY_DEFAULT, 1000, () => {
    getPing()
    return GLib.SOURCE_CONTINUE
  })

  return (
    <window
      visible={false}
      name={"netinfo"}
      gdkmonitor={gdkmonitor}
      exclusivity={Astal.Exclusivity.IGNORE}
      anchor={Astal.WindowAnchor.LEFT | Astal.WindowAnchor.BOTTOM}
      application={app}
      marginBottom={50}
      marginLeft={38}
      widthRequest={250}
      heightRequest={100}
      keymode={Astal.Keymode.ON_DEMAND}
      $={(self) => {
        netInfo = self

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
      <box class={"netinfo-container"}>
        <box
          class={"traffic-box"}
          heightRequest={100}
          widthRequest={100}
          orientation={Gtk.Orientation.VERTICAL}
        >
          <box
            heightRequest={50}
            widthRequest={50}
            orientation={Gtk.Orientation.VERTICAL}
            spacing={4}
          >
            <label class={"download"} marginTop={10} label={"Download"}></label>
            <label
              class={"download"}
              hexpand
              valign={Gtk.Align.CENTER}
              halign={Gtk.Align.CENTER}
              label={download((value) => `↓ ${formatSpeed(value)}`)}
            ></label>
          </box>

          <box
            heightRequest={50}
            widthRequest={50}
            orientation={Gtk.Orientation.VERTICAL}
            spacing={4}
          >
            <label class={"upload"} marginTop={10} label={"Upload"}></label>

            <label
              class={"upload"}
              hexpand
              valign={Gtk.Align.CENTER}
              halign={Gtk.Align.CENTER}
              label={upload((value) => `↑ ${formatSpeed(value)}`)}
            ></label>
          </box>
        </box>

        <box class={"net-info"} orientation={Gtk.Orientation.VERTICAL}>
          <box valign={Gtk.Align.START} halign={Gtk.Align.FILL}>
            <label
              class={"netinfo-id"}
              hexpand
              vexpand
              halign={Gtk.Align.START}
              valign={Gtk.Align.START}
              marginTop={10}
              marginStart={20}
              label={getNetworkName()}
            ></label>
            <box
              class={"connectivity"}
              heightRequest={12}
              widthRequest={12}
              valign={Gtk.Align.START}
              halign={Gtk.Align.END}
              marginTop={10}
              marginEnd={5}
              css={`
                background-color: ${getColor()};
              `}
            ></box>
          </box>
          <box
            widthRequest={40}
            heightRequest={70}
            orientation={Gtk.Orientation.VERTICAL}
            spacing={5}
            marginTop={10}
          >
            <box heightRequest={10} widthRequest={50}>
              <label
                class={"ping"}
                marginStart={10}
                label={ping((value) => `⌛︎ ${value} `)}
              />
            </box>
            <box heightRequest={10} widthRequest={50}>
              <label
                class={"speed"}
                marginStart={10}
                label={`⚡︎ ${speed} Mbps  ➠`}
              />
            </box>
            <box heightRequest={10} widthRequest={50}>
              <label marginStart={10} class={"state"} label={"╰── "}></label>
              <label
                class={"state"}
                label={state((value) => {
                  switch (value) {
                    case AstalNetwork.DeviceState.UNKNOWN:
                      return "Unknown"

                    case AstalNetwork.DeviceState.UNMANAGED:
                      return "Unmanaged"

                    case AstalNetwork.DeviceState.UNAVAILABLE:
                      return "Unavailable"

                    case AstalNetwork.DeviceState.DISCONNECTED:
                      return "Disconnected"

                    case AstalNetwork.DeviceState.PREPARE:
                      return "Preparing"

                    case AstalNetwork.DeviceState.CONFIG:
                      return "Configuring"

                    case AstalNetwork.DeviceState.NEED_AUTH:
                      return "Need Authentication"

                    case AstalNetwork.DeviceState.IP_CONFIG:
                      return "Configuring IP"

                    case AstalNetwork.DeviceState.IP_CHECK:
                      return "Checking IP"

                    case AstalNetwork.DeviceState.SECONDARIES:
                      return "Configuring Secondary Connections"

                    case AstalNetwork.DeviceState.ACTIVATED:
                      return "Activated"

                    case AstalNetwork.DeviceState.DEACTIVATING:
                      return "Deactivated"

                    case AstalNetwork.DeviceState.FAILED:
                      return "Failed"

                    default:
                      return "Unknown"
                  }
                })}
              />
              <label marginStart={10} class={"state"} label={"──╮"}></label>
            </box>
          </box>
        </box>
      </box>
    </window>
  )
}
