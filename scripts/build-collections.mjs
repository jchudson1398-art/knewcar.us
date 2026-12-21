// Sorts the catalog into the lifestyle collections Jacob is choosing from.
// Writes docs/collections/collections.json and docs/collections/COLLECTIONS.md.
// Nothing on the website reads these yet: this is the worksheet, not the feature.
import fs from "node:fs";
const cat = JSON.parse(fs.readFileSync("src/data/catalog.json", "utf8"));
const cfg = JSON.parse(fs.readFileSync("src/data/configs.json", "utf8"));
const MPG = JSON.parse(fs.readFileSync("src/data/mpg.json", "utf8"));
const BYID = JSON.parse(fs.readFileSync("src/data/mpg-by-id.json", "utf8"));

// Porsche, Land Rover, Alfa Romeo and Volvo: Jacob 2026-12-20, "I would like the luxury brands to include all of those".
const LUX = new Set(["Acura", "Audi", "BMW", "Cadillac", "Genesis", "Lexus", "Lincoln", "Mercedes-Benz", "Porsche", "Land Rover", "Alfa Romeo", "Volvo"]);
const by = Object.fromEntries(cat.map((m) => [m.key, m]));
const from = {}, best = {}, kinds = {};
for (const c of cfg) if (c.msrp > 0) from[c.key] = Math.min(from[c.key] ?? 1e9, c.msrp);
for (const m of cat) if (!from[m.key] && m.msrpFrom) from[m.key] = m.msrpFrom;
// Fuel economy lives in three places: the exact sticker per configuration, the model's EPA versions, and the
// lines by configuration id. All three count (Jacob 2026-12-16: every car in the catalog has a rating).
const note = (key, v) => { if (!v || !v.kind) return; (kinds[key] ??= new Set()).add(v.kind);
  if ((v.kind === "gas" || v.kind === "hybrid") && v.combined) best[key] = Math.max(best[key] ?? 0, v.combined); };
for (const [k, v] of Object.entries(MPG.configs)) note(k.split("|")[0], v);
for (const [k, v] of Object.entries(MPG.estimates ?? {})) note(k.split("|")[0], v);
for (const [key, m] of Object.entries(MPG.models)) for (const v of m.versions ?? []) note(key, v);
for (const c of cfg) note(c.key, BYID[c.id]);
const rated = (m) => kinds[m.key]?.size > 0;
const drives = (m) => new Set(m.trims.flatMap((t) => t.drive ?? []));
const awd = (m) => drives(m).has("AWD") || drives(m).has("4WD");
const CAR = new Set(["Sedan", "Hatchback", "Coupe", "Convertible"]);
// Models the catalog leaves without a body type; all of them are cars, not SUVs.
const isCar = (m) => CAR.has(m.type) || m.type === null;
const priced = (m) => from[m.key] > 0;
const pick = (fn) => cat.filter(fn).map((m) => m.key);
const trims = (re, fn = () => true) => cat.filter(fn).flatMap((m) => m.trims.filter((t) => re.test(t.name)).map((t) => `${m.key}: ${t.name}`));
const k = (s) => s.trim().split(/\s+/);

// Mitsubishi Outlander and Outlander PHEV: Jacob 2026-12-20 ("maybe the Outlander has a 3-row"); both are sold with a third row.
const THREE_ROW = k(`mitsubishi-outlander mitsubishi-outlander-phev chevrolet-traverse chevrolet-tahoe chevrolet-suburban chrysler-pacifica chrysler-voyager dodge-durango ford-expedition ford-explorer gmc-acadia gmc-yukon gmc-yukon-xl honda-odyssey honda-pilot hyundai-palisade hyundai-palisade-hybrid hyundai-santa-fe hyundai-santa-fe-hybrid hyundai-ioniq-9 kia-carnival-mpv kia-carnival-mpv-hybrid kia-ev9 kia-sorento kia-sorento-hybrid kia-sorento-plug-in-hybrid kia-telluride kia-telluride-hybrid mazda-cx-90 nissan-armada nissan-pathfinder subaru-ascent toyota-grand-highlander toyota-highlander toyota-sequoia toyota-sienna volkswagen-atlas buick-enclave`);
// Discovery and Defender 130: Jacob 2026-12-20 ("Yes to the Discovery and the Defender"); Volvo XC90 and EX90 are three-row too.
const THREE_ROW_LUX = k(`land-rover-discovery land-rover-defender-130 volvo-xc90 volvo-ex90 acura-mdx audi-q7 audi-q9 bmw-x7 cadillac-escalade cadillac-escalade-esv cadillac-escalade-iq cadillac-escalade-iql cadillac-vistiq lexus-gx lexus-lx lexus-tx lexus-tz lincoln-aviator lincoln-navigator mercedes-benz-gls-suv jeep-grand-wagoneer`);

const C = [];
const add = (group, name, line, how, rule, inn, maybe = [], ask = "") => C.push({ group, name, line, how, rule, in: inn, maybe, ask, approved: C.length < 12 });

// ---- The 12 Jacob approved ----
add("Life stage", "Campus Ready", "Small price, small fuel bill, easy to park.", "rule", "Starts under $30,000, is a car or small SUV, and has an EPA rating of 28 MPG combined or better.",
  // Jacob 2026-12-19: "loosen campus ready to under $30k and 28 mpg".
  pick((m) => priced(m) && from[m.key] < 30000 && (best[m.key] ?? 0) >= 28 && m.type !== "Truck"),
  [], "");
