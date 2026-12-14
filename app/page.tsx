import Heros from "./components/heros";
import MortgageCalculator from "./components/MortgageCalculator";
import WhatWeDo from "./components/WhatWeDo";
import Faq from "./components/faq";
import Whatioffer from "./components/Whatioffer";
import LoanPrograms from "./components/LoanPrograms";
import Journey from "./components/journey";
import Blog from "./components/blog";
import LoanProgramsPage from "./loan-programs/page";
import ContactSection from "./components/ContactSection";

export default function Page() {
  return (
    <main>
      <Heros />
      <Whatioffer/>
      <Blog/>
      <LoanProgramsPage/>
      <WhatWeDo />
      <MortgageCalculator />
      <ContactSection />
      <Journey/>
      <Faq />
    </main>
  );
}
