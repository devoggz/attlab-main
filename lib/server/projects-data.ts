/**
 * Public portfolio content (the "Work" archive). Kept in its own module so
 * server-rendered pages and the browser-facing code path can import it
 * without pulling in the private seed data (staff accounts, clients, etc.).
 */
import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    "id": "proj-001",
    "slug": "example-foundation-impact-report",
    "projectNumber": "ATT / 026",
    "client": "Example Foundation",
    "year": 2026,
    "category": "Print",
    "title": "Annual Impact Report",
    "brief": "Create a publication that communicates the organisation's annual impact.",
    "approach": "An editorial layout built around field photography and a clear data hierarchy, produced as a perfect-bound publication meant to be kept, not filed.",
    "production": [
      "Editorial design",
      "Print production",
      "Photography"
    ],
    "specifications": [
      {
        "label": "FORMAT",
        "value": "A4"
      },
      {
        "label": "EDITION",
        "value": "250"
      },
      {
        "label": "COVER",
        "value": "350 GSM"
      },
      {
        "label": "INNER",
        "value": "120 GSM"
      },
      {
        "label": "FINISH",
        "value": "MATTE"
      },
      {
        "label": "BINDING",
        "value": "PERFECT"
      }
    ],
    "gallery": [
      {
        "caption": "Cover — matte laminate, spot varnish",
        "spec": "350 GSM / MATTE"
      },
      {
        "caption": "Data spread — impact figures by programme",
        "spec": "120 GSM / INNER"
      },
      {
        "caption": "Field photography spread",
        "spec": "FULL BLEED"
      }
    ],
    "featured": true
  },
  {
    "id": "proj-002",
    "slug": "kilele-trust-field-documentation",
    "projectNumber": "ATT / 031",
    "client": "Kilele Trust",
    "year": 2026,
    "category": "Impact",
    "title": "Field Documentation — Turkana Water Access",
    "brief": "Document a water-access programme across three counties for donor reporting.",
    "approach": "A five-day field shoot pairing documentary photography with beneficiary interviews, edited into a short film and a photo library for ongoing reporting use.",
    "production": [
      "Field photography",
      "Beneficiary interviews",
      "Short documentary"
    ],
    "specifications": [
      {
        "label": "LOCATIONS",
        "value": "3 COUNTIES"
      },
      {
        "label": "DELIVERABLES",
        "value": "PHOTO + FILM"
      },
      {
        "label": "RUNTIME",
        "value": "6 MIN"
      }
    ],
    "gallery": [
      {
        "caption": "Interview setup — community water point",
        "spec": "SYNC SOUND"
      },
      {
        "caption": "Documentary photography — daily use",
        "spec": "35MM EQUIV"
      },
      {
        "caption": "Wide establishing plates — three sites",
        "spec": "FIELD / 3 LOCATIONS"
      }
    ],
    "featured": true
  },
  {
    "id": "proj-003",
    "slug": "nyati-holdings-rebrand-stationery",
    "projectNumber": "ATT / 034",
    "client": "Nyati Holdings",
    "year": 2025,
    "category": "Print",
    "title": "Corporate Stationery Suite",
    "brief": "Produce a full stationery system following a corporate rebrand.",
    "approach": "Specification-led production across cards, letterhead and folders, matched to the new identity's foil and finish standards.",
    "production": [
      "Print production",
      "Finishing"
    ],
    "specifications": [
      {
        "label": "ITEMS",
        "value": "CARDS / LETTERHEAD / FOLDER"
      },
      {
        "label": "STOCK",
        "value": "300 GSM"
      },
      {
        "label": "FINISH",
        "value": "SOFT-TOUCH + FOIL"
      }
    ],
    "gallery": [
      {
        "caption": "Business card — soft-touch with gold foil edge",
        "spec": "300 GSM"
      },
      {
        "caption": "Letterhead — single colour + foil crest",
        "spec": "120 GSM"
      }
    ],
    "featured": false
  },
  {
    "id": "proj-004",
    "slug": "amani-collective-conference",
    "projectNumber": "ATT / 029",
    "client": "Amani Collective",
    "year": 2025,
    "category": "Photography",
    "title": "Regional Conference Coverage",
    "brief": "Photograph a two-day regional convening for use across reporting and comms.",
    "approach": "Two photographers covering plenary, breakout and networking moments, with a same-day edit delivered each evening.",
    "production": [
      "Event photography",
      "Same-day edit"
    ],
    "specifications": [
      {
        "label": "DAYS",
        "value": "2"
      },
      {
        "label": "DELEGATES",
        "value": "180"
      },
      {
        "label": "DELIVERABLES",
        "value": "400+ IMAGES"
      }
    ],
    "gallery": [
      {
        "caption": "Plenary — wide coverage",
        "spec": "DAY 1"
      },
      {
        "caption": "Breakout sessions — candid coverage",
        "spec": "DAY 2"
      }
    ],
    "featured": false
  },
  {
    "id": "proj-005",
    "slug": "sokoni-cooperative-campaign",
    "projectNumber": "ATT / 038",
    "client": "Sokoni Cooperative",
    "year": 2026,
    "category": "Campaign",
    "title": "Harvest Season Campaign Kit",
    "brief": "Build a campaign kit spanning print, social content and event signage.",
    "approach": "One core visual system adapted across posters, banners and social formats, produced and distributed across twelve markets in one push.",
    "production": [
      "Campaign design",
      "Print production",
      "Social content"
    ],
    "specifications": [
      {
        "label": "REACH",
        "value": "12 MARKETS"
      },
      {
        "label": "COMPONENTS",
        "value": "POSTERS / BANNERS / SOCIAL"
      }
    ],
    "gallery": [
      {
        "caption": "Poster — market edition",
        "spec": "A2 / MATTE"
      },
      {
        "caption": "Pull-up banner — market entrance",
        "spec": "850 X 2000MM"
      }
    ],
    "featured": true
  },
  {
    "id": "proj-006",
    "slug": "twiga-institute-documentary",
    "projectNumber": "ATT / 041",
    "client": "Twiga Institute",
    "year": 2026,
    "category": "Film",
    "title": "Research Programme Documentary",
    "brief": "Produce a short documentary profiling a five-year research programme.",
    "approach": "Four days on location with researchers and participants, cut into a single short film plus a set of interview excerpts for later use.",
    "production": [
      "Documentary film",
      "Interviews",
      "Colour + sound"
    ],
    "specifications": [
      {
        "label": "RUNTIME",
        "value": "9 MIN"
      },
      {
        "label": "SHOOT DAYS",
        "value": "4"
      }
    ],
    "gallery": [
      {
        "caption": "Lab interview — lead researcher",
        "spec": "INTERVIEW"
      },
      {
        "caption": "Field footage — programme site",
        "spec": "B-ROLL"
      }
    ],
    "featured": false
  }
];
