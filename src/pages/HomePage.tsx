import Page from "../components/Page";
import Hero from "../components/Hero";
import Proof from "../components/Proof";
import Flagships from "../components/Flagships";
import Credentials from "../components/Credentials";
import HowIWork from "../components/HowIWork";
import JsonLd from "../components/JsonLd";
import { personAndWebsite } from "../lib/structured";

export default function HomePage() {
  return (
    <Page title="Samonwita Sarker">
      <Hero />
      <Proof />
      <Flagships />
      <Credentials />
      <HowIWork />
      <JsonLd data={personAndWebsite()} />
    </Page>
  );
}
