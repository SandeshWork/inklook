import PageHead from "../components/PageHead.jsx";
import usePageMeta from "../hooks/usePageMeta.js";
import JobTicket from "../components/JobTicket.jsx";
import Reasons from "../components/Reasons.jsx";

export default function Process() {
  usePageMeta(
    "How It Works",
    "Brief, design, source, produce, pack, deliver. How an InkLook merchandise project runs from idea to doorstep.",
  );
  return (
    <>
      <PageHead
        sheet="Sheet 06 · How it works"
        title="Six stages,"
        accent="one job ticket."
        lede="Every project follows the same path, and you always know which stage it's at."
      />
      <JobTicket sheet="The job ticket" />
      <Reasons tag="What makes it work" />
    </>
  );
}
