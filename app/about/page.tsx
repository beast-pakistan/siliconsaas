import {
  Hero,
  Founder,
  Process,
  Split,
  Steps,
  CTA,
} from "../../components/Shared";
import { meta } from "../../lib/seo";
export const metadata = meta(
  "/about",
  "About the studio",
  "Meet founder Moeed Mirza and learn how SiliconSaaS approaches product ownership, software delivery and long-term support.",
);
export default function Page() {
  return (
    <>
      <Hero
        label="About SiliconSaaS"
        title="Software that stays useful after launch."
        lead="Our mission is to make everyday work easier to run, from a contractor review to a customer’s first day using your software."
        actions={[
          ["Explore products", "/products"],
          ["Explore services", "/services"],
        ]}
      />
      <Founder />
      <div className="soft">
        <Process />
      </div>
      <Split title="What we value">
        <Steps
          rows={[
            [
              "Ownership",
              "Design the handover while we design the product. Someone needs to be able to run it when the original developer steps away.",
            ],
            [
              "Evidence",
              "Test improvements against a real task. A cheaper AI request is useful only if it still returns a dependable answer.",
            ],
            [
              "Long-term care",
              "We aim to grow a portfolio of focused SaaS products and support client systems as their workflows change.",
            ],
          ]}
        />
      </Split>
      <CTA />
    </>
  );
}