add("Life stage", "The First Set of Keys", "Easy to drive, easy to afford, easy to live with.", "rule", "Starts under $30,000, from a mainstream brand, and is not a truck, van or sports car.",
  pick((m) => priced(m) && from[m.key] < 30000 && !LUX.has(m.make) && !["Truck", "Van", "Coupe", "Convertible"].includes(m.type)),
  k("ford-maverick toyota-gr86 mazda-mx-5-miata"), "Should a first car list include the small Maverick truck or a sports car like the GR86?");
add("Life stage", "Growing Together", "More room for what matters.", "picked", "Three-row SUVs and minivans from mainstream brands. Seat count is not in our data yet, so I picked these by model and each one needs a check before it is public.",
  THREE_ROW, [...THREE_ROW_LUX, ...k("jeep-grand-cherokee toyota-4runner mercedes-benz-glb-suv mercedes-benz-gle-suv genesis-gv80 volkswagen-tiguan")], "The maybes are luxury three-rows, plus models where the third row is an option or only on one version. Keep this list mainstream only?");
add("Everyday", "City Limits", "Fits the spot everyone else drove past.", "picked", "The smallest cars and SUVs we list. Length is not in our data, so picked by model.",
  k(`hyundai-venue nissan-kicks chevrolet-trax chevrolet-trailblazer buick-envista buick-encore-gx honda-hr-v hyundai-kona kia-seltos kia-niro kia-ev3 chevrolet-bolt nissan-nissan-leaf toyota-corolla-hatchback toyota-corolla-cross kia-k4-hatchback subaru-impreza mazda-cx-30 mazda-mazda3 volkswagen-golf-gti toyota-prius volkswagen-taos lexus-ux subaru-crosstrek`),
  k("honda-civic toyota-corolla hyundai-elantra kia-k4 nissan-sentra volkswagen-jetta audi-a3 bmw-x1 mercedes-benz-cla-sedan audi-q3 mazda-mx-5-miata toyota-gr86 acura-adx"), "Should compact sedans (Civic, Corolla, Jetta) and small luxury models count as city cars?");
add("Everyday", "The Daily Grind", "For the miles you drive whether you like it or not.", "rule", "EPA rating of 35 MPG combined or better on at least one version, plus electric cars that start under $45,000.",
  [...pick((m) => (best[m.key] ?? 0) >= 35), ...pick((m) => m.fuel === "Electric" && priced(m) && from[m.key] < 45000)], [], "");
add("Everyday", "Out of Office", "For wherever the weekend takes you.", "picked", "Outdoorsy SUVs and trucks with all-wheel or four-wheel drive, from mainstream brands. A plain rule (any SUV or truck with AWD) would pull in about 150 models, so I picked the ones built for this.",
  k(`subaru-outback subaru-forester subaru-crosstrek subaru-ascent ford-bronco-sport ford-bronco honda-passport toyota-rav4 toyota-4runner toyota-land-cruiser toyota-tacoma jeep-wrangler jeep-gladiator jeep-grand-cherokee jeep-cherokee mazda-cx-50 kia-telluride hyundai-santa-fe ford-ranger chevrolet-colorado gmc-canyon nissan-frontier honda-ridgeline ford-maverick hyundai-santa-cruz toyota-bz-woodland subaru-trailseeker`),
  [], "");
// Jacob 2026-12-16: the family SUVs go in by their outdoor trims only ("crv. yes to the trailsport versions but no to others");
// a model with no outdoor trim goes in whole.
{ const c = C[C.length - 1]; const OUT = /Wilderness|TrailSport|TRD Pro|Trailhunter|TRD Off|Tremor|Timberline|PRO-4X|Rock Creek|OVERTRAIL|Trailhawk|Woodland|X-Pro|XRT|Peak/i;
  for (const key of k("honda-cr-v honda-pilot toyota-sequoia lexus-gx nissan-pathfinder volkswagen-atlas kia-sorento hyundai-palisade nissan-rogue jeep-compass toyota-grand-highlander ford-explorer")) {
    const t = by[key].trims.filter((x) => OUT.test(x.name)); c.in.push(...(t.length ? t.map((x) => `${key}: ${x.name}`) : [key])); }
  c.rule = "Outdoorsy SUVs and trucks with all-wheel or four-wheel drive. Family SUVs are in by their outdoor trims only (CR-V TrailSport, Pilot TrailSport, Pathfinder Rock Creek and the like); every Passport is in."; }
add("Driving style", "The Scenic Route", "Because getting there is half the fun.", "picked", "Light, engaging cars for people who like driving. Picked by model.",
  k(`mazda-mx-5-miata toyota-gr86 subaru-brz volkswagen-golf-gti volkswagen-golf-r toyota-gr-corolla hyundai-elantra-n subaru-wrx nissan-nissan-z toyota-gr-supra ford-mustang bmw-2-series bmw-m2 honda-prelude acura-integra volkswagen-jetta-gli`).concat(["honda-civic: Si", "honda-civic: Type R", "mazda-mazda3: 2.5 Turbo Premium Plus"]),
  k("chevrolet-corvette-stingray chevrolet-corvette-grand-sport bmw-4-series bmw-m3 bmw-m4 cadillac-ct5-v-series genesis-g70 audi-rs-3 audi-s3 dodge-charger mercedes-benz-mercedes-amg-gt"), "Keep this to lighter, cheaper driver's cars, or let the big-power ones (Corvette, M3, AMG GT) in too?");
