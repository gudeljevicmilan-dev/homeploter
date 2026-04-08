import type { AppData } from "./types";

const projectId = "proj-green-residence";
const aptAna = "apt-b12";
const aptMarko = "apt-c05";
const aptIvana = "apt-a08";

export const DEMO_CREDENTIALS = {
  developer: { email: "developer@homeploter.local", password: "demo" },
  buyer: { email: "ana@example.com", password: "demo" },
} as const;

export function createSeedData(): AppData {
  return {
    users: [
      {
        id: "user-dev-1",
        email: "developer@homeploter.local",
        name: "Stambena projekta d.o.o.",
        role: "developer",
      },
      {
        id: "user-buyer-ana",
        email: "ana@example.com",
        name: "Ana Kovač",
        role: "buyer",
        apartmentId: aptAna,
      },
      {
        id: "user-buyer-marko",
        email: "marko@example.com",
        name: "Marko Horvat",
        role: "buyer",
        apartmentId: aptMarko,
      },
      {
        id: "user-buyer-ivana",
        email: "ivana@example.com",
        name: "Ivana Novak",
        role: "buyer",
        apartmentId: aptIvana,
      },
    ],
    projects: [
      {
        id: projectId,
        name: "Green Residence — Trešnjevka",
        location: "Zagreb, Croatia",
        addressLine: "Ul. kneza Boroja 14, HR-10000 Zagreb",
      },
    ],
    apartments: [
      {
        id: aptAna,
        projectId,
        unitNumber: "B-12",
        type: "2-bedroom · corner",
        squareMeters: 68.4,
        buyerId: "user-buyer-ana",
      },
      {
        id: aptMarko,
        projectId,
        unitNumber: "C-05",
        type: "3-bedroom",
        squareMeters: 91.2,
        buyerId: "user-buyer-marko",
      },
      {
        id: aptIvana,
        projectId,
        unitNumber: "A-08",
        type: "1-bedroom",
        squareMeters: 47.8,
        buyerId: "user-buyer-ivana",
      },
      {
        id: "apt-d14",
        projectId,
        unitNumber: "D-14",
        type: "2-bedroom",
        squareMeters: 71.0,
      },
    ],
    documents: [
      {
        id: "doc-1",
        apartmentId: aptAna,
        title: "Preliminary sale agreement — unit B-12",
        category: "pre-contract",
        uploadedAt: "2025-11-02T10:00:00.000Z",
        fileName: "GR-Tresnjevka_B12_predugovor.pdf",
      },
      {
        id: "doc-2",
        apartmentId: aptAna,
        title: "Bank payment — first tranche",
        category: "payment-confirmation",
        uploadedAt: "2025-11-15T14:30:00.000Z",
        fileName: "uplata-1-HR6524840081100.pdf",
      },
      {
        id: "doc-3",
        apartmentId: aptAna,
        title: "Architectural floor plan — revision C",
        category: "floor-plan",
        uploadedAt: "2026-01-10T09:00:00.000Z",
        fileName: "B12_tlocrt_revC.pdf",
      },
      {
        id: "doc-4",
        apartmentId: aptAna,
        title: "Technical description (HR)",
        category: "technical-description",
        uploadedAt: "2026-02-01T11:20:00.000Z",
        fileName: "GR_technical_B12_hr.pdf",
      },
      {
        id: "doc-5",
        apartmentId: aptAna,
        title: "Equipment & finishes baseline",
        category: "equipment-standard",
        uploadedAt: "2026-02-20T16:45:00.000Z",
        fileName: "standard_oprema_2026.pdf",
      },
      {
        id: "doc-m1",
        apartmentId: aptMarko,
        title: "Preliminary sale agreement — C-05",
        category: "pre-contract",
        uploadedAt: "2025-10-28T11:00:00.000Z",
        fileName: "GR_C05_predugovor.pdf",
      },
      {
        id: "doc-m2",
        apartmentId: aptMarko,
        title: "Floor plan — C-05",
        category: "floor-plan",
        uploadedAt: "2026-01-08T10:00:00.000Z",
        fileName: "C05_tlocrt.pdf",
      },
      {
        id: "doc-i1",
        apartmentId: aptIvana,
        title: "Payment confirmation — deposit",
        category: "payment-confirmation",
        uploadedAt: "2025-12-01T09:15:00.000Z",
        fileName: "A08_depozit.pdf",
      },
    ],
    phases: [
      {
        id: "ph-1",
        projectId,
        name: "Pre-construction complete",
        order: 1,
        status: "completed",
      },
      {
        id: "ph-2",
        projectId,
        name: "Structural works",
        order: 2,
        status: "completed",
      },
      {
        id: "ph-3",
        projectId,
        name: "Facade and windows",
        order: 3,
        status: "active",
      },
      {
        id: "ph-4",
        projectId,
        name: "Installations",
        order: 4,
        status: "pending",
      },
      {
        id: "ph-5",
        projectId,
        name: "Interior finishing",
        order: 5,
        status: "pending",
      },
      {
        id: "ph-6",
        projectId,
        name: "Final inspections",
        order: 6,
        status: "pending",
      },
      {
        id: "ph-7",
        projectId,
        name: "Handover preparation",
        order: 7,
        status: "pending",
      },
    ],
    updates: [
      {
        id: "upd-1",
        apartmentId: aptAna,
        title: "Windows installed on your floor",
        body: "The façade contractor has finished installing windows on level 3. Next steps: perimeter sealing and balcony railings on your side of the building.",
        createdAt: "2026-03-28T08:00:00.000Z",
      },
      {
        id: "upd-2",
        apartmentId: aptAna,
        title: "Reminder: tile choices due soon",
        body: "Please confirm floor and wall tile choices under Selections by 15 April so we can lock orders with suppliers.",
        createdAt: "2026-04-01T12:00:00.000Z",
      },
      {
        id: "upd-3",
        apartmentId: aptAna,
        title: "Floor plan update in Documents",
        body: "Minor change to the wardrobe niche depth to align with joinery — see the revised plan in Documents.",
        createdAt: "2026-04-05T09:30:00.000Z",
      },
      {
        id: "upd-m1",
        apartmentId: aptMarko,
        title: "Underfloor heating pressure test passed",
        body: "Installations team completed pressure testing for heating circuits in building C. Records are available on request.",
        createdAt: "2026-03-20T14:00:00.000Z",
      },
      {
        id: "upd-i1",
        apartmentId: aptIvana,
        title: "Balcony waterproofing scheduled",
        body: "Waterproofing for level A balconies is scheduled for next week; short noise window possible 09:00–15:00.",
        createdAt: "2026-04-03T08:45:00.000Z",
      },
    ],
    materialCategories: [
      { id: "mc-floor", projectId, name: "Floor tiles", order: 1 },
      { id: "mc-wall", projectId, name: "Wall tiles", order: 2 },
      { id: "mc-parquet", projectId, name: "Parquet", order: 3 },
      { id: "mc-doors", projectId, name: "Interior doors", order: 4 },
    ],
    materialOptions: [
      {
        id: "mo-ft1",
        categoryId: "mc-floor",
        label: "Ceramic 60×60 — Concrete grey",
        description: "Matt, R10 — suitable for wet areas",
      },
      {
        id: "mo-ft2",
        categoryId: "mc-floor",
        label: "Ceramic 60×60 — Warm beige",
      },
      {
        id: "mo-ft3",
        categoryId: "mc-floor",
        label: "Porcelain large format — Anthracite",
      },
      {
        id: "mo-wt1",
        categoryId: "mc-wall",
        label: "White subway 10×30",
      },
      {
        id: "mo-wt2",
        categoryId: "mc-wall",
        label: "Stone-look ceramic — Sand",
      },
      {
        id: "mo-pq1",
        categoryId: "mc-parquet",
        label: "Oak — natural oiled",
      },
      {
        id: "mo-pq2",
        categoryId: "mc-parquet",
        label: "Oak — smoked brushed",
      },
      {
        id: "mo-dr1",
        categoryId: "mc-doors",
        label: "Interior — white laminate",
      },
      {
        id: "mo-dr2",
        categoryId: "mc-doors",
        label: "Interior — oak veneer",
      },
    ],
    buyerSelections: [
      {
        apartmentId: aptAna,
        categoryId: "mc-floor",
        optionId: "mo-ft1",
      },
    ],
  };
}
