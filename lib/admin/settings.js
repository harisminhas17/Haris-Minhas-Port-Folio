import defaultContent from "@/lib/content";

export const SETTINGS_KEYS = [
  "meta",
  "hero",
  "about",
  "contact",
  "capabilities",
  "work",
  "experience",
  "stack",
  "testimonials",
];

// Admins edit copy for sections whose list items live in their own tables.
// Those arrays must never be written back through the settings payload.
const LIST_KEYS = ["items", "projects", "groups", "logos", "socials"];

export function resolveSettings(data) {
  const saved = data && typeof data === "object" ? data : {};

  return SETTINGS_KEYS.reduce((acc, key) => {
    const defaults = defaultContent[key] ?? {};
    const override = saved[key] && typeof saved[key] === "object" ? saved[key] : {};

    const merged = { ...defaults, ...override };

    for (const listKey of LIST_KEYS) {
      if (listKey in defaults) merged[listKey] = [];
    }

    acc[key] = merged;
    return acc;
  }, {});
}