add("Driving style", "Quiet Luxury", "Nothing to prove.", "picked", "Refined, comfortable and understated. This is taste, so it is your call more than mine.",
  k("genesis-g80 genesis-g90 genesis-gv80 genesis-gv70 lexus-es lexus-rx lexus-tx audi-a6-sedan audi-a8 mercedes-benz-e-class-sedan mercedes-benz-s-class-sedan lincoln-nautilus lincoln-aviator acura-mdx"),
  k("bmw-5-series bmw-7-series cadillac-ct5 cadillac-lyriq lexus-nx lexus-lx audi-q7 audi-q8 mercedes-benz-gle-suv mercedes-benz-e-class-wagon toyota-toyota-crown mazda-cx-90 buick-enclave lincoln-navigator cadillac-escalade bmw-i7 mercedes-benz-eqs-sedan"), "Which of the maybes feel quiet to you? (Escalade and Navigator are luxury, but not quiet.)");
add("Budget", "Under $25K Club", "New keys without the premium price.", "rule", "At least one version with an MSRP under $25,000.",
  pick((m) => priced(m) && from[m.key] < 25000), [], "");
add("Budget", "Luxury Without the Label", "The top trim of a brand you already trust.", "rule", "The top trim names from mainstream brands: Calligraphy, Signature, Platinum, SX Prestige, Avenir, Denali, High Country, King Ranch, Summit, Tungsten, Capstone, Pinnacle, Elite.",
  trims(/Calligraphy|Signature|Platinum|Prestige|Avenir|Denali|High Country|King Ranch|Summit|Tungsten|Capstone|Pinnacle|Elite/i, (m) => !LUX.has(m.make) && m.make !== "Tesla"),
  trims(/\bLimited\b|Touring|Premier|Premium Plus|Lariat|Laramie/i, (m) => !LUX.has(m.make) && m.make !== "Tesla").concat(k("toyota-toyota-crown toyota-toyota-crown-signia mazda-cx-90 mazda-cx-70")), "The maybes are the next step down (Limited, Touring, Premier) plus whole models that feel premium (Crown, CX-90). In or out?");
add("Unconventional", "Save the Manuals", "Three pedals, still on sale.", "picked", "Models sold with a manual, plus every version the catalog records with a manual gearbox.",
  k("mazda-mx-5-miata toyota-gr86 subaru-brz toyota-gr-corolla hyundai-elantra-n subaru-wrx nissan-nissan-z toyota-gr-supra ford-mustang bmw-m2 jeep-wrangler toyota-tacoma ford-bronco").concat(["honda-civic: Si", "honda-civic: Type R", "acura-integra: Type S", "cadillac-ct5-v-series: V-SERIES BLACKWING",
    // Porsche 911 versions whose catalog transmission is manual (read-only look, 2026-12-21).
    "porsche-911: 911 Carrera S with MT Package", "porsche-911: 911 Carrera S Cabriolet with MT Package", "porsche-911: 911 Carrera T",
    "porsche-911: 911 Carrera T Cabriolet", "porsche-911: 911 GT3", "porsche-911: 911 GT3 S/C", "porsche-911: 911 GT3 with Touring Package"]),
  k("bmw-m3 bmw-m4 volkswagen-jetta-gli jeep-gladiator mazda-mazda3 acura-integra volkswagen-golf-gti volkswagen-golf-r"), "The maybes are ones I am not sure still have a manual this year. Want me to look each one up and settle them?");
add("Driving style", "Ahead of the Curve", "Tomorrow's car, on sale today.", "picked", "The electric and unusual models that stand out. A plain rule (every electric model) would be 58 models, so I picked the standouts.",
  k("tesla-cybertruck tesla-model-3 tesla-model-y hyundai-ioniq-5 hyundai-ioniq-5-n hyundai-ioniq-9 kia-ev9 kia-ev6 kia-ev3 toyota-prius toyota-mirai gmc-hummer-ev-pickup gmc-hummer-ev-suv cadillac-lyriq cadillac-escalade-iq bmw-ix3 bmw-i3 bmw-i7 audi-rs-e-tron-gt mercedes-benz-mercedes-amg-gt-electric-4-door-coupe jeep-jeep-recon chevrolet-silverado-ev"),
  pick((m) => m.fuel === "Electric").filter((x) => !"tesla-cybertruck tesla-model-3 tesla-model-y hyundai-ioniq-5 hyundai-ioniq-5-n hyundai-ioniq-9 kia-ev9 kia-ev6 kia-ev3 gmc-hummer-ev-pickup gmc-hummer-ev-suv cadillac-lyriq cadillac-escalade-iq bmw-ix3 bmw-i3 bmw-i7 audi-rs-e-tron-gt mercedes-benz-mercedes-amg-gt-electric-4-door-coupe jeep-jeep-recon chevrolet-silverado-ev".split(" ").includes(x)), "Standouts only, or every electric model (the maybes)?");

// ---- 28 more to choose from ----
add("Life stage", "Your Next Chapter", "The kids have their own cars now.", "picked", "Comfortable, refined two-row cars and SUVs. Picked by model.",
  k("lexus-es lexus-rx lexus-nx buick-envision toyota-toyota-crown toyota-toyota-crown-signia toyota-camry honda-accord mazda-cx-70 lincoln-corsair lincoln-nautilus nissan-murano subaru-outback genesis-g80 acura-rdx"),
  k("mazda-mx-5-miata ford-mustang chevrolet-corvette-stingray mercedes-benz-cle-cabriolet bmw-4-series cadillac-xt5 hyundai-santa-fe"), "Should this one have some fun in it (a convertible or two), or stay comfortable and sensible?");
