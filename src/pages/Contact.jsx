import usePageMeta from "../hooks/usePageMeta.js";
import WorkOrder from "../components/WorkOrder.jsx";

export default function Contact() {
  usePageMeta(
    "Get a quote",
    "Tell us what you're building. Send a brief for custom merchandise, gifting or event swag.",
  );
  return <WorkOrder tag="Sheet 09 · Work order" headingLevel="h1" />;
}
