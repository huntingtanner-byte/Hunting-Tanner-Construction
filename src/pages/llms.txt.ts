/**
 * /llms.txt: a plain-text summary of the business and its key pages for AI
 * assistants and AI search tools (the llmstxt.org format). Built from the
 * same config as the site, so it can't drift from what the pages say.
 * Like robots.txt, it only carries content while the site is live.
 *
 * Facts only: everything here also appears on the site itself.
 */
import type { APIRoute } from "astro";
import { business, canClaimLicensed, isLive } from "@/config/business";
import {
  utahCountyServiceCities,
  saltLakeCountyServiceCities,
} from "@/data/cities";

const url = (path: string) => `${business.domain}${path}`;
const cityUrl = (slug: string) => url(`/${slug}-basement-finishing/`);
const { location: loc } = business;

export const GET: APIRoute = () => {
  if (!isLive) {
    return new Response("Not published while the site is in staging.\n", {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const license = canClaimLicensed
    ? `, a licensed Utah general contractor (license #${business.licenseNumber})`
    : "";

  const body = [
    `# ${business.publicName}`,
    "",
    `> Basement finishing and basement remodeling contractor based in ${loc.locality}, Utah, serving homeowners in Utah County and the Salt Lake Valley. ${business.publicName} is a DBA of ${business.legalName}${license}.`,
    "",
    "## Key facts",
    "",
    `- Based in ${loc.locality}, Utah. Business address: ${loc.streetAddress}, ${loc.locality}, ${loc.region} ${loc.postalCode}`,
    `- Hours: ${business.hours.display}`,
    `- Phone: ${business.phoneDisplay}`,
    `- Email: ${business.email}`,
    `- Google Business Profile: ${business.googleBusinessProfileURL}`,
    "- Owner: Hunting Tanner, founder and owner, personally involved in every project",
    "- Getting started: we come to you. A free consultation with a walkthrough at your home, then a detailed written bid within 48 hours of the walkthrough",
    "- Timeline: most projects take 6-10 weeks of construction, depending on size and scope",
    "- Permits: permits and inspections are coordinated as part of every project",
    "- Main cities: Lehi, Saratoga Springs, and Eagle Mountain, plus Herriman and communities across Utah County and the Salt Lake Valley",
    "- Formerly branded Hunting Tanner Construction; huntingtanner.com redirects to this site",
    "",
    "## Services",
    "",
    `- [Basement finishing](${url("/")}): full basement finishes, from planning and permits through framing, mechanicals, finishes, and the final walkthrough`,
    `- [Basement remodeling](${url("/basement-remodeling/")}): reworking dated or poorly finished basements`,
    `- [All services](${url("/services/")}): bedrooms and egress windows, bathrooms, family and media rooms, wet bars and kitchenettes, home offices and gyms, and what a finish includes`,
    `- [Our process](${url("/process/")}): six steps from the first call to the final walkthrough`,
    `- [Projects](${url("/projects/")}): photos of finished basements`,
    `- [FAQ](${url("/faq/")}): cost, timelines, permits, inspections, payments, and selections`,
    `- [About](${url("/about/")}): founder Hunting Tanner and senior advisor Gary Tanner`,
    `- [Free consultation](${url("/contact/")}): request form, phone, email, and hours`,
    "",
    "## Guides",
    "",
    `- [What it costs to finish a basement in Utah County](${url("/basement-finishing-cost-utah-county/")}): our planning range per finished square foot, what it works out to by size, what moves the price, and what Lehi and Saratoga Springs charge for the permit`,
    `- [What a finished basement does to home value and property taxes](${url("/finished-basement-value-property-taxes-utah/")}): how Utah taxes a home on its market value, the yearly tax on added value at current rates in Lehi, Saratoga Springs, and Eagle Mountain, how to appeal a county valuation, and how appraisers count basement space, with links to the Utah Code, Utah County, and Fannie Mae`,
    `- [How long it takes to finish a basement in Utah](${url("/basement-finishing-timeline-utah/")}): the calendar from walkthrough to final inspection, the deadlines Utah law sets for permit review and inspections, what makes a project run long, and how long a permit stays good, with links to the Utah Code and city sources`,
    `- [Do you need a permit to finish a basement in Utah?](${url("/utah-basement-finishing-permit/")}): the statewide rule, what is exempt, who can pull the permit, how inspections go, and what happens when work is done without one, with links to the Utah Code and the adopted residential code`,
    `- [Lehi basement finishing permit guide](${url("/lehi-basement-finishing-permit/")}): who needs a permit, how to apply, what to submit, how the fee is calculated, inspections, code basics, and accessory dwelling unit rules, with links to Lehi City and Utah sources`,
    `- [Saratoga Springs basement finishing permit guide](${url("/saratoga-springs-basement-finishing-permit/")}): what the basement plan must show, the city portal, fees, inspections, the city's code checklist, and internal accessory dwelling unit rules, with links to city and Utah sources`,
    `- [Basement apartment rules in Lehi, Saratoga Springs, and Eagle Mountain](${url("/basement-apartment-rules-utah-county/")}): what Utah law allows for an internal accessory dwelling unit, each city's fee, parking, entrance, and owner occupancy rules side by side, what the building code asks of the apartment, and what happens when a unit is not approved, with links to the Utah Code and city sources`,
    `- [Egress window requirements for basement bedrooms in Utah](${url("/basement-egress-window-requirements-utah/")}): the window and window well sizes the adopted code requires, how to measure an existing window, and the rules for remodels, with links to the code and Utah's amendments`,
    `- [All guides](${url("/guides/")})`,
    "",
    "## Utah County service areas",
    "",
    `- [Utah County (all cities)](${url("/utah-county-basement-finishing/")})`,
    ...utahCountyServiceCities.map((c) => `- [${c.name}](${cityUrl(c.slug)})`),
    "",
    "## Salt Lake County service areas",
    "",
    `- [Salt Lake County (all cities)](${url("/salt-lake-county-basement-finishing/")})`,
    ...saltLakeCountyServiceCities.map((c) => `- [${c.name}](${cityUrl(c.slug)})`),
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
