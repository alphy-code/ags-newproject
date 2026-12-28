import app from "ags/gtk4/app"

export default function Button() {
  return (
    <button
      cssClasses={["side-button", "flat"]}
      onClicked={() => {
        const side = app.get_window("side-window")

        if (side) {
          side.visible = !side.visible
          console.log("visibility => ", side.visible)
        }
      }}
    >
      <label class={"side-label"} label={""}></label>
    </button>
  )
}
