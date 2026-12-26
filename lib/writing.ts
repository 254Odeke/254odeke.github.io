type Piece = { title: string; where: string; href?: string };

const naya = (title: string, year: number): Piece => ({ title, where: `NAYA, ${year}` });

/** NAYA pieces have no links because their old addresses no longer work. */
export const writing: { topic: string; pieces: Piece[] }[] = [
  {
    topic: "Ending Female Genital Mutilation (FGM)",
    pieces: [
      naya("End FGM: Learning from the UK", 2024),
      naya("Female Genital Mutilation: Where Do We Stand?", 2024),
      naya("The Recent Drop in FGM Statistics Calls for Tougher Measures to End the Harmful Practice", 2023),
      naya("Drop in FGM Statistics: There Is Still More to Be Done", 2023),
      naya("Using Structured Community Dialogues to Address FGM in Kenya", 2023),
    ],
  },
  {
    topic: "Teenage Pregnancy and Family Planning",
    pieces: [
      naya("Need for More to Be Done in Combating Adolescent Pregnancies", 2024),
      naya("The Risk of Increased Teenage Pregnancies Among Adolescents During Long Holidays", 2023),
      naya("Investing in Family Planning Is Everyone's Commitment", 2023),
      naya("Addressing Cycles of Repeated Unintended Pregnancies and Unsafe Abortions in Kenya", 2023),
    ],
  },
  {
    topic: "Health Services and HIV",
    pieces: [
      naya("Fighting HIV & AIDS Requires More", 2023),
      naya("Make Health Facilities and Providers Adolescent and Youth-Friendly", 2023),
      naya("Advancing Adolescents' Sexual and Reproductive Health and Rights in Kenya", 2023),
    ],
  },
  {
    topic: "Menstrual Health",
    pieces: [
      {
        title: "Budget Blow to Menstrual, Reproductive Health",
        where: "Daily Nation",
        href: "https://nation.africa/kenya/blogs-opinion/blogs/budget-blow-to-menstrual-reproductive-health-4279978",
      },
      naya("Need for Integration of Community-Based Menstrual Hygiene Management in Adolescent SRHR", 2023),
    ],
  },
  {
    topic: "Sex Education",
    pieces: [
      {
        title: "Why Sex Education Is Crucial as Schools Reopen This Year",
        where: "The Sunday Standard",
        href: "https://www.standardmedia.co.ke/opinion/article/2001488454/why-sex-education-is-crucial-as-schools-reopen-this-year",
      },
      naya("Navigating the Landscape of Sexual Health in Schools", 2023),
    ],
  },
  {
    topic: "Bodily Autonomy and Gender-Based Violence",
    pieces: [
      {
        title: "Improve SGBV Policies",
        where: "Daily Nation",
        href: "https://nation.africa/kenya/blogs-opinion/blogs/improve-sgbv-policies-4313280",
      },
      naya("Demystifying Bodily Autonomy and Integrity", 2023),
    ],
  },
  {
    topic: "Youth Voice",
    pieces: [naya("Engage the Youth to Amplify Their Voices", 2023)],
  },
];
