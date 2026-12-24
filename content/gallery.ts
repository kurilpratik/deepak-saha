import type { Picture } from "./types";

const photo = (file: string, width: number, height: number, title: string, alt: string): Picture => ({
  id: file,
  title,
  alt,
  src: `/images/reminder-launch/${file}`,
  width,
  height,
});

export const galleryIntro =
  "Reminder was launched on 8 May 2026 at the Maa exhibition, in the Art Exhibition Hall of Gandhi Smriti and Darshan Samiti, New Delhi.";

/** Launch of Reminder, 8 May 2026. Shown in this order, rows fill up by themselves. */
export const galleryPictures: Picture[] = [
  photo("stage-presentation.webp", 1280, 591, "Presenting Reminder on stage", "Deepak hands a copy of Reminder to a guest on stage as the other guests look on"),
  photo("stage-book.webp", 591, 1280, "Reminder with the guests on stage", "Deepak and two guests hold up Reminder behind a table with sunflowers"),
  photo("audience.webp", 1600, 1200, "The audience at the opening", "A full hall faces the stage, with paintings along the right wall"),
  photo("author-interview.webp", 1200, 1600, "Speaking to Anaadi TV", "Deepak holds a TV microphone and a copy of Reminder"),
  photo("outside-venue.webp", 1200, 1600, "Outside the exhibition hall", "Deepak and a guest hold Reminder in front of a red brick wall"),
  photo("invitation.png", 1080, 1080, "The invitation", "Book launch invitation with the cover of Reminder, dated 8 May"),
  photo("guest-front-of-stage.webp", 591, 1280, "With a guest in front of the stage", "Deepak stands beside a guest in a wheelchair who holds up Reminder"),
  photo("exhibition-hall.webp", 1600, 1200, "The book stand in the hall", "A banner and a stand with copies of Reminder, paintings on the far wall"),
  photo("guest-with-author.webp", 1200, 1600, "With a guest at the stand", "Deepak and a guest in a floral sari hold a copy of Reminder"),
  photo("two-guests-with-author.jpg", 1200, 1600, "With two visitors", "Deepak shows Reminder to two visitors beside the banner"),
  photo("guest-at-stand.webp", 1200, 1600, "A guest with her copy", "A guest in a floral sari holds Reminder beside the banner"),
  photo("guest-at-table.webp", 1200, 1600, "A visitor with the book", "A visitor in a yellow top holds Reminder beside the book stand"),
  photo("author-at-stand.webp", 1200, 1600, "Deepak at the stand", "Deepak stands beside the copies of Reminder and the banner"),
  photo("book-table.webp", 1200, 1600, "Copies and bookmarks", "Two copies of Reminder and fanned-out bookmarks on a white stand"),
  photo("hall-before.webp", 1600, 1200, "The hall before the opening", "The empty hall with the stage at the back and the book stand in front"),
];

/** The pictures on the home page, in this order. The Gallery page shows them all. */
export const homeGalleryIds = [
  "stage-presentation.webp",
  "audience.webp",
  "author-interview.webp",
  "outside-venue.webp",
  "guest-with-author.webp",
  "exhibition-hall.webp",
  "two-guests-with-author.jpg",
  "guest-at-table.webp",
];