add("Life stage", "Life in the Slow Lane", "Easy in, easy out, easy to see out of.", "picked", "Upright, simple, easy to get into. We hold no data on visibility or seat height, so this is model knowledge only.",
  k("subaru-forester subaru-outback subaru-crosstrek honda-cr-v honda-hr-v toyota-rav4 toyota-corolla-cross buick-encore-gx nissan-kicks nissan-rogue kia-sportage hyundai-tucson toyota-camry hyundai-kona chevrolet-trax chevrolet-trailblazer mazda-cx-5 mazda-cx-50 volkswagen-taos volkswagen-tiguan gmc-terrain honda-accord hyundai-sonata toyota-corolla-cross-hybrid kia-sportage-hybrid hyundai-tucson-hybrid nissan-rogue-hybrid toyota-toyota-crown-signia hyundai-santa-fe nissan-murano lexus-es lexus-rx buick-encore-gx-limited kia-niro jeep-compass volvo-xc40 volvo-xc60 volvo-xc90 volvo-ex40"),   // the 4 Volvos: Jacob 2026-12-20, "there should be some of the Volvos in the Life in the Slow Lane"; the 22 after toyota-camry: Jacob 2026-12-20, "yes add those options to the life in the slow lane list"
  k("buick-envista buick-envision lexus-nx lexus-ux chevrolet-equinox kia-seltos"), "The name could read as a joke about older drivers. Keep the name, or rename it (\"Easy Does It\")?");
add("Life stage", "The Career Upgrade", "The first car you bought because you wanted it.", "rule", "A luxury brand, or a Tesla, starting under $50,000, and a car rather than an SUV.",
  pick((m) => (LUX.has(m.make) || m.make === "Tesla") && priced(m) && from[m.key] < 50000 && isCar(m)),
  pick((m) => LUX.has(m.make) && priced(m) && from[m.key] < 50000 && m.type === "SUV"), "This overlaps Entry-Level Luxury a lot. Keep both (this one cars only, that one everything), or drop one?");
add("Everyday", "Four-Legged Passengers", "Low floor, big hatch, wipe-clean everything.", "picked", "Cargo size and load height are not in our data. Picked by model.",
  k("subaru-outback subaru-forester subaru-crosstrek honda-cr-v honda-passport toyota-rav4 ford-bronco-sport kia-telluride hyundai-santa-fe mazda-cx-50 toyota-toyota-crown-signia mercedes-benz-e-class-wagon kia-carnival-mpv toyota-sienna honda-odyssey chrysler-pacifica"),
  k("kia-sportage hyundai-tucson volkswagen-tiguan nissan-rogue toyota-4runner honda-pilot kia-ev9 tesla-model-y"), "Is this one worth having before we hold real cargo numbers?");
add("Everyday", "The Weekend Shuttle", "Practice, carpool, snacks, repeat.", "rule", "Every minivan, plus the mainstream three-row SUVs that start under $45,000.",
  [...pick((m) => m.type === "Minivan"), ...THREE_ROW.filter((x) => by[x].type !== "Minivan" && from[x] && from[x] < 45000)],
  THREE_ROW.filter((x) => by[x].type !== "Minivan" && !(from[x] && from[x] < 45000)), "This overlaps Growing Together. Make this one minivans only, so the two are different?");
add("Everyday", "Built for Getting Things Done", "For the people who get the call when someone is moving.", "rule", "Every truck and every cargo van.",
  [...pick((m) => m.type === "Truck"), ...pick((m) => m.type === "Van" && /cargo|transit/i.test(m.key))], k("hyundai-santa-cruz chevrolet-express-passenger gmc-savana-passenger"), "");
add("Everyday", "Truck Light", "All the bed you need. None of the bulk.", "picked", "Small and midsize pickups: easier to park, easier to pay for, still a real truck.",
  k("ford-maverick hyundai-santa-cruz ford-ranger toyota-tacoma toyota-tacoma-i-force-max chevrolet-colorado gmc-canyon nissan-frontier honda-ridgeline jeep-gladiator"), [], "");
add("Driving style", "The Sleeper Club", "Looks like a commute. Isn't.", "picked", "Ordinary looking, quick underneath. Horsepower is not in our data, so picked by trim.",
  ["kia-k5: GT", "hyundai-sonata: N Line", "toyota-toyota-crown: Platinum", "ford-explorer: ST", "acura-integra: Type S", "cadillac-ct5-v-series: V-SERIES", ...k("volkswagen-golf-r volkswagen-jetta-gli audi-s3 hyundai-elantra-n hyundai-ioniq-5-n bmw-m5 audi-s6-sportback-e-tron genesis-gv60-magma")],
  k("subaru-wrx toyota-gr-corolla audi-rs-3 audi-sq5 audi-s8 tesla-model-3 tesla-model-y kia-ev6 mazda-cx-90 mercedes-benz-e-class-wagon dodge-durango"), "Your call on the maybes: quick, but are they unassuming?");
