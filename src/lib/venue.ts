import theatre from "@/assets/hall-theatre.jpg.asset.json";
import cluster from "@/assets/hall-cluster.jpg.asset.json";
import ushape from "@/assets/hall-ushape.jpg.asset.json";
import meeting from "@/assets/meeting-room.jpg.asset.json";

export const WHATSAPP_NUMBER = "917397778026";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const whatsappLink = (text: string) =>
  `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
export const PHONE_MOBILE = { label: "+91 73977 78026", href: "tel:+917397778026" };
export const PHONE_LANDLINE = { label: "+91 422 353 1533", href: "tel:+914223531533" };
export const DIRECTIONS_URL = "https://maps.app.goo.gl/Gvn1aVbvckmGrUMw9";
export const MAP_EMBED_URL = "https://www.google.com/maps?q=Ginger+Coimbatore&output=embed";

export const IMG_W = 1080;
export const IMG_H = 1215;

export const photos = {
  theatre: {
    src: theatre.url,
    alt: "Luxe Line banquet hall set theatre style with rows of black and ivory chairs facing the podium",
  },
  cluster: {
    src: cluster.url,
    alt: "Luxe Line banquet hall set cluster style with round tables in black linen under brass ring lights",
  },
  ushape: {
    src: ushape.url,
    alt: "Luxe Line banquet hall set in a U-shape with black-linen tables around a podium and stage",
  },
  meeting: {
    src: meeting.url,
    alt: "Boardroom-style meeting room with a long table and black executive chairs",
  },
} as const;

export const layouts = [
  {
    id: "theatre",
    name: "Theatre style",
    guests: 120,
    note: "Rows facing the stage, for conferences, functions and ceremonies.",
    photo: photos.theatre,
  },
  {
    id: "cluster",
    name: "Cluster style",
    guests: 55,
    note: "Round tables, for dinners, workshops and get-togethers.",
    photo: photos.cluster,
  },
  {
    id: "ushape",
    name: "U-shape",
    guests: 30,
    note: "Everyone faces the presenter, for trainings and discussions.",
    photo: photos.ushape,
  },
] as const;

export const celebrations = [
  "Birthday",
  "Marriage",
  "Wedding reception",
  "Naming ceremony",
  "Baby shower",
  "Puberty ceremony",
  "Get-together",
  "Reunion",
  "Retirement party",
] as const;

export const corporate = [
  "Corporate event",
  "Day conference",
  "Doctors' conference",
  "College annual function",
] as const;

export const eventTypes = [...celebrations, ...corporate, "Meeting room booking", "Other"];

export type Category = "social" | "corporate";
export type Diet = "veg" | "nonveg";

export const packagePrices: Record<Category, Record<Diet, { name: string; price: number }[]>> = {
  social: {
    veg: [
      { name: "Luxe", price: 700 },
      { name: "Luxe Plus", price: 799 },
      { name: "Luxe Signature", price: 899 },
    ],
    nonveg: [
      { name: "Luxe", price: 899 },
      { name: "Luxe Plus", price: 1199 },
      { name: "Luxe Signature", price: 1399 },
    ],
  },
  corporate: {
    veg: [
      { name: "Select", price: 950 },
      { name: "Prime", price: 1100 },
    ],
    nonveg: [
      { name: "Select", price: 1150 },
      { name: "Prime", price: 1250 },
    ],
  },
};

export const extras = [
  { name: "Hi-tea", price: 550 },
  { name: "Breakfast", price: 750 },
];

export const categoryLabel: Record<Category, string> = { social: "Social", corporate: "Corporate" };
export const dietLabel: Record<Diet, string> = { veg: "Veg", nonveg: "Non-veg" };

export const formatPrice = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const packageLabel = (category: Category, diet: Diet, name: string) =>
  `${categoryLabel[category]} ${name} (${dietLabel[diet]})`;

export const NO_PACKAGE = "Not sure yet";

/** Every choice offered in the enquiry form's package field. */
export const packageOptions: { label: string; price?: number }[] = [
  { label: NO_PACKAGE },
  ...(["social", "corporate"] as const).flatMap((c) =>
    (["veg", "nonveg"] as const).flatMap((d) =>
      packagePrices[c][d].map((p) => ({ label: packageLabel(c, d, p.name), price: p.price })),
    ),
  ),
  ...extras.map((e) => ({ label: e.name, price: e.price })),
];
