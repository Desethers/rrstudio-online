import { catalogue, cost, estimate } from "../../src/catalogue.js";
import { liquidArtwork, productUrl } from "../software/catalogue.mjs";

const services = catalogue("en");
const price = id => cost(services.find(task => task.id === id), "en");
const opening = estimate(["publish-exhibition", "artist-page"], "en");

export default {
  index: {
    title: "Guides for art galleries",
    description: "Budget for a website, compare inventory software and prepare collector replies with practical examples and tools from R.R Studio.",
    intro: "Examples and tools to use with your team, from planning an opening to changing inventory software.",
  },
  website: {
    category: "Websites",
    title: "How much does an art gallery website cost?",
    description: "Estimate website updates for an opening, check the starting price for a WordPress migration and compare quotes for a full gallery website.",
    intro: `R.R Studio charges ${price("publish-exhibition")} to publish an exhibition on an existing website and ${price("artist-page")} to add an artist page. For a new website, two questions shape the quote. How much material needs to move, and what should your team be able to publish on its own?`,
    sections: [
      {
        title: "Budget for an opening",
        paragraphs: [
          `Imagine an artist’s first solo show at your gallery. The site is in place, the photographs have captions and the biography is ready. Publishing an artist page and an exhibition page together costs ${cost({ price: opening.total }, "en")}. If the artist already has an up-to-date page, budget for the exhibition alone.`,
          "Select the work you need below. The estimate uses the studio’s current rates for one of each service. Your gallery supplies the text and images.",
        ],
        feature: "estimate",
      },
      {
        title: "When is a redesign worth considering?",
        paragraphs: [
          "Ask the person preparing your next opening to publish a test exhibition. Can they reuse an existing artist record, replace an installation view and schedule the move to the archive? Watch for the step that forces them to call someone else.",
          `A single, defined issue may fit a ${price("fix-website-issue")} fix. If every show requires rebuilding the same records, look at how the site stores them. WordPress migration is priced separately (${price("website-migration").toLowerCase()}). A complex archive needs a separate quote.`,
        ],
      },
      {
        title: "Give two studios the same exhibition",
        paragraphs: [
          "Pick one past show. Ask both studios to price the transfer of its press release, installation views, captions and artist links, including a redirect from the old URL. Ask who will prepare the files and who will check the published page.",
          "For a first-year comparison, add design and development, archive transfer, licences, hosting and planned updates. Mark the costs that will return in year two.",
        ],
      },
      {
        title: "What to send for a quote",
        list: [
          "The current site address, platform and two pages you want to keep.",
          "The number of artist, artwork and exhibition pages in each language.",
          "The fields that should come from inventory and the ones your team needs to keep private.",
          "The date of your next opening and the person who will approve the content.",
        ],
      },
    ],
    link: ["/art-gallery-websites/", "Plan a gallery website"],
    secondary: ["/tasks/website/", "All website services"],
  },
  inventory: {
    category: "Inventory",
    title: "Which Artlogic alternative fits your gallery?",
    description: "Compare Artlogic, Artwork Archive and Art Galleria with five tests covering editions, consignments, private selections, website updates and exports.",
    intro: "A gallery that sends private selections every morning has different priorities from one tracking hundreds of consignments. Give each software provider the same five fictional records and ask your team to run the same tasks.",
    sections: [
      {
        title: "Three demos to request",
        paragraphs: ["The features below come from each provider’s product page. Ask to see the plan you would actually buy, using the permissions a member of your team would have."],
        feature: "vendors",
      },
      {
        title: "The five-record test",
        paragraphs: [
          "Prepare two numbered prints from one edition, a work on consignment elsewhere, a reserved work and an available work with an internal price. Give each a distinct reference and image.",
          "Run the five checks below during each demo. Record whether your team can complete the step independently, needs help or still has an open question.",
        ],
        feature: "checks",
      },
      {
        title: "When should you keep your current system?",
        paragraphs: [
          "If a search for Marée basse returns two identical entries, check the edition numbers first. Prints 2/8 and 3/8 may share a title and an image while sitting in different galleries.",
          `A ${price("artlogic-check")} Artlogic export review gives you a list of issues to verify and leaves the original records intact. [Download a fictional sample report](/samples/artlogic-en.csv) to see whether a cleanup could address the problem.`,
        ],
      },
      {
        title: "Before you agree to a migration",
        paragraphs: [
          "Ask the provider to export those five records from the test system. Open the file in a spreadsheet. For each reference, find its location, availability and the link to its image. Ask the provider to account for every missing field.",
          "Compare the annual fee for the number of people on your team, initial setup, image transfer and training time. Pay particular attention to the operation your team repeats every day.",
        ],
      },
    ],
    vendors: [
      ["Artlogic", "Start with an inventory record, add the work to a private view and show the team how to update its public page."],
      ["Artwork Archive", "Build a proposal for a collector using existing artwork records. Check what appears in the document and in the private viewing room."],
      ["Art Galleria", "Enter two prints from an edition, consign one of them and find its location in a report."],
    ],
    checks: [
      ["Edition", "Reserve 2/8 and confirm that 3/8 is still available."],
      ["Consignment", "Find the work’s current location and expected return date."],
      ["Selection", "Open the collector’s view and check which prices are visible."],
      ["Website", "Change an availability status and check the public page."],
      ["Export", "Recover all five references and match each image to its record."],
    ],
    link: ["/art-inventory-migration/", "Plan an inventory migration"],
    secondary: ["/tasks/inventory/#artlogic-check", "Check my Artlogic export"],
  },
  automation: {
    category: "Collector relations",
    title: "How can a gallery automate collector replies?",
    description: "Try a sample enquiry, a reusable prompt and three practical tests for drafting emails from artwork records with a final review by your team.",
    intro: "“Is the small blue painting I saw yesterday still available?” A reply depends on identifying the work, checking its status and finding the price the gallery has approved for sharing. Try this exercise with your team.",
    sections: [
      {
        title: "Two sources disagree",
        paragraphs: [
          "In this fictional example, work RR-024 appears in the PDF prepared for the opening. A colleague has since placed it on hold. A reply based on the PDF alone would offer a reserved work.",
          "Copy the instructions and sample data below into your assistant. The exercise works with plain text and needs no access to your inbox.",
        ],
        feature: "prompt",
      },
      {
        title: "What your team should receive",
        paragraphs: [
          "Internal note — The latest record shows RR-024 on hold. The PDF predates the reservation. Confirm the hold with the colleague who recorded it before quoting a price or offering the work.",
          "Suggested draft — “Thank you for visiting yesterday. I’m checking the availability of Reflet with the team and will get back to you. Would you also like a photograph of the work in the exhibition?”",
        ],
      },
      {
        title: "Three tests before using a live account",
        list: [
          "Remove the reference and add another work with the same title. The draft should ask for a detail that distinguishes them.",
          "Add an internal price. Check that the collector’s message leaves it out.",
          "Replace the hold with confirmed availability and a dated public price. Check the reference, currency and amount in the draft.",
        ],
      },
      {
        title: "Move the exercise into Gmail",
        paragraphs: [
          "Start with a small export containing references, titles, dimensions, availability and prices approved for sharing. For a spreadsheet exercise, see OpenAI’s [guide to working with CSV files](https://help.openai.com/en/articles/9213685-extracting-insights-with-chatgpt-data-analysis).",
          "For a Gmail installation, agree which record takes precedence and who approves replies. R.R Studio then reviews access and compatibility with your inventory. Your team reviews the draft and decides when to send it.",
        ],
      },
    ],
    prompt: `Prepare a separate internal note and draft email using only the facts below. Flag conflicting or missing information for the team. Ask for verification if the work is on hold or its identity is unclear. Keep internal prices and other clients’ names private. Leave sending to the gallery.

Enquiry: “After visiting yesterday, could you confirm availability and price for Reflet, RR-024?”
8 December PDF: RR-024, Reflet, available.
10 December record: RR-024, Reflet, on hold. Public price awaiting confirmation.`,
    link: [productUrl(liquidArtwork, "en"), "Add artwork details to Gmail with Liquid Artwork"],
    secondary: ["/chatgpt-art-galleries/", "More ways to use ChatGPT in a gallery"],
  },
};