add("Driving style", "Off the Beaten Path", "Pavement optional.", "rule", "Models built for it, plus the off-road trims by name: Wilderness, TrailSport, TRD Pro, Trailhunter, ZR2, AT4X, Raptor, Tremor, Rubicon, Badlands, PRO-4X, Rock Creek, Overtrail, Rebel, RHO, Mojave, Trailhawk, Woodland.",
  [...k("jeep-wrangler jeep-gladiator ford-bronco toyota-4runner toyota-land-cruiser lexus-gx mercedes-benz-g-class-suv jeep-jeep-recon gmc-hummer-ev-pickup gmc-hummer-ev-suv"),
   ...trims(/Wilderness|TrailSport|TRD Pro|Trailhunter|ZR2|AT4X|Raptor|Tremor|Badlands|PRO-4X|Rock Creek|OVERTRAIL|Rebel|RHO|Trailhawk|Woodland|TRD Off|Trail Boss/i, (m) => !/wrangler|gladiator|ford-bronco$|4runner|sienna/.test(m.key))],
  trims(/X-Pro|XRT|Z71|\bAT4\b|Meridian|Timberline/i).concat(["toyota-sienna: Woodland Edition"]), "The maybes are the lighter \"outdoor look\" trims (XRT, X-Pro, Z71, AT4). Real enough for this list?");
add("Driving style", "Old Soul, New Keys", "New car smell, old car soul.", "picked", "New models with a classic name or a throwback look. Taste call.",
  k("ford-bronco ford-mustang jeep-wrangler toyota-land-cruiser nissan-nissan-z mercedes-benz-g-class-suv dodge-charger honda-prelude").concat(["ford-bronco: Heritage Edition"]).filter((x, i, a) => a.indexOf(x) === i),
  k("mazda-mx-5-miata toyota-4runner hyundai-ioniq-5 chevrolet-corvette-stingray gmc-hummer-ev-suv acura-integra toyota-gr-supra jeep-grand-wagoneer"), "Which maybes feel retro to you?");
add("Driving style", "Heart Over Head", "You don't need it. That's the point.", "picked", "The ones people buy with their gut. Picked by model.",
  k("chevrolet-corvette-stingray chevrolet-corvette-grand-sport ford-mustang dodge-charger bmw-m2 bmw-m3 bmw-m4 bmw-m5 toyota-gr-supra nissan-nissan-z mercedes-benz-mercedes-amg-gt mercedes-benz-mercedes-amg-sl-roadster audi-rs-3 audi-rs-e-tron-gt cadillac-ct5-v-series jeep-wrangler ford-bronco mazda-mx-5-miata"),
  k("bmw-8-series bmw-xm audi-rs-q8-performance mercedes-benz-g-class-suv tesla-cybertruck toyota-gr-corolla mercedes-benz-cle-cabriolet"), "This overlaps The Scenic Route and The Second Car. Keep all three, or fold them into one or two?");
add("Driving style", "Head Over Heart", "The right answer, every time.", "picked", "Sensible, proven, efficient. Picked by model.",
  k("toyota-camry toyota-corolla toyota-rav4 toyota-prius toyota-corolla-cross honda-civic honda-accord honda-cr-v honda-hr-v subaru-forester subaru-crosstrek hyundai-elantra hyundai-tucson kia-sportage mazda-cx-5 nissan-rogue toyota-sienna toyota-highlander"),
  k("hyundai-sonata kia-k4 nissan-sentra kia-niro subaru-outback toyota-grand-highlander honda-pilot chevrolet-equinox volkswagen-jetta"), "");
add("Budget", "Big Value, Small Payment", "The lowest monthly numbers on the site.", "your call", "This needs a payment, and payments on the site are Premium only and depend on each member's numbers. Two ways to do it: (A) a Premium collection that shows the cars that fit the member's own payment goal, or (B) a public list of the 25 lowest MSRPs.",
  cat.filter(priced).sort((a, b) => from[a.key] - from[b.key]).slice(0, 25).map((m) => m.key), [], "A (Premium, fits your payment) or B (public, 25 lowest prices)? I recommend A: nobody else has it.");
add("Budget", "More Car for Your Money", "Size up without paying up.", "rule", "Three rows or a truck bed, starting under $40,000.",
  [...THREE_ROW.filter((x) => from[x] && from[x] < 40000), ...pick((m) => m.type === "Truck" && priced(m) && from[m.key] < 40000)],
  k("kia-k5 hyundai-sonata nissan-altima toyota-camry honda-accord chevrolet-equinox volkswagen-tiguan hyundai-santa-fe"), "Add the roomy midsize sedans and SUVs under $32,000 (the maybes)?");
add("Budget", "Looks More Expensive", "Nobody will guess the price.", "picked", "Styling is taste. These are my picks under $35,000; yours count more.",
  k("mazda-mazda3 mazda-cx-30 mazda-cx-5 mazda-cx-50 kia-k4 kia-k5 buick-envista chevrolet-trax hyundai-sonata toyota-prius hyundai-kona kia-seltos"),
  k("hyundai-elantra kia-sportage hyundai-santa-fe toyota-toyota-crown honda-accord toyota-camry buick-encore-gx volkswagen-jetta nissan-kicks kia-ev3 hyundai-tucson"), "Tick the ones you agree with.");
