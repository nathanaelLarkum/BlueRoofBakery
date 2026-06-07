"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "framer-motion";

const reduce_check = false;

function Section({ id, title, children, delay = 0 }: { id?: string; title: string; children: React.ReactNode; delay?: number }) {
  return (
    <motion.section
      aria-labelledby={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="mb-16"
    >
      <h2 id={id} className="font-heading text-3xl sm:text-4xl font-semibold mb-5" style={{ color: "var(--primary)" }}>
        {title}
      </h2>
      <div className="font-body text-base leading-relaxed space-y-4" style={{ color: "var(--muted)" }}>
        {children}
      </div>
    </motion.section>
  );
}

export default function AboutPage() {
  return (
    <div style={{ backgroundColor: "var(--bg)" }}>
      <div
        style={{ backgroundColor: "var(--bg2)", borderBottom: "1px solid var(--border)" }}
        className="px-4 pt-12 pb-8"
      >
        <div className="max-w-3xl mx-auto">
          <h1 className="font-heading text-5xl sm:text-6xl font-semibold mb-3" style={{ color: "var(--primary)" }}>
            About Us
          </h1>
          <p className="font-body text-base" style={{ color: "var(--muted)" }}>
            The story behind the blue roof.
          </p>
        </div>
      </div>

      <article className="max-w-3xl mx-auto px-4 py-16">
        <Section id="about-bruna" title="About Bruna" delay={0}>
          <p>
            Bruna grew up in a household where food was the language of love. Long Saturday mornings watching her grandmother shape bread dough by hand, the smell of cinnamon filling the kitchen before the family was even awake — these are the memories that led her, eventually, to start baking professionally.
          </p>
          <p>
            After spending several years working in hospitality and raising her family in the English countryside, Bruna began baking in earnest from her home kitchen. What started as gifts for neighbours became requests for orders, and what started as orders became Blue Roof Bakery.
          </p>
          <p>
            She bakes everything herself — no staff, no shortcuts, no industrial equipment. Every product that leaves the kitchen carries her name, and she takes that seriously.
          </p>
        </Section>

        <Section id="how-we-bake" title="How We Bake" delay={0.1}>
          <p>
            Blue Roof Bakery operates from a small but well-equipped home kitchen. All baking takes place in the early hours of the morning so that everything reaches the stand fresh. We don't refrigerate finished goods or par-bake anything the night before.
          </p>
          <p>
            Our sourdough uses a live starter that's been maintained since 2019. It's fed daily with a blend of stoneground wheat and rye flour. The resulting loaves take between 18 and 36 hours from mix to bake, depending on the dough and the season.
          </p>
          <p>
            Our pastry and sweet bakes follow traditional methods — no margarine, no artificial flavourings, no stabilisers. Butter is always unsalted and high-quality. Chocolate is always high-percentage. Vanilla is always real.
          </p>
        </Section>

        <Section id="food-standards" title="Food Standards" delay={0.15}>
          <p>
            Blue Roof Bakery is fully registered with the local food standards authority and operates under a 5-star food hygiene rating. All baking takes place in a kitchen that has been assessed and approved for commercial use.
          </p>
          <p>
            We take allergen management seriously. All products are clearly labelled with their allergen content. However, because we bake in a home kitchen that handles nuts, dairy, eggs, and gluten regularly, we cannot guarantee the absence of cross-contamination. Please speak to us directly at the stand if you have a severe allergy.
          </p>
          <p>
            All ingredients are sourced from reputable suppliers. We choose British produce where possible and prioritise suppliers who share our values around quality and transparency.
          </p>
        </Section>

        <Section id="our-story" title="Our Story" delay={0.2}>
          <p>
            The name 'Blue Roof' comes from the bakehouse itself — a small outbuilding in the garden with a faded blue corrugated iron roof that Bruna uses for prep. It's become something of a symbol for the whole enterprise: small, slightly imperfect, and entirely genuine.
          </p>
          <p>
            The bakery launched publicly in spring 2023 with a single stand outside the house. Word spread quickly. Within three months, a second stand had been added at the village centre. There are no plans to scale into retail or wholesale — this is, and will remain, a village bakery in the truest sense.
          </p>
          <p>
            The goal has never been growth for its own sake. It's to make something beautiful and honest, and to share it with the people nearby. If you live in or near the village and you've been to the stand, you're part of the story.
          </p>
        </Section>
      </article>
    </div>
  );
}
