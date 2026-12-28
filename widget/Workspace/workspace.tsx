

import { Gtk } from "ags/gtk4";
import AstalHyprland from "gi://AstalHyprland?version=0.1";

interface WorkspaceItem {
  id: number;
  item: Gtk.Box;
  revealer: Gtk.Revealer;
  extension: Gtk.Box;
  label: Gtk.Label;
}

export default function Workspace() {
  const hypr = AstalHyprland.get_default();

  const japaneseNumbers: Record<number, string> = {
    1: "一",
    2: "二",
    3: "三",
    4: "四",
    5: "五",
    6: "六",
    7: "七",
    8: "八",
    9: "九",
    10: "十",
  };

  const workspaces: WorkspaceItem[] = [];

  function createItem(id: number): WorkspaceItem {
    const item = new Gtk.Box({
      cssClasses: ["item-workspace"],
    });

    const revealer = new Gtk.Revealer({
      transitionType: Gtk.RevealerTransitionType.SLIDE_RIGHT,
      transitionDuration: 500,
    });

    const extension = new Gtk.Box({
      cssClasses: ["extension"],
    });

    const label = new Gtk.Label({
      cssClasses: ["label-workspace"],
      label: japaneseNumbers[id] ?? `${id}`,
      halign: Gtk.Align.END
    });

    item.append(revealer);
    revealer.set_child(extension);
    extension.append(label);

    return { id, item, revealer, extension, label };
  }

  function updateItem(workspace: WorkspaceItem) {
    const focused = hypr.get_focused_workspace();
    const active = focused.id === workspace.id;

    if (active) {
      workspace.extension.add_css_class("active");
      workspace.extension.remove_css_class("inactive");
      workspace.revealer.set_reveal_child(true);
    } else {
      workspace.extension.remove_css_class("active");
      workspace.extension.add_css_class("inactive");
      workspace.revealer.set_reveal_child(false);
    }
  }

  function addWorkspace(id: number, prepend = false) {
    const workspace = createItem(id);

    workspaces.push(...[]);
    if (prepend) {
      workspaces.unshift(workspace);
      self.prepend(workspace.item);
    } else {
      workspaces.push(workspace);
      self.append(workspace.item);
    }

    updateItem(workspace);
  }

  function removeWorkspace(first: boolean) {
    const workspace = first
      ? workspaces.shift()
      : workspaces.pop();

    if (workspace) {
      self.remove(workspace.item);
    }
  }

  function forDistance() {
    const focused = hypr.get_focused_workspace();

    const firstId = workspaces[0].id;
    const lastId = workspaces[workspaces.length - 1].id;

    const distance = focused.id > lastId
      ? focused.id - lastId
      : focused.id < firstId
        ? focused.id - firstId
        : 0;

    if (distance > 0) {
      for (let i = 0; i < distance; i++) {
        removeWorkspace(true);
        addWorkspace(lastId + i + 1);
      }
    } else if (distance < 0) {
      for (let i = 0; i < Math.abs(distance); i++) {
        removeWorkspace(false);
        addWorkspace(firstId - i - 1, true);
      }
    }

    workspaces.forEach(updateItem);
  }

  let self: Gtk.Box;

  return (
    <box
      orientation={Gtk.Orientation.VERTICAL}
      $={(box) => {
        self = box;

        for (let id = 1; id <= 4; id++) {
          addWorkspace(id);
        }

        workspaces.forEach(updateItem);

        hypr.connect("notify::focused-workspace", forDistance);
      }}
    />
  );
}

