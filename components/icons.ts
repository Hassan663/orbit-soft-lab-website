import Bot from "lucide-react/dist/esm/icons/bot";
import Code from "lucide-react/dist/esm/icons/code-xml";
import Globe from "lucide-react/dist/esm/icons/globe";
import Lock from "lucide-react/dist/esm/icons/lock-keyhole";
import Pen from "lucide-react/dist/esm/icons/pencil";
import Phone from "lucide-react/dist/esm/icons/smartphone";
import type { IconName } from "@/data/site";

export const serviceIcons: Record<IconName, typeof Bot> = { code: Code, pen: Pen, phone: Phone, globe: Globe, bot: Bot, lock: Lock };
