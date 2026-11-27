import PageHead from "../components/PageHead.jsx";
import usePageMeta from "../hooks/usePageMeta.js";
import Receipt from "../components/Receipt.jsx";
import Shelf from "../components/Shelf.jsx";
import StudioTeaser from "../components/StudioTeaser.jsx";

export default function Events() {
  usePageMeta(
    "Event Merchandise",
    "Attendee T-shirts, speaker and volunteer kits, lanyards, badges and swag boxes for meetups, conferences and launches.",
  );
  return (
    <>
      <PageHead
        sheet="Sheet 07 · Events"
        title="Running"
        accent="an event?"
        lede="From 100-person meetups to large-scale conferences, we handle the merch so you can handle the event."
        tone="pink"
      />
      <Receipt tag="The packing list" />
      <Shelf tag="Event essentials" initialSlug="event-essentials" />
      <StudioTeaser tag="Mock up the kit" />
    </>
  );
}
