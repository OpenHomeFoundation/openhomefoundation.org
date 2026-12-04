// Partners, donors, and the organizations we support or are supported by,
// from src/data/supporters.yml. Shared by /supporters/ and /support/.
import supporters from "../data/supporters.yml";

export const { partners, donors, services, supported, donationTiersPdf } =
  supporters;

// Grid placement for the partner and donor cards: the first partner is
// offset so the pair sits centred on large screens, and an odd last donor is
// centred on medium screens.
export const partnerCols = (i: number) =>
  i === 0
    ? "col-s-12 col-m-6 col-l-4 col-l-offset-3"
    : "col-s-12 col-m-6 col-l-4";

export const donorCols = (i: number) =>
  i === donors.length - 1 && donors.length % 2 === 1
    ? "col-s-12 col-m-6 col-m-offset-4 col-l-4 col-l-offset-auto"
    : "col-s-12 col-m-6 col-l-4";
