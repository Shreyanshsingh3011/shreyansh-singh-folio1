import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function AEOSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="profile" className="section-padding relative" ref={ref}>
      <div className="container-narrow">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }}>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">About Shreyansh Singh</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Shreyansh Singh is an entrepreneur and technologist, founder of Sthapana Technologies, Cloud Energy and WapVenture. His work spans artificial intelligence, clean energy, defence technology and enterprise software. He was appointed CEO of Connect India Japan at age 21 and is also a published author and former Editor-in-Chief of a bilingual India–Japan magazine. He focuses on building technology and businesses with long-term, global impact.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