add("Budget", "The Sweet Spot", "Not the cheapest one. Not the loaded one. The right one.", "rule", "The middle-priced trim of each of our most-shopped models. The rule can run on every model; shown here for 20.",
  k("toyota-camry toyota-rav4 toyota-corolla honda-civic honda-cr-v honda-accord hyundai-tucson hyundai-elantra kia-sportage kia-telluride subaru-outback subaru-forester mazda-cx-5 nissan-rogue ford-f-150 ford-explorer chevrolet-equinox toyota-tacoma toyota-highlander hyundai-palisade").map((key) => {
    const t = by[key].trims.filter((x) => x.msrp > 0).sort((a, b) => a.msrp - b.msrp); return t.length ? `${key}: ${t[Math.floor((t.length - 1) / 2)].name}` : key; }),
  [], "Middle trim by price is a blunt rule. Good enough, or should I hand-pick the trim for each?");
add("Budget", "Less Time at the Pump", "The highest MPG numbers we list.", "rule", "EPA rating of 35 MPG combined or better. Not electric, not plug-in.",
  // Jacob 2026-12-19: "let's do the 35. 35 miles per gallon."
  pick((m) => (best[m.key] ?? 0) >= 35), [], "This is the top end of The Daily Grind (35+). Keep both, or one list?");
add("Budget", "Entry-Level Luxury", "The way in.", "rule", "A luxury brand, Buick, or a top Mazda trim, with at least one version under $45,000.",
  [...pick((m) => LUX.has(m.make) && priced(m) && from[m.key] < 45000),
    // Jacob 2026-12-20: "Buick needs to be added to entry-level luxury. I think high-end Mazdas should also be added":
    // every Buick, and Mazda's top trims (Premium Plus, Turbo S Premium, PHEV SC Plus). The $45,000 limit still applies.
    ...pick((m) => m.make === "Buick" && priced(m) && from[m.key] < 45000), ...trims(/Premium Plus|Turbo S Premium|SC Plus/i, (m) => m.make === "Mazda")],
  pick((m) => m.make === "Tesla" && priced(m) && from[m.key] < 45000), "Does Tesla count as a luxury brand for this?");
add("Budget", "Small Budget, Big Adventures", "Trailhead money, not trail-rig money.", "rule", "SUV or truck, all-wheel or four-wheel drive available, starting under $35,000. Where our data does not list the drivetrain (Ford, Jeep, Subaru, Mazda) I added the model by hand.",
  [...new Set([...pick((m) => ["SUV", "Truck"].includes(m.type) && awd(m) && priced(m) && from[m.key] < 35000 && !LUX.has(m.make) && m.fuel !== "Electric"),
    ...k("subaru-crosstrek subaru-forester subaru-outback ford-bronco-sport ford-maverick ford-ranger jeep-compass mazda-cx-50 nissan-frontier")])],
  k("mazda-cx-30 mazda-cx-5 jeep-cherokee subaru-impreza"), "A wide list. Want it cut to the dozen most outdoorsy?");
add("Budget", "Hidden in Plain Sight", "Good cars nobody talks about.", "picked", "Overlooked is opinion. These are my guesses; we hold no sales numbers.",
  k("mazda-cx-70 toyota-toyota-crown-signia toyota-toyota-crown buick-envision nissan-murano genesis-g70 genesis-gv60 kia-niro kia-k5 volkswagen-taos acura-adx lexus-ux subaru-impreza hyundai-santa-cruz honda-ridgeline"),
  k("chevrolet-blazer lincoln-corsair nissan-altima volkswagen-atlas-cross-sport cadillac-ct5 buick-envista honda-prologue subaru-uncharted cadillac-optiq hyundai-sonata"), "Tick the ones you agree with.");
add("Unconventional", "Vitamin D", "Roof optional.", "rule", "Every convertible, including the convertible versions of other models.",
  [...pick((m) => m.type === "Convertible"), ...trims(/Convertible|Cabriolet|Roadster/i, (m) => m.type !== "Convertible")],
  k("jeep-wrangler ford-bronco jeep-gladiator"), "Do the Wrangler, Bronco and Gladiator count? Their roofs come off.");
add("Unconventional", "The Second Car", "Sunday morning, no passengers.", "picked", "Weekend toys for people who already own something sensible.",
  k("mazda-mx-5-miata toyota-gr86 subaru-brz chevrolet-corvette-stingray chevrolet-corvette-grand-sport nissan-nissan-z toyota-gr-supra jeep-wrangler ford-bronco mercedes-benz-mercedes-amg-sl-roadster mercedes-benz-cle-cabriolet ford-mustang honda-prelude hyundai-elantra-n subaru-wrx volkswagen-golf-gti volkswagen-golf-r volkswagen-jetta-gli dodge-charger bmw-m4 bmw-4-series"),   // the last nine: Jacob 2026-12-19, "For the second car, I say yes."
  k("bmw-m2 toyota-gr-corolla mercedes-benz-mercedes-amg-gt tesla-cybertruck gmc-hummer-ev-pickup"), "See the note on Heart Over Head: three lists, or fewer?");
// Jacob 2026-12-20: "let's put them all in a long roof club ... and make that another lifestyle". Every hatchback and
// wagon: the models the site types as Hatchback, the two wagons, and the liftbacks that open like a hatchback. The
// hatchback versions of the Mazda3 and Civic join by their body (see "withBody" below and lib/collections.ts).
add("Unconventional", "The Long Roof Club", "SUV space. Car manners.", "rule", "Every hatchback and wagon we list, plus the liftbacks that open like one.",
  [...pick((m) => m.type === "Hatchback"), ...k("volvo-v60-cross-country mercedes-benz-e-class-wagon acura-integra audi-a6-sportback-e-tron audi-s6-sportback-e-tron")], [], "");
