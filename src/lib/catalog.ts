import type { Category, CategoryId, Group } from "./types";

export const GROUPS: { id: Group; name: string; blurb: string }[] = [
  { id: "components", name: "PC Components", blurb: "Everything to build or upgrade your rig" },
  { id: "prebuilt", name: "Prebuilt PCs", blurb: "Assembled, tested and ready to plug in" },
  { id: "accessories", name: "Accessories", blurb: "Monitors, peripherals and audio" },
];

export const CATEGORIES: Category[] = [
  { id: "cpu", name: "Processors", group: "components", filters: ["Socket", "Cores", "Series"] },
  { id: "gpu", name: "Graphics Cards", group: "components", filters: ["Chipset", "VRAM", "Chip maker"] },
  { id: "motherboard", name: "Motherboards", group: "components", filters: ["Socket", "Chipset", "Form factor", "Memory"] },
  { id: "ram", name: "Memory (RAM)", group: "components", filters: ["Type", "Capacity", "Speed", "RGB"] },
  { id: "storage", name: "Storage", group: "components", filters: ["Type", "Capacity", "Interface"] },
  { id: "psu", name: "Power Supplies", group: "components", filters: ["Wattage", "Efficiency", "Modular"] },
  { id: "case", name: "Cases", group: "components", filters: ["Form factor", "Color", "Side panel"] },
  { id: "cooling", name: "Cooling", group: "components", filters: ["Type", "Size", "RGB"] },
  { id: "gaming-pc", name: "Gaming PCs", group: "prebuilt", filters: ["CPU", "GPU", "RAM", "Storage", "Tier"] },
  { id: "workstation", name: "Workstations", group: "prebuilt", filters: ["CPU", "GPU", "RAM", "Storage"] },
  { id: "office-pc", name: "Home & Office PCs", group: "prebuilt", filters: ["CPU", "RAM", "Storage", "Form factor"] },
  { id: "monitor", name: "Monitors", group: "accessories", filters: ["Size", "Resolution", "Refresh rate", "Panel"] },
  { id: "keyboard", name: "Keyboards", group: "accessories", filters: ["Layout", "Switch", "Connection"] },
  { id: "mouse", name: "Mice", group: "accessories", filters: ["Connection", "Weight", "Grip"] },
  { id: "headset", name: "Headsets", group: "accessories", filters: ["Connection", "Microphone", "Surround"] },
  { id: "webcam", name: "Webcams", group: "accessories", filters: ["Resolution", "Frame rate"] },
];

export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id);
export const groupOf = (cat: CategoryId): Group => categoryById(cat)!.group;
