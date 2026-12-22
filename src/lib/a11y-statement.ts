// Generated from the shared statement in the cookbook project (tools/a11y_statement.py). Keep the words the same everywhere.
// TODO(Paul): swap in the real contact inbox before release.
export const A11Y = {
  "intro": "Every kid should be able to cook from this book, including kids who use a screen reader, a keyboard, bigger text or calmer motion. We build the book, the app and this site to meet WCAG 2.1 level AA, the accessibility standard the ADA is measured against.",
  "does": [
    "Every recipe photo and sticker has a text description for screen readers.",
    "Text stands out from its background by at least 4.5 to 1, in light and dark themes.",
    "Everything works with a keyboard, with a clear outline showing where you are.",
    "Buttons say what they do, and switches say whether they are on or off.",
    "Text grows when you zoom or turn up your device's text size, and the book prints no text under 11 points.",
    "Animations calm down when your device's Reduce Motion setting is on, and anything that loops has a pause button.",
    "Nothing flashes more than three times a second.",
    "Sound and video only start when you press play."
  ],
  "checks": "An automated WCAG 2.1 AA check runs on every screen before each release, and a person tests each release with screen readers: VoiceOver on iPhone and Mac, and TalkBack on Android.",
  "known": [
    "Photo descriptions currently name the dish. Fuller descriptions of what is in each photo are on the way."
  ],
  "contact": "accessibility@coolkidscooking.example",
  "updated": "December 14, 2026"
};