add("Unconventional", "Not Cool, Just Brilliant", "Uncool. Unbeatable.", "picked", "Unfashionable shapes that do the job better than anything else.",
  k("toyota-sienna honda-odyssey kia-carnival-mpv kia-carnival-mpv-hybrid chrysler-pacifica chrysler-voyager ford-maverick toyota-prius subaru-outback toyota-toyota-crown-signia mercedes-benz-e-class-wagon toyota-corolla-hatchback subaru-impreza kia-niro honda-ridgeline"),
  k("toyota-camry toyota-corolla ford-transit kia-k4-hatchback hyundai-santa-cruz chevrolet-bolt"), "");
add("Unconventional", "Anything but an SUV", "There are other shapes.", "rule", "Every sedan, hatchback, coupe, convertible and wagon.", pick((m) => isCar(m)), pick((m) => m.type === "Minivan"), "Do minivans belong here?");
add("Unconventional", "The Dream Garage", "Looking is free.", "rule", "At least one version at $100,000 or more.", pick((m) => (m.msrpTo ?? 0) >= 100000 || from[m.key] >= 100000), [], "Models that only reach $100,000 on the top trim (F-150, Escalade) are in. Or should it be starting price only?");
// ---- Four of mine, all by rule ----
add("Everyday", "Best of Both", "Electric for the errands, gas for the road trip.", "rule", "Every plug-in hybrid we list.",
  [...new Set([...pick((m) => kinds[m.key]?.has("plugIn")), ...pick((m) => /plug-in/.test(m.key)),
    // Plug-ins by their own trim name or engine note: Porsche E-Hybrid, Volvo T8, Range Rover PHEVs (Jacob, 2026-12-20).
    ...pick((m) => m.trims.some((t) => /plug-in|phev|e-hybrid|^T8\b/i.test(t.name)) || cfg.some((c) => c.key === m.key && /plug-in hybrid/i.test(c.note ?? "")))])], k("mazda-cx-90 mazda-cx-70 jeep-wrangler jeep-grand-cherokee bmw-5-series bmw-x5 lexus-nx lexus-rx lexus-tx"), "The maybes are models I believe have a plug-in version that our EPA data does not tag yet. I can check each.");
add("Budget", "Plugged In, Not Priced Out", "Electric without the luxury bill.", "rule", "Electric, with at least one version under $40,000.", pick((m) => m.fuel === "Electric" && priced(m) && from[m.key] < 40000), pick((m) => m.fuel === "Electric" && priced(m) && from[m.key] >= 40000 && from[m.key] < 45000), "Cut-off at $40,000 or $45,000?");
add("Everyday", "Snow Day", "All-wheel drive, no SUV required.", "rule", "A car, not an SUV, with all-wheel drive available, starting under $60,000.",
  [...new Set([...pick((m) => isCar(m) && m.type !== "Convertible" && awd(m) && priced(m) && from[m.key] < 60000), ...k("subaru-impreza subaru-wrx mazda-mazda3")])], [], "");
add("Everyday", "Big, Not Thirsty", "Room for everyone, without the fuel bill.", "rule", "A hybrid that is a truck, a minivan or a three-row SUV.",
  [...new Set([...k("mitsubishi-outlander-phev volvo-xc90 ford-maverick toyota-tundra-i-force-max toyota-tacoma-i-force-max toyota-sienna kia-carnival-mpv-hybrid toyota-grand-highlander toyota-highlander hyundai-palisade-hybrid kia-telluride-hybrid kia-sorento-hybrid kia-sorento-plug-in-hybrid hyundai-santa-fe-hybrid toyota-sequoia")])],
  k("ford-f-150 mazda-cx-90 chrysler-pacifica lexus-tx toyota-tundra toyota-land-cruiser"), "The maybes have a hybrid version I need to confirm in our data.");

// ---- Jacob's calls, 2026-12-16: for these, every maybe goes in ----
// The Range Rover's seven-seat versions (long wheelbase, "Seven Seats" in the trim name): Jacob 2026-12-20, "some of the Range Rovers might have it too".
C.find((x) => x.name === "Growing Together").maybe.push(...trims(/Seven Seats/i, (m) => m.key === "land-rover-range-rover"));
for (const name of ["The First Set of Keys", "Growing Together", "City Limits"]) { const c = C.find((x) => x.name === name); c.in.push(...c.maybe); c.maybe = []; c.ask = ""; }
// Jacob, later the same day: "approve all the maybes pretty much i dont see a reason not to". Every maybe goes in,
// except where the maybe is a fact we have not confirmed (a manual gearbox, a plug-in or hybrid version): those
// go in only when our own fuel-economy data confirms them, and otherwise stay on the "to check" list.
const FACT = { "Save the Manuals": () => false, "Best of Both": (key) => kinds[key]?.has("plugIn"), "Big, Not Thirsty": (key) => kinds[key]?.has("hybrid") || kinds[key]?.has("plugIn") };
for (const c of C) { const test = FACT[c.name];
  const yes = test ? c.maybe.filter((x) => test(x.split(": ")[0])) : c.maybe;
  c.in.push(...yes); c.maybe = c.maybe.filter((x) => !yes.includes(x));
  c.decided = true; if (!test) c.ask = ""; else c.ask = c.maybe.length ? "These stay out until I have checked each one. We do not publish a fact we have not confirmed." : ""; }
console.log("models with no rating of any kind:", cat.filter((m) => !rated(m)).map((m) => m.key).join(" ") || "none");

