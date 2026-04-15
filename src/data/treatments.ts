export type Treatment = {
  id: string;
  name: string;
  description: string;
};

export type TreatmentCategory = {
  id: string;
  name: string;
  description: string;
  treatments: Treatment[];
};

export const treatmentsData: Record<string, TreatmentCategory> = {
  skin: {
    id: "skin",
    name: "Skin & Medifacials",
    description: "Elevate your skincare routine with our specialized treatments designed to address a range of skin concerns. From personalized facials to advanced therapies, we offer comprehensive solutions for a radiant and healthy complexion.",
    treatments: [
      { id: "super-drip", name: "Super Drip", description: "An intravenous infusion designed to replenish vital vitamins, antioxidants, and minerals. Enhances the results of other therapies." },
      { id: "glow-drip", name: "Glow Drip", description: "Revitalizes dull or uneven complexions through IV therapy packed with skin-brightening antioxidants and nutrients." },
      { id: "q-switch", name: "Skin Lightening Q Switch", description: "Leverages precise laser pulses to fade dark spots, melasma, or uneven patches for a clearer, brighter visage." },
      { id: "mnrf", name: "MNRF Treatment", description: "Microneedling Radiofrequency creates controlled micro-injuries while delivering RF energy deeper into the dermis. Promotes collagen remodeling." },
      { id: "sub-scission", name: "Scar Sub Scission", description: "Releases fibrous bands beneath the skin for depressed acne scars, allowing areas to rise and appear more level." },
      { id: "freckles", name: "Freckles Removal", description: "Targeted laser pulses or gentle chemical peels to reduce freckle visibility for a more uniform complexion." },
      { id: "acne-facial", name: "Acne Reducer Facial", description: "Merges thorough cleansing, pore detox, and anti-bacterial elements to mitigate breakouts and mild acne marks." },
      { id: "basic-hydra", name: "Basic Hydra", description: "Cleanses, exfoliates, and hydrates the skin simultaneously, lifting impurities while infusing targeted serums." },
      { id: "vampire-facial", name: "Vampire Facial", description: "A blend of PRP and microneedling that leverages growth factors from your blood to spur collagen repair." },
      { id: "cosmelan", name: "Cosmelan Treatment", description: "Foremost global treatment for severe melasma and deeply rooted pigmentation. Curbs melanin production." },
      { id: "carbon-facial", name: "Carbon Facial (Hollywood Peel)", description: "Fuses carbon lotion with laser energy to eradicate oil, reduce mild acne, and enhance skin texture instantly." }
    ]
  },
  laser: {
    id: "laser",
    name: "Laser Treatments",
    description: "Experience the power of precision targeting pigmentation, scars, fine lines, and unwanted hair, providing effective and non-invasive solutions.",
    treatments: [
      { id: "upper-lip-lhr", name: "Upper Lip LHR", description: "Gradually impairs hair follicles on the upper lip, alleviating ingrowns and ensuring a smoother lip line." },
      { id: "upp-lhr", name: "UPP Laser Hair Removal", description: "Targets the upper part of the face (side-locks, cheeks) for a clean facial contour." },
      { id: "chin-lhr", name: "Chin LHR", description: "Curbs stubborn regrowth and recurring bumps on the chin, significantly reducing daily maintenance." },
      { id: "face-lhr", name: "Face LHR", description: "All-encompassing facial hair reduction for upper lip, chin, cheeks, and jawline." },
      { id: "under-arms-lhr", name: "Under Arms LHR", description: "Weakens underarm follicles, yielding smoother skin and fewer issues like ingrown hairs or stubble." },
      { id: "full-body-lhr", name: "Full Body LHR", description: "Comprehensive laser hair removal coverage from arms and legs to bikini and back." },
      { id: "tattoo-removal", name: "Tattoo Removal", description: "Employs advanced Q-switched lasers to shatter ink pigments safely and gradually." }
    ]
  },
  hair: {
    id: "hair",
    name: "Hair Restoration",
    description: "Restore and revitalize your hair with our specialized growth treatments. Advanced technologies stimulate hair follicles, promoting natural growth.",
    treatments: [
      { id: "prp-hair", name: "PRP Hair", description: "Injects your body's own growth factors into the scalp to fortify follicles and reduce shedding." },
      { id: "gfc-advance", name: "GFC Advance Growth Factor", description: "Refines classic PRP by concentrating platelet growth factors even further for potentially faster hair thickening." },
      { id: "meso-therapy", name: "Meso Therapy Basic/Advance", description: "Delivers foundational vitamins, minerals, peptides, and anti-androgen solutions directly to the scalp." },
      { id: "tricoat", name: "Tricoat Injections", description: "Nourishes scalp health by delivering vitamins and amino acids to follicles, countering dryness and shedding." },
      { id: "lllt", name: "LLLT (Low-Level Laser Therapy)", description: "Optimizes scalp circulation to energize weakening follicles without involving surgery." },
      { id: "hair-threads", name: "Hair Threads", description: "Embeds dissolvable threads within the scalp to stimulate collagen around follicles and strengthen thinning areas." },
      { id: "scalp-detox", name: "Scalp Detox", description: "Banishes product buildup, dandruff, and impurities that stifle healthy hair growth." }
    ]
  },
  "anti-aging": {
    id: "anti-aging",
    name: "Anti-Aging Therapies",
    description: "Turn back the hands of time with personalized treatments tailored to your unique needs for a more youthful and radiant appearance.",
    treatments: [
      { id: "botox", name: "Botox", description: "Softens expression lines like frown marks or crow's feet without compromising natural facial movements." },
      { id: "dermal-fillers", name: "Dermal Fillers", description: "Tackles volume deficits like sunken cheeks, thin lips, or deep smile lines to revive a naturally plump appearance." },
      { id: "hifu", name: "HIFU", description: "High-Intensity Focused Ultrasound penetrates deeper tissues, encouraging collagen renewal and tightening lax skin." },
      { id: "facial-threads", name: "Facial Threads", description: "Dissolvable sutures provide immediate support for sagging areas and stimulate collagen for a subtle lift." },
      { id: "rf-contouring", name: "RF Contouring", description: "Delivers radiofrequency waves to gently heat and tighten the skin's deeper layers." },
      { id: "barbietox", name: "Barbietox Anti Aging Facial", description: "Merges targeted peptides, mild toxin applications, and hydrating protocols to diminish incipient wrinkles." }
    ]
  },
  slimming: {
    id: "slimming",
    name: "Slimming & Contouring",
    description: "Achieve your desired body goals focusing on targeted fat reduction and body contouring for a slimmer, confident you.",
    treatments: [
      { id: "weightloss-cryo", name: "WeightLoss Cryo", description: "Uses cryolipolysis to freeze fat cells, allowing your body to naturally eliminate them over subsequent weeks." },
      { id: "lipolytic-inject", name: "Lipolytic Inject", description: "Specialized injections that dissolve fatty tissue in resistant fat pockets like a small double chin or abdominal bulge." },
      { id: "rf-contouring-body", name: "RF Contouring", description: "Prompts collagen repair that refines the body's silhouette. Perfect for uneven contours post-weight loss." },
      { id: "inch-loss", name: "Inch Loss Programs", description: "Inch loss mastery for a trimmed, toned, and transformed silhouette." }
    ]
  }
};

export const categoriesList = Object.values(treatmentsData);
