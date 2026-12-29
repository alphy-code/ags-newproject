import { Gtk } from "ags/gtk4"
import { execAsync } from "ags/process"
import { createPoll } from "ags/time"
import GLib from "gi://GLib?version=2.0"
import { createEffect, createMemo, With } from "gnim"

export default function Status() {
  const hostname = GLib.get_host_name()
  const user = GLib.get_user_name()
  const shell = GLib.getenv("SHELL")
  const uptime = createPoll("", 60000, "uptime -p", (stdout) =>
    stdout
      .replace("up ", "")
      .replace("days", "d")
      .replace("day", "d")
      .replace(",", "")
      .replace("hours", "h")
      .replace("hour", "h")
      .replace(",", "")
      .replace("minutes", "m")
      .replace("minute", "m"),
  )

  const WM = GLib.getenv("XDG_CURRENT_DESKTOP")
  const term = GLib.getenv("TERM")
  const kernel = createPoll("", 60000, "uname -r")

  const cpu = createPoll("", 1000, "head -n 1 /proc/stat")

  const cpuVal = createMemo(() => {
    const raw = cpu().trim()
    if (!raw) return []

    return raw.split(/\s+/).slice(1).map(Number)
  })

  const cpuTotal = createMemo(() => {
    return cpuVal()
      .slice(0, 8)
      .reduce((sum, value) => sum + value, 0)
  })

  return (
    <box class={"side-status-container"} orientation={Gtk.Orientation.VERTICAL}>
      <box class={"linux"}>
        <label class={"logo"} label={"❦"}></label>
        <box orientation={Gtk.Orientation.VERTICAL} valign={Gtk.Align.CENTER}>
          <label class={"title"} label={"Arch Linux"}></label>
          <label class={"quote"} label={"Keep it simple"}></label>
        </box>
      </box>

      <box class={"profil"} orientation={Gtk.Orientation.VERTICAL} spacing={12}>
        <box marginTop={12} marginStart={8}>
          <box widthRequest={140}>
            <image
              file={"/home/alphy/Pictures/Logo/linux.png"}
              pixelSize={24}
            ></image>
            <label class={"var"} label={" OS"}></label>
          </box>
          <box widthRequest={160} halign={Gtk.Align.START}>
            <label class={"val"} label={`:\tArc Linux`}></label>
          </box>
        </box>

        <box marginStart={8}>
          <box widthRequest={140}>
            <image
              file={"/home/alphy/Pictures/Logo/computer.png"}
              pixelSize={24}
            ></image>
            <label class={"var"} label={" Hostname"}></label>
          </box>
          <box widthRequest={160} halign={Gtk.Align.START}>
            <label class={"val"} label={`:\t${hostname}`}></label>
          </box>
        </box>

        <box marginStart={8}>
          <box widthRequest={140}>
            <image
              file={"/home/alphy/Pictures/Logo/OS.png"}
              pixelSize={24}
            ></image>
            <label class={"var"} label={" Kernel"}></label>
          </box>
          <box widthRequest={160} halign={Gtk.Align.START}>
            <With value={kernel}>
              {(value) => <label class={"val"} label={`:\t${value}`}></label>}
            </With>
          </box>
        </box>

        <box marginStart={8}>
          <box widthRequest={140}>
            <image
              file={"/home/alphy/Pictures/Logo/uptime.png"}
              pixelSize={24}
            ></image>
            <label class={"var"} label={" Uptime"}></label>
          </box>
          <box widthRequest={160} halign={Gtk.Align.START}>
            <With value={uptime}>
              {(value) => <label class={"val"} label={`:\t${value}`}></label>}
            </With>
          </box>
        </box>

        <box marginStart={8}>
          <box widthRequest={140}>
            <image
              file={"/home/alphy/Pictures/Logo/user.png"}
              pixelSize={24}
            ></image>
            <label class={"var"} label={" User"}></label>
          </box>
          <box widthRequest={160} halign={Gtk.Align.START}>
            <label class={"val"} label={`:\t${user}`}></label>
          </box>
        </box>

        <box marginStart={8}>
          <box widthRequest={140}>
            <image
              file={"/home/alphy/Pictures/Logo/shell.png"}
              pixelSize={24}
            ></image>
            <label class={"var"} label={" Shell"}></label>
          </box>
          <box widthRequest={160} halign={Gtk.Align.START}>
            <label class={"val"} label={`:\tZsh`}></label>
          </box>
        </box>

        <box marginStart={8}>
          <box widthRequest={140}>
            <image
              file={"/home/alphy/Pictures/Logo/WM.png"}
              pixelSize={24}
            ></image>
            <label class={"var"} label={" WM"}></label>
          </box>
          <box widthRequest={160} halign={Gtk.Align.START}>
            <label class={"val"} label={`:\t${WM}`}></label>
          </box>
        </box>

        <box marginStart={8}>
          <box widthRequest={140}>
            <image
              file={"/home/alphy/Pictures/Logo/terminal.png"}
              pixelSize={24}
            ></image>
            <label class={"var"} label={" Terminal"}></label>
          </box>
          <box widthRequest={160} halign={Gtk.Align.START}>
            <label class={"val"} label={`:\t${term}`}></label>
          </box>
        </box>

        <box marginBottom={12} marginStart={8}>
          <box widthRequest={140}>
            <image
              file={"/home/alphy/Pictures/Logo/font.png"}
              pixelSize={24}
            ></image>
            <label class={"var"} label={" Term. Font"}></label>
          </box>
          <box widthRequest={160} halign={Gtk.Align.START}>
            <label class={"val"} label={":\tFira Code"}></label>
          </box>
        </box>
      </box>

      <box
        class={"hardware-display"}
        orientation={Gtk.Orientation.VERTICAL}
        spacing={12}
      >
        <box
          class={"side-cpu"}
          orientation={Gtk.Orientation.VERTICAL}
          marginTop={12}
        >
          <box marginStart={8} marginEnd={12}>
            <image
              file={"/home/alphy/Pictures/Logo/cpu.png"}
              pixelSize={24}
            ></image>
            <label class={"hardware-title"} label={" CPU"}></label>
            <label
              label={"24%"}
              class={"percentage"}
              hexpand
              halign={Gtk.Align.END}
            ></label>
          </box>
          <box orientation={Gtk.Orientation.VERTICAL}>
            <slider
              cssClasses={["cpu-scale", "scaler"]}
              value={0.5}
              min={0}
              max={1}
            ></slider>
            <label class={"hardware-info"} label={"Ryzen ..."}></label>
          </box>
        </box>

        <box class={"side-memory"} orientation={Gtk.Orientation.VERTICAL}>
          <box marginStart={8} marginEnd={12}>
            <image
              file={"/home/alphy/Pictures/Logo/ram.png"}
              pixelSize={24}
            ></image>
            <label class={"hardware-title"} label={" Memory"}></label>
            <label
              label={"24%"}
              class={"percentage"}
              hexpand
              halign={Gtk.Align.END}
            ></label>
          </box>
          <box orientation={Gtk.Orientation.VERTICAL}>
            <slider
              cssClasses={["memory-scale", "scaler"]}
              value={0.5}
              min={0}
              max={1}
            ></slider>
            <label class={"hardware-info"} label={"3.6GiB / 7.8GiB"}></label>
          </box>
        </box>

        <box
          class={"side-storage"}
          orientation={Gtk.Orientation.VERTICAL}
          marginBottom={12}
        >
          <box marginStart={8} marginEnd={12}>
            <image
              file={"/home/alphy/Pictures/Logo/storage.png"}
              pixelSize={24}
            ></image>
            <label class={"hardware-title"} label={" Storage"}></label>
            <label
              label={"24%"}
              class={"percentage"}
              hexpand
              halign={Gtk.Align.END}
            ></label>
          </box>
          <box orientation={Gtk.Orientation.VERTICAL}>
            <slider
              cssClasses={["storage-scale", "scaler"]}
              value={0.5}
              min={0}
              max={1}
            ></slider>
            <label class={"hardware-info"} label={"190GiB / 512GiB"}></label>
          </box>
        </box>
      </box>
    </box>
  )
}