// A model that comes as a coupe and a convertible is in Vitamin D by its convertible trims only.
{ const c = C.find((x) => x.name === "Vitamin D"); const open = /Convertible|Cabriolet|Roadster/i;
  c.in = c.in.flatMap((x) => { if (x.includes(": ")) return [x]; const t = by[x].trims; const o = t.filter((y) => open.test(y.name));
    return o.length && o.length < t.length ? o.map((y) => `${x}: ${y.name}`) : [x]; }); }

// ---- Check every key, then write ----
const bad = [];
for (const c of C) for (const x of [...c.in, ...c.maybe]) { const key = x.split(": ")[0]; if (!by[key]) bad.push(`${c.name}: ${x}`); }
if (bad.length) { console.error("Not in the catalog:\n" + bad.join("\n")); process.exit(1); }
for (const c of C) { c.in = [...new Set(c.in)]; c.maybe = [...new Set(c.maybe)].filter((x) => !c.in.includes(x)); }
const label = (x) => { const [key, trim] = x.split(": "); const m = by[key]; const n = `${m.make} ${m.model.replace(new RegExp("^" + m.make + " ", "i"), "")}`; return trim ? `${n} ${trim}` : n; };
// Group trims of the same model onto one line so long lists stay readable.
const show = (list) => { const g = new Map(); for (const x of list) { const [key, trim] = x.split(": "); if (!g.has(key)) g.set(key, []); if (trim) g.get(key).push(trim); }
  return [...g].map(([key, t]) => (t.length ? `${label(key)} (${t.join(", ")})` : label(key))).join(" · "); };
fs.writeFileSync("docs/collections/collections.json", JSON.stringify(C, null, 1) + "\n");
// What the website reads. "Big Value, Small Payment" is left out until Jacob picks how it should work.
const slug = (n) => n.toLowerCase().replace(/\$/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// Limits the website checks on each configuration, not on the model (Jacob 2026-12-17: "you saw the car but ignored
// the trims... only cars w an msrp of 25k or less are allowed in that one"). cap: MSRP at or under; floor: MSRP at or
// over; mpg: EPA combined at or over; evCap: an electric configuration also gets in at or under this MSRP.
const LIMITS = { "Under $25K Club": { cap: 25000 }, "Campus Ready": { cap: 30000, mpg: 28 }, "The First Set of Keys": { cap: 30000 },
  "The Daily Grind": { mpg: 35, evCap: 45000 }, "Less Time at the Pump": { mpg: 35 }, "Entry-Level Luxury": { cap: 45000 },
  "The Career Upgrade": { cap: 50000 }, "Plugged In, Not Priced Out": { cap: 40000 }, "Small Budget, Big Adventures": { cap: 35000, awd: true },
  "More Car for Your Money": { cap: 40000 }, "Snow Day": { cap: 60000, awd: true }, "Best of Both": { plug: true }, "Big, Not Thirsty": { hybrid: true }, "The Dream Garage": { floor: 100000 }, "The Long Roof Club": { withBody: "Hatchback" },
  // Jacob 2026-12-21: "it doesn't show the Mazda 3 hatchback. The premium, those are manual." Any build whose note says
  // manual (the look-alike notes come from the catalog's transmission) joins, and the 2026 Mazda3 2.5 S Premium
  // hatchback by its id, on Jacob's word (the catalog records no transmission for it).
  "Save the Manuals": { withNote: "manual", ids: ["69b49344"] } };
fs.writeFileSync("src/data/collections.json", JSON.stringify(C.filter((c) => c.how !== "your call").map((c) => ({ ...(LIMITS[c.name] ?? {}), slug: slug(c.name), name: c.name, line: c.line, group: c.group, how: c.rule, models: c.in.filter((x) => !x.includes(": ")), trims: c.in.filter((x) => x.includes(": ")).map((x) => x.replace(": ", "|")) }))) + "\n");
let md = `# KnewCar collections: 40 to choose from\n\nWorksheet for Jacob, ${new Date().toISOString().slice(0, 10)}. Nothing here is on the website yet.\n\n**Where it stands.** Jacob approved every collection and every "maybe" on 2026-12-16. A car can sit in more than one collection, and a shopper can pick more than one collection at a time. "By rule" means the data decides and the list updates itself when the catalog changes. "Picked" means the cars were chosen by hand, because our data does not hold that fact (seats, transmission, cargo room, horsepower, styling). "To check" is a short list of cars held back until a fact is confirmed.\n\n`;
let n = 0;
for (const c of C) { n++;
  if (n === 1) md += `## Approved: the first 12\n\n`;
  if (n === 13) md += `## The other 28\n\n`;
  md += `### ${n}. ${c.name}\n*${c.line}*  \n${c.group} · ${c.how === "rule" ? "By rule" : c.how === "picked" ? "Picked" : "Needs your call"} · ${c.in.length} in${c.maybe.length ? `, ${c.maybe.length} to check` : ""}\n\n${c.decided ? "**Decided by Jacob.** " : ""}**How:** ${c.rule}\n\n**In:** ${show(c.in)}\n\n${c.maybe.length ? `**To check:** ${show(c.maybe)}\n\n` : ""}${c.ask ? `**Note:** ${c.ask}\n\n` : ""}`; }
fs.writeFileSync("docs/collections/COLLECTIONS.md", md);
console.log(C.map((c, i) => `${i + 1}. ${c.name} [${c.how}] ${c.in.length} in / ${c.maybe.length} maybe`).join("\n"));
