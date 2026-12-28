import { Gtk } from "ags/gtk4"

export default function Status() {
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
              file={"/home/alphy/Pictures/Logo/computer.png"}
              pixelSize={24}
            ></image>
            <label label={" Hostname"} css={"font-weight: 750"}></label>
          </box>
          <box widthRequest={160} halign={Gtk.Align.START}>
            <label label={":\tArchPhy"}></label>
          </box>
        </box>

        <box marginStart={8}>
          <box widthRequest={140}>
            <image
              file={"/home/alphy/Pictures/Logo/user.png"}
              pixelSize={24}
            ></image>
            <label label={" User"} css={"font-weight: 750"}></label>
          </box>
          <box widthRequest={160} halign={Gtk.Align.START}>
            <label label={":\talphy"}></label>
          </box>
        </box>

        <box marginStart={8}>
          <box widthRequest={140}>
            <image
              file={"/home/alphy/Pictures/Logo/uptime.png"}
              pixelSize={24}
            ></image>
            <label label={" Uptime"} css={"font-weight: 750"}></label>
          </box>
          <box widthRequest={160} halign={Gtk.Align.START}>
            <label label={":\talphy"}></label>
          </box>
        </box>

        <box marginStart={8}>
          <box widthRequest={140}>
            <image
              file={"/home/alphy/Pictures/Logo/shell.png"}
              pixelSize={24}
            ></image>
            <label label={" Shell"} css={"font-weight: 750"}></label>
          </box>
          <box widthRequest={160} halign={Gtk.Align.START}>
            <label label={":\tZSH"}></label>
          </box>
        </box>

        <box marginStart={8}>
          <box widthRequest={140}>
            <image
              file={"/home/alphy/Pictures/Logo/WM.png"}
              pixelSize={24}
            ></image>
            <label label={" WM"} css={"font-weight: 750"}></label>
          </box>
          <box widthRequest={160} halign={Gtk.Align.START}>
            <label label={":\tHyprland"}></label>
          </box>
        </box>

        <box marginStart={8}>
          <box widthRequest={140}>
            <image
              file={"/home/alphy/Pictures/Logo/terminal.png"}
              pixelSize={24}
            ></image>
            <label label={" Terminal"} css={"font-weight: 750"}></label>
          </box>
          <box widthRequest={160} halign={Gtk.Align.START}>
            <label label={":\tKitty"}></label>
          </box>
        </box>

        <box marginBottom={12} marginStart={8}>
          <box widthRequest={140}>
            <image
              file={"/home/alphy/Pictures/Logo/font.png"}
              pixelSize={24}
            ></image>
            <label label={" Term. Font"} css={"font-weight: 750"}></label>
          </box>
          <box widthRequest={160} halign={Gtk.Align.START}>
            <label label={":\tFira Code"}></label>
          </box>
        </box>
      </box>

      <box class={"hardware-display"}></box>
    </box>
  )
}
