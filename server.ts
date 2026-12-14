import type { BbPluginApi } from "@get-bb/plugin-sdk";
import { DEFAULT_ICON, ICON_LABELS, ICONS, type IconName } from "./icons";

export default function plugin(bb: BbPluginApi): void {
  bb.settings.define({
    icon: {
      type: "select",
      label: "Clear button icon",
      options: Object.keys(ICONS) as IconName[],
      experimental_optionLabels: ICON_LABELS,
      default: DEFAULT_ICON,
    },
  });
}
