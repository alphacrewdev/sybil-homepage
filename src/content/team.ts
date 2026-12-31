// Instructors, as credited on the About page and course pages.
//
// Dec 9 meeting: every time an instructor or co-author is named, show their
// credentials with the name. Use `displayName` (name + credentials) wherever
// a person is credited, never the bare `name`.
//
// Credentials come from the certifications stated on the current site's
// course pages (sybildigitallearning.com): Karen Brown is certified in
// Radiological Physics by the ABR (DABR) and in Health Physics by the ABHP
// (CHP); Sam Einstein is certified in Diagnostic Medical Physics by the ABR
// (DABR) and as an MR Safety Expert by the ABMRS (MRSE), and holds a PhD.
// Client feedback (Dec 2026): Karen's full post-nominals are
// "MHP, CHP, DABR, FAAPM"; Gino Sartori, DO, DABR co-authored Nuclear
// Medicine Physics.
// Add instructors only from approved names, bios and credentials.
import type { InstructorId } from "./courses";

export type Instructor = {
  id: InstructorId;
  name: string;
  // Post-nominal letters, in the order they should appear after the name.
  credentials: string[];
  role: string;
  // Optional: shown only once an approved bio exists.
  bio?: string;
  photo?: string;
};

export const instructors: Record<InstructorId, Instructor> = {
  "karen-brown": {
    id: "karen-brown",
    name: "Karen Brown",
    credentials: ["MHP", "CHP", "DABR", "FAAPM"],
    role: "Founder and Lead Instructor",
    bio: "Karen Brown is a diagnostic imaging physicist and the founder of Sybil Digital Learning. She is certified in Radiological Physics by the American Board of Radiology (ABR) and in Health Physics by the American Board of Health Physics (ABHP), and leads Sybil’s teaching with a focus on physics relevant to radiologists and Core Exam preparation.",
    photo: "/images/team/karen-brown.jpg",
  },
  "sam-einstein": {
    id: "sam-einstein",
    name: "Sam Einstein",
    credentials: ["PhD", "DABR", "MRSE"],
    role: "Basic MRI Physics Co-author",
    bio: "Dr. Einstein is an Assistant Professor of Radiology at Penn State College of Medicine in Hershey, Pennsylvania. He is certified in Diagnostic Medical Physics by the American Board of Radiology and as an MR Safety Expert by the American Board of MR Safety.",
  },
  "gino-sartori": {
    id: "gino-sartori",
    name: "Gino Sartori",
    credentials: ["DO", "DABR"],
    role: "Nuclear Medicine Physics Co-author",
    bio: "Dr. Sartori is a board-certified Nuclear Medicine physician who practices in Danville, PA.",
  },
};

/** "Karen Brown, MHP, CHP, DABR, FAAPM": the name as it should appear wherever someone is credited. */
export const displayName = (i: Pick<Instructor, "name" | "credentials">) =>
  [i.name, ...i.credentials].join(", ");

// One-line credit used on course pages.
export const courseCredit: Record<InstructorId, string> = {
  "karen-brown": "Diagnostic imaging physicist, certified by the ABR and the ABHP. Founder and lead instructor of Sybil Digital Learning.",
  "sam-einstein": "Assistant Professor of Radiology, Penn State College of Medicine. Certified in Diagnostic Medical Physics (ABR) and as an MR Safety Expert (ABMRS).",
  "gino-sartori": "Board-certified Nuclear Medicine physician practicing in Danville, PA. Co-author of the Nuclear Medicine Physics course.",
};
