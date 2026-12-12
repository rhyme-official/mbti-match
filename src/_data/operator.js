// Verified operator information for the policy pages (Contact, Privacy Policy, Terms).
// Fill these in only with real, confirmed values. Until `legalName` and `contactEmail` are both set,
// the three pages stay noindex, are left out of the sitemap, and show a "being confirmed" notice
// instead of operator details. Never put placeholder or example values here.
const operator = {
  legalName: null, // Name the operator is willing to publish (individual or business name)
  contactEmail: null, // A public address that is actually monitored
};

const isFilled = (value) => typeof value === "string" && value.trim() !== "";

if (operator.contactEmail !== null && !/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(operator.contactEmail)) {
  throw new Error("src/_data/operator.js: contactEmail is not a valid email address");
}

module.exports = {
  ...operator,
  ready: isFilled(operator.legalName) && isFilled(operator.contactEmail),
};
