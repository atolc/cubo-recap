// ═══════════════════════════════════════════════════════════════════════════
// 📚 RECAP #2: Mempool.space (2-mempool-space)
// ═══════════════════════════════════════════════════════════════════════════

export const recap2Translations = {
  es: {
    // Metadata
    "mc2.title": "Mempool.space y el Ecosistema Multicapa",
    "mc2.date": "06 Febrero 2025",
    "mc2.description": "La evolución de Mempool.space: del proyecto hobby al estándar de la industria. El mercado de espacio de bloque, el acelerador de transacciones y la operación en El Salvador.",
    "mc2.imageAlt": "Visualización del mempool de Bitcoin con transacciones pendientes que se agrupan en bloques.",
    "mc2.subtitle": "La evolución de Mempool.space desde un proyecto hobby hasta convertirse en un estándar de la industria. El mercado de espacio de bloque y el modelo Uber de la minería.",
    "mc2.lecture": "Plan B Program — Lecture 2",
    "mc2.speaker": "Ponente: Wiz (Co-fundador de Mempool.space)",
    "mc2.location": "Bitcoin Office, El Salvador",
    "mc2.summary": "Mempool.space evolucionó desde un proyecto hobby hasta convertirse en estándar de la industria para explorar la blockchain de Bitcoin. Esta masterclass explora el mercado de espacio de bloque — un recurso finito donde la demanda supera la oferta — el Acelerador que actúa como intermediario entre usuarios y pools de minería, y la expansión del proyecto en El Salvador.",
    
    // Cards (landing)
    "mc2.card.intro.title": "Qué es Mempool.space y el Mercado de Bloque",
    "mc2.card.intro.desc": "Explorador de bloques open-source. La tesis del mercado de espacio de bloque: oferta finita, demanda creciente. Crecimiento e integraciones empresariales.",
    "mc2.card.phases.title": "Fases de la Minería",
    "mc2.card.phases.desc": "Evolución histórica: cero comisiones, prioridad por edad, comisiones in-band, y el modelo híbrido actual con aceleración out-of-band.",
    "mc2.card.accelerator.title": "Acelerador de Mempool",
    "mc2.card.accelerator.desc": "El modelo Uber de la minería. Cómo funcionan las comisiones out-of-band. Demo interactiva del proceso de aceleración.",
    "mc2.card.elsalvador.title": "Presencia en El Salvador",
    "mc2.card.elsalvador.desc": "Infraestructura en Data Trust, Mempool Holdings, bitcoin.gov y la integración con el ecosistema Bitcoin del país.",
    "mc2.card.resources.title": "Preguntas, Recursos y Cierre",
    "mc2.card.resources.desc": "Q&A técnico, recursos para profundizar y compromiso con la adopción global desde El Salvador.",
    
    // Secciones
    "mc2.intro.title": "Historia del Proyecto",
    "mc2.intro.desc": "La charla comienza con una introducción en la Bitcoin Office, destacando la evolución de Mempool.space desde un proyecto hobby hasta convertirse en un estándar de la industria.",
    
    "mc2.blockspace.title": "La Tesis del Mercado de Espacio de Bloque",
    "mc2.blockspace.desc": "El espacio en la blockchain de Bitcoin es finito (oferta fija). A medida que la adopción crece, la demanda supera la oferta, creando un mercado de espacio de bloque.",
    "mc2.blockspace.quote": "\"Sabíamos que el futuro, la demanda excedería la oferta y este mercado despegaría... la mempool se convertiría en un gran mercado para el espacio de bloque de Bitcoin.\"",
    
    "mc2.growth.title": "Crecimiento y Adopción",
    "mc2.growth.desc": "El proyecto evolucionó de ser una herramienta de nicho a una infraestructura crítica. Integraciones con Umbrel, Start9, RaspiBlitz, Cash App, BitKey, Kraken y Gemini.",
    
    "mc2.accelerator.title": "El Acelerador: El Uber de la Minería",
    "mc2.accelerator.desc": "El problema recurrente de usuarios contactando a Wiz para \"desatascar\" transacciones llevó a la creación del Mempool Accelerator. Mempool actúa como intermediario entre el usuario y los pools de minería.",
    "mc2.accelerator.quote": "\"Me di cuenta de que necesitaba convertirme en el Uber de la minería de Bitcoin... Tú pagas a Uber, no al conductor directamente.\"",
    
    "mc2.phases.title": "Evolución de la Selección de Transacciones",
    "mc2.phases.desc": "Wiz describe cuatro fases históricas en la minería de Bitcoin:",
    
    "mc2.elsalvador.title": "Mempool en El Salvador",
    "mc2.elsalvador.desc": "Anuncios específicos sobre la operación en el país: infraestructura en Data Trust, incorporación de Mempool Holdings, contratación de graduados CUBO+ e integración de certificados.",
    
    "mc2.qa.title": "Preguntas y Respuestas",
    
    "mc2.resources.title": "Recursos y Cierre",
    "mc2.resources.desc": "Wiz reafirma el compromiso de Mempool.space de operar desde El Salvador y apoyar la adopción global.",
    
    // Q&A
    "mc2.qa1.q": "¿Cómo logran técnicamente acelerar las transacciones?",
    "mc2.qa1.a": "A través de asociaciones directas con los pools de minería. Los pools modifican sus algoritmos de selección para incluir transacciones que han pagado la tarifa externa (out-of-band), visualizadas como \"transacciones moradas\" en Mempool.space.",
    
    "mc2.qa2.q": "¿El usuario paga extra? ¿Quién cobra?",
    "mc2.qa2.a": "El usuario paga a Mempool.space. Mempool compensa al pool de minería por el espacio ocupado (costo de oportunidad) y se queda con una comisión. Para empresas existe el modelo post-minado basado en el precio justo de mercado de ese bloque específico.",
    
    "mc2.qa3.q": "¿Cómo evolucionará el mercado cuando el subsidio de bloque tienda a cero?",
    "mc2.qa3.a": "Las comisiones de transacción aumentarán para sostener el presupuesto de seguridad. Transactar on-chain será extremadamente costoso. Las UTXOs pequeñas se convertirán en \"polvo\" (dust) porque costará más moverlas de lo que valen.",
    
    // Quiz
    "mc2.quiz1.q": "¿Qué describe mejor el modelo de negocio del Mempool Accelerator?",
    "mc2.quiz1.a": "Mempool actúa como intermediario (modelo Uber) entre usuarios y pools de minería. El usuario paga a Mempool, quien retransmite la solicitud a pools que representan más del 85% del hashrate global.",
    "mc2.quiz1.opt_b": "Mempool actúa como intermediario (modelo Uber) entre usuarios y pools de minería, cubriendo más del 85% del hashrate global.",
    
    "mc2.quiz2.q": "¿Qué sucederá cuando el subsidio de bloque de Bitcoin tienda a cero?",
    "mc2.quiz2.a": "Las comisiones de transacción deberán reemplazar el subsidio para mantener el presupuesto de seguridad de la red. Transactar en la capa base será muy costoso, empujando a los usuarios hacia capas secundarias (Lightning, Liquid).",
    "mc2.quiz2.opt_b": "Las comisiones deben reemplazar el subsidio para mantener la seguridad; la capa base será muy costosa.",
    
    // Accelerator UI
    "mc2.acc.title": "Mempool Accelerator",
    "mc2.acc.congestion": "Congestión de la Red",
    "mc2.acc.yourTx": "Tu Transacción",
    "mc2.acc.status": "Estado",
    "mc2.acc.pending": "Pendiente",
    "mc2.acc.waitTime": "> 24 horas",
    "mc2.acc.btn": "Acelerar (Out-of-Band)",
    "mc2.acc.broadcasting": "Transmitiendo...",
    "mc2.acc.accelerated": "¡Acelerado!",
    "mc2.acc.confirmed": "Confirmado (Próximo Bloque)",
    "mc2.acc.confirmTime": "~10 min",
    "mc2.acc.reset": "Reiniciar",
    "mc2.acc.inBand": "Comisiones In-Band",
    "mc2.acc.outOfBand": "Comisiones Out-of-Band",
    "mc2.acc.inBandDesc": "Mercado estándar de comisiones (sats/vB)",
    "mc2.acc.outOfBandDesc": "Pago directo a Mempool → pools de minería",
    
    // Phases
    "mc2.phase1": "Cero Comisiones",
    "mc2.phase1.desc": "Primeros días, Bitcoin sin valor. Se enviaban transacciones gratis.",
    "mc2.phase2": "Prioridad / Edad",
    "mc2.phase2.desc": "Mezcla de transacciones gratis y pagadas, priorizando la \"edad\" de las monedas.",
    "mc2.phase3": "Comisiones In-Band",
    "mc2.phase3.desc": "Mercado puro de comisiones dentro de la transacción (sats/vbyte).",
    "mc2.phase4": "Híbrido (Actual)",
    "mc2.phase4.desc": "Comisiones In-Band + Comisiones Out-of-Band (pagos externos para aceleración).",
    
    // FlashCards
    "mc2.fc.blockspace.front": "¿Qué es el Mercado de Espacio de Bloque?",
    "mc2.fc.blockspace.back": "El espacio en la blockchain de Bitcoin es finito. A medida que la adopción crece, la demanda supera la oferta, creando un mercado competitivo donde los usuarios pujan por incluir sus transacciones en el próximo bloque.",
    
    "mc2.fc.outofband.front": "¿Qué son las comisiones Out-of-Band?",
    "mc2.fc.outofband.back": "Pagos realizados fuera de la transacción de Bitcoin, directamente a un intermediario (como Mempool) que coordina con los pools de minería para priorizar la transacción. Es la Fase 4 de la evolución de la selección de transacciones.",
    
    "mc2.fc.multilayer.front": "¿Qué es el Ecosistema Multicapa?",
    "mc2.fc.multilayer.back": "Bitcoin como capa base (L1) con capas secundarias (L2) como Lightning Network y Liquid que permiten transacciones más rápidas y baratas, reservando la cadena principal para liquidaciones de alto valor.",
  },
  en: {
    // Metadata
    "mc2.title": "Mempool.space & the Multi-Layer Ecosystem",
    "mc2.date": "February 6, 2025",
    "mc2.description": "The evolution of Mempool.space: from hobby project to industry standard. The block space market, the transaction accelerator, and operations in El Salvador.",
    "mc2.imageAlt": "Bitcoin mempool visualization showing pending transactions assembled into blocks.",
    "mc2.subtitle": "The evolution of Mempool.space from a hobby project to an industry standard. The block space market and the Uber model of mining.",
    "mc2.lecture": "Plan B Program — Lecture 2",
    "mc2.speaker": "Speaker: Wiz (Co-founder of Mempool.space)",
    "mc2.location": "Bitcoin Office, El Salvador",
    "mc2.summary": "Mempool.space evolved from a hobby project to an industry standard for exploring the Bitcoin blockchain. This masterclass explores the block space market — a finite resource where demand exceeds supply — the Accelerator that acts as intermediary between users and mining pools, and the project's expansion in El Salvador.",
    
    // Cards (landing)
    "mc2.card.intro.title": "What is Mempool.space and the Block Market",
    "mc2.card.intro.desc": "Open-source block explorer. The block space market thesis: finite supply, growing demand. Growth and enterprise integrations.",
    "mc2.card.phases.title": "Mining Phases",
    "mc2.card.phases.desc": "Historical evolution: zero fees, priority by age, in-band fees, and the current hybrid model with out-of-band acceleration.",
    "mc2.card.accelerator.title": "Mempool Accelerator",
    "mc2.card.accelerator.desc": "The Uber model of mining. How out-of-band fees work. Interactive demo of the acceleration process.",
    "mc2.card.elsalvador.title": "Presence in El Salvador",
    "mc2.card.elsalvador.desc": "Infrastructure at Data Trust, Mempool Holdings, bitcoin.gov and integration with the country's Bitcoin ecosystem.",
    "mc2.card.resources.title": "Questions, Resources and Closing",
    "mc2.card.resources.desc": "Technical Q&A, resources to go deeper, and commitment to global adoption from El Salvador.",
    
    // Sections
    "mc2.intro.title": "Project History",
    "mc2.intro.desc": "The talk begins with an introduction at the Bitcoin Office, highlighting the evolution of Mempool.space from a hobby project to an industry standard.",
    
    "mc2.blockspace.title": "The Block Space Market Thesis",
    "mc2.blockspace.desc": "Block space on the Bitcoin blockchain is finite (fixed supply). As adoption grows, demand exceeds supply, creating a block space market.",
    "mc2.blockspace.quote": "\"We knew that in the future, demand would exceed supply and this market would take off... the mempool would become a great market for Bitcoin block space.\"",
    
    "mc2.growth.title": "Growth and Adoption",
    "mc2.growth.desc": "The project evolved from a niche tool to critical infrastructure. Integrations with Umbrel, Start9, RaspiBlitz, Cash App, BitKey, Kraken and Gemini.",
    
    "mc2.accelerator.title": "The Accelerator: The Uber of Mining",
    "mc2.accelerator.desc": "The recurring problem of users contacting Wiz to \"unstick\" transactions led to the creation of the Mempool Accelerator. Mempool acts as an intermediary between the user and mining pools.",
    "mc2.accelerator.quote": "\"I realized I needed to become the Uber of Bitcoin mining... You pay Uber, not the driver directly.\"",
    
    "mc2.phases.title": "Evolution of Transaction Selection",
    "mc2.phases.desc": "Wiz describes four historical phases in Bitcoin mining:",
    
    "mc2.elsalvador.title": "Mempool in El Salvador",
    "mc2.elsalvador.desc": "Specific announcements about operations in the country: infrastructure at Data Trust, incorporation of Mempool Holdings, hiring CUBO+ graduates and certificate integration.",
    
    "mc2.qa.title": "Questions & Answers",
    
    "mc2.resources.title": "Resources & Closing",
    "mc2.resources.desc": "Wiz reaffirms Mempool.space's commitment to operating from El Salvador and supporting global adoption.",
    
    // Q&A
    "mc2.qa1.q": "How do they technically accelerate transactions?",
    "mc2.qa1.a": "Through direct partnerships with mining pools. Pools modify their selection algorithms to include transactions that have paid the external fee (out-of-band), visualized as \"purple transactions\" on Mempool.space.",
    
    "mc2.qa2.q": "Does the user pay extra? Who collects?",
    "mc2.qa2.a": "The user pays Mempool.space. Mempool compensates the mining pool for the occupied space (opportunity cost) and keeps a commission. For enterprises there's a post-mining model based on the fair market price of that specific block.",
    
    "mc2.qa3.q": "How will the market evolve when the block subsidy approaches zero?",
    "mc2.qa3.a": "Transaction fees will increase to sustain the security budget. Transacting on-chain will be extremely expensive. Small UTXOs will become \"dust\" because it will cost more to move them than they're worth.",
    
    // Quiz
    "mc2.quiz1.q": "What best describes the Mempool Accelerator business model?",
    "mc2.quiz1.a": "Mempool acts as an intermediary (Uber model) between users and mining pools. The user pays Mempool, which relays the request to pools representing over 85% of global hashrate.",
    "mc2.quiz1.opt_b": "Mempool acts as intermediary (Uber model) between users and mining pools, covering over 85% of global hashrate.",
    
    "mc2.quiz2.q": "What will happen when Bitcoin's block subsidy approaches zero?",
    "mc2.quiz2.a": "Transaction fees must replace the subsidy to maintain the network's security budget. Transacting on the base layer will be very expensive, pushing users toward secondary layers (Lightning, Liquid).",
    "mc2.quiz2.opt_b": "Fees must replace the subsidy to maintain security; the base layer will be very expensive.",
    
    // Accelerator UI
    "mc2.acc.title": "Mempool Accelerator",
    "mc2.acc.congestion": "Network Congestion",
    "mc2.acc.yourTx": "Your Transaction",
    "mc2.acc.status": "Status",
    "mc2.acc.pending": "Pending",
    "mc2.acc.waitTime": "> 24 hours",
    "mc2.acc.btn": "Accelerate (Out-of-Band)",
    "mc2.acc.broadcasting": "Broadcasting...",
    "mc2.acc.accelerated": "Accelerated!",
    "mc2.acc.confirmed": "Confirmed (Next Block)",
    "mc2.acc.confirmTime": "~10 min",
    "mc2.acc.reset": "Reset",
    "mc2.acc.inBand": "In-Band Fees",
    "mc2.acc.outOfBand": "Out-of-Band Fees",
    "mc2.acc.inBandDesc": "Standard fee market (sats/vB)",
    "mc2.acc.outOfBandDesc": "Direct payment to Mempool → mining pools",
    
    // Phases
    "mc2.phase1": "Zero Fees",
    "mc2.phase1.desc": "Early days, Bitcoin had no value. Transactions were sent for free.",
    "mc2.phase2": "Priority / Age",
    "mc2.phase2.desc": "Mix of free and paid transactions, prioritizing coin \"age\" (Bitcoin days lost).",
    "mc2.phase3": "In-Band Fees",
    "mc2.phase3.desc": "Pure fee market within the transaction (sats/vbyte).",
    "mc2.phase4": "Hybrid (Current)",
    "mc2.phase4.desc": "In-Band Fees + Out-of-Band Fees (external payments for acceleration).",
    
    // FlashCards
    "mc2.fc.blockspace.front": "What is the Block Space Market?",
    "mc2.fc.blockspace.back": "Block space on the Bitcoin blockchain is finite. As adoption grows, demand exceeds supply, creating a competitive market where users bid to include their transactions in the next block.",
    
    "mc2.fc.outofband.front": "What are Out-of-Band fees?",
    "mc2.fc.outofband.back": "Payments made outside the Bitcoin transaction, directly to an intermediary (like Mempool) that coordinates with mining pools to prioritize the transaction. This is Phase 4 of the evolution of transaction selection.",
    
    "mc2.fc.multilayer.front": "What is the Multi-Layer Ecosystem?",
    "mc2.fc.multilayer.back": "Bitcoin as the base layer (L1) with secondary layers (L2) like Lightning Network and Liquid that enable faster and cheaper transactions, reserving the main chain for high-value settlements.",
  },
};
