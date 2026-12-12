// Structure of the Contact, Privacy Policy and Terms pages. All visible text lives in
// policyMessages.js (ko/en/ja) and is applied through data-i18n like the rest of the static pages.
// Block types: p (paragraph key), ul (list of keys), links ([{ href, key }]), operator, updated.
const lastUpdated = "2026-12-12";

module.exports = {
  lastUpdated,
  contact: [
    { id: "topics", title: "ctTopicsTitle", blocks: [{ p: "ctTopicsP1" }, { ul: ["ctTopicsL1", "ctTopicsL2", "ctTopicsL3", "ctTopicsL4", "ctTopicsL5"] }] },
    { id: "errors", title: "ctErrorsTitle", blocks: [{ p: "ctErrorsP1" }, { ul: ["ctErrorsL1", "ctErrorsL2", "ctErrorsL3", "ctErrorsL4"] }] },
    { id: "content", title: "ctContentTitle", blocks: [{ p: "ctContentP1" }] },
    { id: "privacy", title: "ctPrivacyTitle", blocks: [{ p: "ctPrivacyP1" }, { p: "ctPrivacyP2" }, { links: [{ href: "/privacy-policy/", key: "ctPrivacyLink" }] }] },
    { id: "method", title: "ctMethodTitle", blocks: [{ operator: true }] },
  ],
  privacy: [
    { id: "intro", title: "pvIntroTitle", blocks: [{ p: "pvIntroP1" }, { p: "pvIntroP2" }] },
    { id: "operator", title: "pvOperatorTitle", blocks: [{ operator: true }] },
    { id: "handled", title: "pvHandledTitle", blocks: [{ p: "pvHandledP1" }, { p: "pvHandledP2" }] },
    { id: "not-collected", title: "pvNotTitle", blocks: [{ ul: ["pvNotL1", "pvNotL2", "pvNotL3", "pvNotL4"] }, { p: "pvNotP1" }] },
    { id: "hosting", title: "pvHostingTitle", blocks: [{ p: "pvHostingP1" }, { p: "pvHostingP2" }] },
    { id: "cookies", title: "pvCookiesTitle", blocks: [{ ul: ["pvCookiesL1", "pvCookiesL2"] }, { p: "pvCookiesP1" }] },
    {
      id: "advertising",
      title: "pvAdsTitle",
      blocks: [
        { p: "pvAdsP1" },
        { p: "pvAdsP2" },
        { p: "pvAdsP3" },
        { p: "pvAdsP4" },
        {
          links: [
            { href: "https://policies.google.com/technologies/partner-sites", key: "pvAdsLink1" },
            { href: "https://policies.google.com/technologies/ads", key: "pvAdsLink2" },
            { href: "https://policies.google.com/technologies/cookies", key: "pvAdsLink3" },
          ],
        },
      ],
    },
    { id: "third-parties", title: "pvThirdTitle", blocks: [{ ul: ["pvThirdL1", "pvThirdL2"] }, { p: "pvThirdP1" }] },
    { id: "purposes", title: "pvPurposeTitle", blocks: [{ ul: ["pvPurposeL1", "pvPurposeL2", "pvPurposeL3"] }] },
    { id: "sharing", title: "pvSharingTitle", blocks: [{ p: "pvSharingP1" }, { p: "pvSharingP2" }] },
    { id: "retention", title: "pvRetentionTitle", blocks: [{ p: "pvRetentionP1" }, { p: "pvRetentionP2" }] },
    { id: "security", title: "pvSecurityTitle", blocks: [{ p: "pvSecurityP1" }] },
    { id: "rights", title: "pvRightsTitle", blocks: [{ p: "pvRightsP1" }, { p: "pvRightsP2" }, { links: [{ href: "/contact/", key: "pvRightsLink" }] }] },
    { id: "children", title: "pvChildrenTitle", blocks: [{ p: "pvChildrenP1" }] },
    { id: "transfers", title: "pvTransfersTitle", blocks: [{ p: "pvTransfersP1" }] },
    { id: "changes", title: "pvChangesTitle", blocks: [{ p: "pvChangesP1" }] },
    { id: "contact", title: "pvContactTitle", blocks: [{ operator: true }, { links: [{ href: "/contact/", key: "pvRightsLink" }] }] },
    { id: "updated", title: "policyUpdatedTitle", blocks: [{ updated: true }] },
  ],
  terms: [
    { id: "intro", title: "tmIntroTitle", blocks: [{ p: "tmIntroP1" }] },
    { id: "operator", title: "tmOperatorTitle", blocks: [{ operator: true }] },
    { id: "definitions", title: "tmDefTitle", blocks: [{ ul: ["tmDefL1", "tmDefL2", "tmDefL3", "tmDefL4"] }] },
    { id: "service", title: "tmServiceTitle", blocks: [{ p: "tmServiceP1" }, { ul: ["tmServiceL1", "tmServiceL2", "tmServiceL3"] }, { p: "tmServiceP2" }] },
    { id: "how-it-works", title: "tmHowTitle", blocks: [{ p: "tmHowP1" }, { links: [{ href: "/methodology/", key: "tmHowLink" }] }] },
    { id: "purpose", title: "tmPurposeTitle", blocks: [{ p: "tmPurposeP1" }] },
    { id: "no-advice", title: "tmAdviceTitle", blocks: [{ p: "tmAdviceP1" }] },
    { id: "responsibilities", title: "tmRespTitle", blocks: [{ ul: ["tmRespL1", "tmRespL2", "tmRespL3"] }] },
    { id: "acceptable-use", title: "tmUseTitle", blocks: [{ p: "tmUseP1" }, { ul: ["tmUseL1", "tmUseL2", "tmUseL3", "tmUseL4", "tmUseL5"] }] },
    { id: "ip", title: "tmIpTitle", blocks: [{ p: "tmIpP1" }, { p: "tmIpP2" }] },
    { id: "accuracy", title: "tmAccuracyTitle", blocks: [{ p: "tmAccuracyP1" }] },
    { id: "third-party", title: "tmThirdTitle", blocks: [{ p: "tmThirdP1" }] },
    { id: "advertising", title: "tmAdsTitle", blocks: [{ p: "tmAdsP1" }, { links: [{ href: "/privacy-policy/", key: "tmAdsLink" }] }] },
    { id: "availability", title: "tmAvailTitle", blocks: [{ p: "tmAvailP1" }] },
    { id: "service-changes", title: "tmChangeTitle", blocks: [{ p: "tmChangeP1" }] },
    { id: "liability", title: "tmLiabilityTitle", blocks: [{ p: "tmLiabilityP1" }, { p: "tmLiabilityP2" }] },
    { id: "suspension", title: "tmSuspendTitle", blocks: [{ p: "tmSuspendP1" }] },
    { id: "terms-changes", title: "tmTermsChangeTitle", blocks: [{ p: "tmTermsChangeP1" }] },
    { id: "contact", title: "tmContactTitle", blocks: [{ operator: true }, { links: [{ href: "/contact/", key: "pvRightsLink" }] }] },
    { id: "updated", title: "policyUpdatedTitle", blocks: [{ updated: true }] },
  ],
};
