import PageHead from "../components/PageHead.jsx";
import usePageMeta from "../hooks/usePageMeta.js";
import Swatches from "../components/Swatches.jsx";
import Receipt from "../components/Receipt.jsx";
import Reasons from "../components/Reasons.jsx";
import MoreLink from "../components/MoreLink.jsx";

export default function Services() {
  usePageMeta(
    "Services",
    "Custom merchandise, corporate gifting, event merchandise and end-to-end fulfilment from one partner.",
  );
  return (
    <>
      <PageHead
        sheet="Sheet 02 · Services"
        title="One partner,"
        accent="the whole merch job."
        lede="Design, sourcing, production, packaging and delivery. Pick one service or hand us the lot."
      />
      <Swatches tag="What we do" showDetails />
      <Receipt tag="Events" />
      <MoreLink to="/events">Everything for events</MoreLink>
      <Reasons tag="Why InkLook" />
    </>
  );
}
