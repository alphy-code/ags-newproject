import app from "ags/gtk4/app"
import style from "./style.scss"
import Bar from "./widget/Bar"
import Volumes from "./widget/Volume/volumes"
import Confirmation from "./widget/Power/confirmation";
import NetInfo from "./widget/Network/netInfo";
import StorageInfo from "./widget/Storage/storageInfo";
import Calender from "./widget/Clock/calender";
import SideWindow from "./widget/Side/sideWindow";

app.start({
  css: style,
  instanceName: "bar",
  main() {
    app.get_monitors().map(SideWindow)
    app.get_monitors().map(Bar)
    app.get_monitors().map(Volumes)
    app.get_monitors().map(Confirmation)
    app.get_monitors().map(NetInfo)
    app.get_monitors().map(StorageInfo)
    app.get_monitors().map(Calender)
  },
})
