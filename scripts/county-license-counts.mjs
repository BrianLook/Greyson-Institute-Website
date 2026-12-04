const counties = (
  "Alachua|Baker|Bay|Bradford|Brevard|Broward|Calhoun|Charlotte|Citrus|Clay|Collier|Columbia|" +
  "DeSoto|Dixie|Duval|Escambia|Flagler|Franklin|Gadsden|Gilchrist|Glades|Gulf|Hamilton|" +
  "Hardee|Hendry|Hernando|Highlands|Hillsborough|Holmes|Indian River|Jackson|Jefferson|" +
  "Lafayette|Lake|Lee|Leon|Levy|Liberty|Madison|Manatee|Marion|Martin|Miami-Dade|Monroe|" +
  "Nassau|Okaloosa|Okeechobee|Orange|Osceola|Palm Beach|Pasco|Pinellas|Polk|Putnam|" +
  "St. Johns|St. Lucie|Santa Rosa|Sarasota|Seminole|Sumter|Suwannee|Taylor|Union|Volusia|" +
  "Wakulla|Walton|Washington"
).split("|");

const normalize = (name) => name.toLowerCase().replace(/[^a-z]/g, "");
const byName = new Map(counties.map((county) => [normalize(county), county]));
byName.set("dade", "Miami-Dade");
byName.set("saintjohns", "St. Johns");
byName.set("saintlucie", "St. Lucie");

export function countCountyLicense(counts, countyName, record) {
  if (record.p.toLowerCase() !== "current" || record.s.toLowerCase() !== "active") return;

  const county = byName.get(normalize(countyName));
  const rank = record.r.toLowerCase();
  if (!county || !(rank.includes("broker") || rank.includes("sales associate"))) return;

  const group = rank.includes("broker") ? "brokers" : "associates";
  const entry = counts[county] ??= { brokers: 0, associates: 0 };
  entry[group] += 1;
}
