import app from "ags/gtk4/app"

export default function Storage() {
  return (
    <button
      cssClasses={["storage-button", "flat"]}
      onClicked={(self) => {
        const storage = app.get_window("storage")

        if (storage) {
          storage.visible = !storage.visible
        }
      }}
    >
      <label class={"icon-storage"} label={"🖥"}></label>
    </button>
  )
}
