// TODO(client): confirm permission to display each logo, and the featured list.
export type Client = { key: string; name: string };

const c = (key: string, name: string): Client => ({ key, name });

export const clients: Client[] = [
  c("intas", "Intas Pharmaceuticals"),
  c("cadila", "Cadila Pharmaceuticals"),
  c("somany", "Somany Tiles & Bathware"),
  c("cera", "Cera"),
  c("agl", "Asian Granito India"),
  c("tgb", "TGB Bakery"),
  c("lincoln", "Lincoln Pharmaceuticals"),
  c("senores", "Senores"),
  c("everest-healthcare", "Everest Healthcare"),
  c("saga", "Saga Lifesciences"),
  c("dial", "Dial"),
  c("brukem", "Brukem Lifecare"),
  c("spatz", "Spatz Cosmeceuticals"),
  c("biotech", "Biotech"),
  c("abaris", "Abaris"),
  c("bfcl", "BFCL"),
  c("ratnatris", "Ratnatris Pharmaceuticals"),
  c("orley", "Orley"),
  c("prince-care", "Prince Care"),
  c("kepler", "Kepler"),
  c("ocean", "Ocean Pharmaceutical"),
  c("ohad", "Ohad Pharmaceuticals"),
  c("cubit", "Cubit"),
  c("nutra", "Nutra Healthcare"),
  c("ronak", "Ronak Health Care"),
  c("indbest", "Indbest Healthcare"),
  c("prince-supplico", "Prince Supplico"),
  c("sanjivani", "Sanjivani"),
  c("iba", "IBA"),
  c("edkem", "Edkem Pharmaceuticals"),
  c("kayura", "Kayura"),
  c("remus", "Remus Pharmaceuticals"),
  c("candours", "Candours"),
  c("frisch-medical", "Frisch Medical"),
  c("mahavir", "Mahavir Metal Corporation"),
  c("dyna", "Dyna Health Care"),
  c("avantika", "Avantika"),
  c("rednex", "Rednex Pharmaceuticals"),
  c("makin", "Makin Laboratories"),
];

export const clientLogo = (key: string) => `/logos/clients/${key}.png`;
