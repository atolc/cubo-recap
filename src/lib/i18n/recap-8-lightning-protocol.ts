// ═══════════════════════════════════════════════════════════════════════════
// 📚 RECAP #8: Protocolo Lightning (8-lightning-protocol)
// ═══════════════════════════════════════════════════════════════════════════

export const recap8Translations = {
  es: {
    // Metadata
    "mc8.title": "Protocolo Lightning",
    "mc8.date": "3 Marzo 2025",
    "mc8.description": "Escalabilidad de Bitcoin, Lightning como segunda capa, canales de pago, HTLCs, onion routing, liquidez, Taproot Assets, L402s.",
    "mc8.imageAlt": "Nodos y canales de pago de Lightning Network muestran una transacción enrutada entre usuarios.",
    "mc8.subtitle": "Clase magistral sobre Lightning Network: canales de pago, enrutamiento atómico, gestión de liquidez, y tecnologías emergentes como Taproot Assets y L402s.",
    "mc8.lecture": "Plan B Program — Clase 8",
    "mc8.speaker": "Ponente invitado",
    "mc8.location": "Clases Magistrales",

    "mc8.summary": "Bitcoin onchain escala a ~7 TPS. Lightning Network es la segunda capa que permite pagos instantáneos y de bajo costo. Un canal es una cuenta multifirma 2-de-2: los fondos solo salen con acuerdo de ambos. El enrutamiento usa HTLCs (Hash Time Locked Contracts) para pagos atómicos multihop. Onion routing protege la privacidad: cada nodo solo ve su capa. La liquidez es el mayor reto UX: submarine swaps (Loop) y splicing ayudan. Tecnologías emergentes: ARC, Taproot Assets, L402 para pagos API.",

    "mc8.card.scalability.title": "Problema de Escalabilidad",
    "mc8.card.scalability.desc": "~7 TPS onchain. Lightning como capa 2. Conocimiento local vs. global.",
    "mc8.card.channels.title": "Canales de Pago",
    "mc8.card.channels.desc": "2-de-2 multisig, apertura, estados, prevención de fraude.",
    "mc8.card.routing.title": "HTLCs y Enrutamiento",
    "mc8.card.routing.desc": "Enrutamiento multihop. Hash Time Locked Contracts. Atomicidad.",
    "mc8.card.liquidity.title": "Liquidez y Onion Routing",
    "mc8.card.liquidity.desc": "Inbound vs outbound. Gossip. Submarine swaps. Privacidad en capas.",
    "mc8.card.advanced.title": "ARC, Taproot Assets, L402",
    "mc8.card.advanced.desc": "UTXO compartido, stablecoins en Lightning, pagos API.",
    "mc8.card.resources.title": "Recursos",
    "mc8.card.resources.desc": "Documentación y lecturas recomendadas.",

    // Tabs
    "mc8.tab.scalability": "Escalabilidad",
    "mc8.tab.channels": "Canales de Pago",
    "mc8.tab.routing": "Enrutamiento & Liquidez",
    "mc8.tab.advanced": "Avanzado",

    // ── TAB 1: ESCALABILIDAD ──

    "mc8.intro.title": "El Problema de Escalabilidad",
    "mc8.intro.desc": "Todo el mundo compite por espacio en la blockchain, un recurso escaso y valioso. Las comisiones se disparan y los tiempos de espera se alargan. Todo el mundo necesita saber de todo.",
    "mc8.intro.tps": "Bitcoin onchain: ~7 TPS. Visa: ~16.000 TPS. No todo el mundo puede comprar su taza de té con Bitcoin onchain.",

    "mc8.layers.title": "Lightning como Segunda Capa",
    "mc8.layers.desc": "Bitcoin escala en capas, como Internet. La segunda capa crea conocimiento local: cuando compras una copa de vino, solo un puñado de personas necesita saberlo.",
    "mc8.layers.scale": "Cuantos más nodos, más canales y más liquidez, mejor funciona Lightning. Es lo contrario a onchain: más uso = más rápido y barato.",
    "mc8.layers.2026": "2026: la capacidad de Lightning muestra estabilidad estructural; está desacoplada de los ciclos de precio de Bitcoin.",

    "mc8.fc.layers.front": "¿L1 vs L2 en Bitcoin?",
    "mc8.fc.layers.back": "L1 (onchain): todos verifican todo. L2 (Lightning): conocimiento local, solo los participantes del canal. Más uso L2 = más rápido y barato.",

    // Quiz tab 1
    "mc8.quiz1.q": "¿Por qué Lightning escala mejor con más usuarios que Bitcoin onchain?",
    "mc8.quiz1.a": "Cuantos más nodos y canales, más liquidez y rutas. Más uso = más rápido y barato. Onchain: más uso = más caro y lento.",

    // ── TAB 2: CANALES DE PAGO ──

    "mc8.channel.open.title": "Apertura de un Canal",
    "mc8.channel.open.desc": "Un canal es como una cuenta de depósito en garantía conjunta (escrow). Multifirma 2-de-2: los fondos solo salen si ambos están de acuerdo.",
    "mc8.channel.refund": "Transacción de reembolso: antes de confirmar la financiación, ambos firman que Alicia puede recuperar sus fondos en cualquier momento. Sin rehenes.",

    "mc8.channel.state.title": "Actualización del Estado",
    "mc8.channel.state.desc": "Alicia y Bob firman transacciones que reflejan el nuevo saldo. Si alguien cierra el canal, transmite la última transacción a la blockchain y recibe sus fondos.",

    "mc8.channel.security.title": "Prevención de Trampas",
    "mc8.channel.security.desc": "Si Alicia intenta transmitir un estado antiguo, hay un time lock que la obliga a esperar. Bob puede hacer una transacción de justicia y quedarse con todos los fondos como penalización.",
    "mc8.channel.security.race": "Si ambos trampean: carrera en el mempool. Los mineros eligen la comisión más alta. Desincentiva el intento.",

    // FlashCards tab 2
    "mc8.fc.channel.front": "¿Qué es un canal de Lightning?",
    "mc8.fc.channel.back": "Cuenta multifirma 2-de-2 (escrow). Los fondos solo salen con acuerdo de ambos. Permite actualizaciones offchain del saldo sin transacciones onchain.",

    // Quiz tab 2
    "mc8.quiz2.q": "¿Qué evita que Alicia pierda sus fondos si Bob es malicioso?",
    "mc8.quiz2.a": "La transacción de reembolso firmada antes de la financiación. Alicia puede recuperar sus fondos unilateralmente en cualquier momento.",

    // ── TAB 3: ENRUTAMIENTO Y LIQUIDEZ ──

    "mc8.routing.title": "Enrutamiento a través de Terceros",
    "mc8.routing.desc": "Alicia puede pagar a Carolina via Bob: actualiza su canal con Bob (incluye comisión), Bob actualiza su canal con Carolina. Comisiones bajas: solo un pequeño cálculo.",

    "mc8.htlc.title": "HTLC (Hash Time Locked Contract)",
    "mc8.htlc.desc": "Carolina crea un secreto (pre-imagen), lo hashea y lo pone en la factura. El hash se incorpora en los HTLCs a lo largo de la ruta. Cuando recibe el pago, revela la pre-imagen. Se liquida todo atómicamente.",
    "mc8.htlc.atom": "O todos reciben fondos o todos hacen reembolso. Nadie puede ser estafado en el medio.",

    "mc8.onion.title": "Onion Routing (Enrutamiento en Cebolla)",
    "mc8.onion.desc": "La información se empaqueta en capas como muñecas rusas. Cada nodo solo ve su capa: de quién recibió y a quién enviar. No sabe si es el origen o el destino final.",

    "mc8.liquidity.title": "El Problema de la Liquidez",
    "mc8.liquidity.desc": "Si todo el tráfico va de Alicia a Bob, los fondos acaban del lado de Bob. Alicia: liquidez de salida cero. Bob: liquidez de entrada cero.",
    "mc8.liquidity.gossip": "Gossip da el mapa de canales y capacidad total. No el saldo específico (privacidad). El enrutamiento usa probabilidades y reintentos.",

    "mc8.submarine.title": "Submarine Swaps (Loop In/Out)",
    "mc8.submarine.desc": "Envío Lightning a Loop → mueve fondos y restaura liquidez de entrada. Loop te devuelve sats onchain a tu dirección. Operación atómica con HTLCs.",

    "mc8.splicing.title": "Splicing",
    "mc8.splicing.desc": "Cambia la capacidad total del canal añadiendo o quitando fondos onchain. Complejo: cambia el ID del canal y requiere actualizaciones de gossip.",
    "mc8.fc.splicing.front": "¿Qué es splicing?",
    "mc8.fc.splicing.back": "Modificar la capacidad de un canal (añadir o quitar fondos) con una nueva transacción onchain. Cambia el ID del canal.",

    // Quiz liquidity
    "mc8.quiz5.q": "¿Qué problema resuelve un submarine swap (Loop)?",
    "mc8.quiz5.a": "Restaurar liquidez de entrada: envías sats por Lightning para mover fondos al otro lado del canal; Loop te devuelve sats onchain. Restaura capacidad de recibir sin cerrar el canal.",

    // FlashCards tab 3
    "mc8.fc.htlc.front": "¿Qué es un HTLC?",
    "mc8.fc.htlc.back": "Hash Time Locked Contract. Permite reclamar fondos con la pre-imagen del hash, o recuperarlos tras el time lock. Base del enrutamiento atómico en Lightning.",
    "mc8.fc.onion.front": "¿Cómo protege la privacidad el onion routing?",
    "mc8.fc.onion.back": "Cada nodo solo ve su capa: origen inmediato y siguiente salto. No sabe quién es el pagador real ni el destinatario final.",
    "mc8.fc.submarine.front": "¿Qué es un submarine swap?",
    "mc8.fc.submarine.back": "Intercambio atómico Lightning ↔ onchain. Envías por Lightning para mover liquidez; recibes en cadena (o viceversa). Usado para Loop In/Out.",

    // Quiz tab 3
    "mc8.quiz3.q": "¿Por qué el enrutamiento Lightning no conoce el saldo exacto de cada canal?",
    "mc8.quiz3.a": "Por privacidad. Gossip da capacidad total, no saldos. El nodo prueba rutas basándose en probabilidades y reintenta si falla.",

    // ── TAB 4: AVANZADO ──

    "mc8.ux.title": "Experiencia de Usuario en Lightning",
    "mc8.ux.desc": "La mejor tecnología no siempre gana. Hay que abstraer complejidad: HTLCs y liquidez no deben ser visibles para el usuario final.",
    "mc8.ux.challenges": "Onboarding: 'abrir un canal' es una barrera. Errores como 'liquidez de entrada' no tienen sentido. Las mejores carteras hacen submarine swaps automáticos (coste para el operador).",

    "mc8.arc.title": "ARC (Ark)",
    "mc8.arc.desc": "Esquema de UTXO compartido como Lightning, pero con coordinador que gestiona la liquidez. No custodial (salida unilateral posible), pero dependes del coordinador.",
    "mc8.arc.future": "ARC para onboarding + Lightning para uso. La pregunta: ¿factibilidad económica por coste onchain de transacciones complejas?",

    "mc8.taproot.title": "Taproot Assets",
    "mc8.taproot.desc": "Acuñar activos en la blockchain de Bitcoin que se usan en canales Lightning. Caso principal: stablecoins en Lightning.",
    "mc8.taproot.gresham": "Ley de Gresham: el dinero malo expulsa al bueno. Alicia paga dólares y guarda Bitcoin. La stablecoin permite gastar la unidad de menor valor.",
    "mc8.taproot.unit": "Bob necesita unidad de cuenta estable (gastos a corto plazo). La stablecoin satisface a ambos y habilita Lightning como medio de intercambio.",
    "mc8.taproot.v07": "Taproot Assets v0.7 (2025): direcciones estáticas reutilizables, auditoría de suministro para stablecoins, capa de activos 'set-and-forget'. BOLT12: facturas y ofertas estáticas.",

    "mc8.l402.title": "L402s (Autenticación y Pago para APIs)",
    "mc8.l402.desc": "Token al portador que prueba que has pagado por acceso. Combina macaroon (auth atenuable) y pre-imagen de pago Lightning. Ideal para agentes de IA con presupuesto limitado.",
    "mc8.l402.advantages": "Privacidad: sin cuentas. Transferible: un agente puede vender su L402. Atenuable: fecha caducidad, restricciones.",
    "mc8.l402.x42": "L402 = token. X42 = proceso/estándar para negociar pago de API. L402 puede usarse dentro de X42.",

    // FlashCards tab 4
    "mc8.fc.taproot.front": "¿Para qué sirve Taproot Assets en Lightning?",
    "mc8.fc.taproot.back": "Acuñar activos (ej. stablecoins) en Bitcoin y usarlos en canales Lightning. Soluciona Ley de Gresham y necesidad de unidad de cuenta estable.",
    "mc8.fc.l402.front": "¿Qué es un L402?",
    "mc8.fc.l402.back": "Token al portador: macaroon + pre-imagen de pago Lightning. Prueba de pago por acceso a API. Privacidad, transferible, atenuable.",

    // Quiz tab 4
    "mc8.quiz4.q": "¿Por qué una stablecoin en Lightning podría aumentar su adopción?",
    "mc8.quiz4.a": "Ley de Gresham: permite gastar la unidad de cuenta de menor valor. Bob recibe unidad estable. Ambos ganan y usan Lightning.",

    // Q&A
    "mc8.qa.title": "Preguntas y Respuestas",
    "mc8.qa.agent.q": "¿Usarías un agente de IA con dinero real?",
    "mc8.qa.agent.a": "Con presupuesto muy pequeño, del que no importaría perder parte si el agente alucina. Tecnología nueva, hay que ir con cuidado.",

    // Resources
    "mc8.resources.title": "Recursos",
    "mc8.resources.desc": "Blog de Elle Mouton (scripts, HTLCs). docs.lightning.engineering (LND). Lightning Terminal. Aperture (L402s en APIs). Lightning Labs Blog.",
    "mc8.resources.elle": "Blog Elle Mouton: scripts de canales y HTLCs",
    "mc8.resources.docs": "docs.lightning.engineering: stack LND",
    "mc8.resources.terminal": "Lightning Terminal: gestión de nodos",
    "mc8.resources.aperture": "Aperture: L402s en tus APIs",
  },
  en: {
    // Metadata
    "mc8.title": "Lightning Protocol",
    "mc8.date": "March 3, 2025",
    "mc8.description": "Bitcoin scalability, Lightning as second layer, payment channels, HTLCs, onion routing, liquidity, Taproot Assets, L402s.",
    "mc8.imageAlt": "Lightning Network nodes and payment channels showing a routed transaction between users.",
    "mc8.subtitle": "Masterclass on Lightning Network: payment channels, atomic routing, liquidity management, and emerging tech like Taproot Assets and L402s.",
    "mc8.lecture": "Plan B Program — Lecture 8",
    "mc8.speaker": "Guest speaker",
    "mc8.location": "Masterclasses",

    "mc8.summary": "Bitcoin onchain scales to ~7 TPS. Lightning Network is the second layer enabling instant, low-cost payments. A channel is a 2-of-2 multisig account: funds only leave with mutual agreement. Routing uses HTLCs (Hash Time Locked Contracts) for atomic multihop payments. Onion routing protects privacy: each node only sees its layer. Liquidity is the biggest UX challenge: submarine swaps (Loop) and splicing help. Emerging tech: ARC, Taproot Assets, L402 for API payments.",

    "mc8.card.scalability.title": "Scalability Problem",
    "mc8.card.scalability.desc": "~7 TPS onchain. Lightning as layer 2. Local vs global knowledge.",
    "mc8.card.channels.title": "Payment Channels",
    "mc8.card.channels.desc": "2-of-2 multisig, opening, states, fraud prevention.",
    "mc8.card.routing.title": "HTLCs and Routing",
    "mc8.card.routing.desc": "Multihop routing. Hash Time Locked Contracts. Atomicity.",
    "mc8.card.liquidity.title": "Liquidity and Onion Routing",
    "mc8.card.liquidity.desc": "Inbound vs outbound. Gossip. Submarine swaps. Privacy in layers.",
    "mc8.card.advanced.title": "ARC, Taproot Assets, L402",
    "mc8.card.advanced.desc": "Shared UTXO, stablecoins on Lightning, API payments.",
    "mc8.card.resources.title": "Resources",
    "mc8.card.resources.desc": "Documentation and recommended readings.",

    // Tabs
    "mc8.tab.scalability": "Scalability",
    "mc8.tab.channels": "Payment Channels",
    "mc8.tab.routing": "Routing & Liquidity",
    "mc8.tab.advanced": "Advanced",

    // ── TAB 1: SCALABILITY ──

    "mc8.intro.title": "The Scalability Problem",
    "mc8.intro.desc": "Everyone competes for blockchain space, a scarce and valuable resource. Fees spike and wait times grow. Everyone needs to know everything.",
    "mc8.intro.tps": "Bitcoin onchain: ~7 TPS. Visa: ~16,000 TPS. Not everyone can buy their cup of tea with Bitcoin onchain.",

    "mc8.layers.title": "Lightning as Second Layer",
    "mc8.layers.desc": "Bitcoin scales in layers, like the internet. The second layer creates local knowledge: when you buy a glass of wine, only a handful of people need to know.",
    "mc8.layers.scale": "More nodes, channels, and liquidity = better Lightning. Opposite of onchain: more usage = faster and cheaper.",
    "mc8.layers.2026": "2026: Lightning capacity shows structural stability; decoupled from Bitcoin price cycles.",

    "mc8.fc.layers.front": "L1 vs L2 in Bitcoin?",
    "mc8.fc.layers.back": "L1 (onchain): everyone verifies everything. L2 (Lightning): local knowledge, only channel participants. More L2 usage = faster and cheaper.",

    // Quiz tab 1
    "mc8.quiz1.q": "Why does Lightning scale better with more users than Bitcoin onchain?",
    "mc8.quiz1.a": "More nodes and channels = more liquidity and routes. More usage = faster and cheaper. Onchain: more usage = more expensive and slower.",

    // ── TAB 2: PAYMENT CHANNELS ──

    "mc8.channel.open.title": "Opening a Channel",
    "mc8.channel.open.desc": "A channel is like a joint escrow account. 2-of-2 multisig: funds only leave with both parties' agreement.",
    "mc8.channel.refund": "Refund transaction: before funding confirms, both sign that Alice can recover her funds anytime. No hostages.",

    "mc8.channel.state.title": "State Updates",
    "mc8.channel.state.desc": "Alice and Bob sign transactions reflecting the new balance. If someone closes the channel, they broadcast the latest transaction to the blockchain and receive their funds.",

    "mc8.channel.security.title": "Cheat Prevention",
    "mc8.channel.security.desc": "If Alice tries to broadcast an old state, a time lock forces her to wait. Bob can do a justice transaction and take all funds as penalty.",
    "mc8.channel.security.race": "If both cheat: race in the mempool. Miners pick higher fee. Disincentivizes attempt.",

    // FlashCards tab 2
    "mc8.fc.channel.front": "What is a Lightning channel?",
    "mc8.fc.channel.back": "2-of-2 multisig account (escrow). Funds only leave with both parties' agreement. Allows offchain balance updates without onchain transactions.",

    // Quiz tab 2
    "mc8.quiz2.q": "What prevents Alice from losing her funds if Bob is malicious?",
    "mc8.quiz2.a": "The refund transaction signed before funding. Alice can unilaterally recover her funds at any time.",

    // ── TAB 3: ROUTING AND LIQUIDITY ──

    "mc8.routing.title": "Routing Through Third Parties",
    "mc8.routing.desc": "Alice can pay Carol via Bob: updates her channel with Bob (includes fee), Bob updates his channel with Carol. Low fees: just a small computation.",

    "mc8.htlc.title": "HTLC (Hash Time Locked Contract)",
    "mc8.htlc.desc": "Carol creates a secret (preimage), hashes it and puts it in the invoice. The hash is embedded in HTLCs along the route. When she receives the payment, she reveals the preimage. Everything settles atomically.",
    "mc8.htlc.atom": "Either everyone receives funds or everyone gets a refund. No one can be cheated in the middle.",

    "mc8.onion.title": "Onion Routing",
    "mc8.onion.desc": "Information is packed in layers like Russian dolls. Each node only sees its layer: from whom it received and to whom to send. Doesn't know if it's the origin or final destination.",

    "mc8.liquidity.title": "The Liquidity Problem",
    "mc8.liquidity.desc": "If all traffic goes from Alice to Bob, funds end up on Bob's side. Alice: zero outbound liquidity. Bob: zero inbound liquidity.",
    "mc8.liquidity.gossip": "Gossip gives the channel map and total capacity. Not specific balance (privacy). Routing uses probabilities and retries.",

    "mc8.submarine.title": "Submarine Swaps (Loop In/Out)",
    "mc8.submarine.desc": "Lightning send to Loop → moves funds and restores inbound liquidity. Loop returns sats onchain to your address. Atomic operation with HTLCs.",

    "mc8.splicing.title": "Splicing",
    "mc8.splicing.desc": "Change total channel capacity by adding or removing funds onchain. Complex: changes channel ID and requires gossip updates.",
    "mc8.fc.splicing.front": "What is splicing?",
    "mc8.fc.splicing.back": "Modify channel capacity (add or remove funds) with a new onchain transaction. Changes the channel ID.",

    // Quiz liquidity
    "mc8.quiz5.q": "What problem does a submarine swap (Loop) solve?",
    "mc8.quiz5.a": "Restore inbound liquidity: send sats via Lightning to move funds to the other side of the channel; Loop returns sats onchain. Restores receive capacity without closing the channel.",

    // FlashCards tab 3
    "mc8.fc.htlc.front": "What is an HTLC?",
    "mc8.fc.htlc.back": "Hash Time Locked Contract. Allows claiming funds with the hash's preimage, or recovering them after the time lock. Foundation of atomic routing in Lightning.",
    "mc8.fc.onion.front": "How does onion routing protect privacy?",
    "mc8.fc.onion.back": "Each node only sees its layer: immediate origin and next hop. Doesn't know who the real payer or final recipient is.",
    "mc8.fc.submarine.front": "What is a submarine swap?",
    "mc8.fc.submarine.back": "Atomic Lightning ↔ onchain exchange. Send via Lightning to move liquidity; receive on-chain (or vice versa). Used for Loop In/Out.",

    // Quiz tab 3
    "mc8.quiz3.q": "Why doesn't Lightning routing know the exact balance of each channel?",
    "mc8.quiz3.a": "For privacy. Gossip gives total capacity, not balances. The node tries routes based on probabilities and retries if it fails.",

    // ── TAB 4: ADVANCED ──

    "mc8.ux.title": "User Experience in Lightning",
    "mc8.ux.desc": "Best technology doesn't always win. We must abstract complexity: HTLCs and liquidity should not be visible to the end user.",
    "mc8.ux.challenges": "Onboarding: 'opening a channel' is a barrier. Errors like 'inbound liquidity' make no sense. Best wallets do submarine swaps automatically (cost to operator).",

    "mc8.arc.title": "ARC (Ark)",
    "mc8.arc.desc": "Shared UTXO scheme like Lightning, but with coordinator managing liquidity. Non-custodial (unilateral exit possible), but you depend on the coordinator.",
    "mc8.arc.future": "ARC for onboarding + Lightning for usage. Question: economic feasibility due to onchain cost of complex transactions?",

    "mc8.taproot.title": "Taproot Assets",
    "mc8.taproot.desc": "Mint assets on the Bitcoin blockchain for use in Lightning channels. Main case: stablecoins on Lightning.",
    "mc8.taproot.gresham": "Gresham's Law: bad money drives out good. Alice pays dollars and hoards Bitcoin. Stablecoin lets her spend the lower-value unit.",
    "mc8.taproot.unit": "Bob needs a stable unit of account (short-term expenses). The stablecoin satisfies both and enables Lightning as medium of exchange.",
    "mc8.taproot.v07": "Taproot Assets v0.7 (2025): static reusable addresses, supply auditing for stablecoins, 'set-and-forget' asset layer. BOLT12: static invoices and offers.",

    "mc8.l402.title": "L402s (Authentication and Payment for APIs)",
    "mc8.l402.desc": "Bearer token proving you paid for access. Combines macaroon (attenuatable auth) and Lightning payment preimage. Ideal for AI agents with limited budget.",
    "mc8.l402.advantages": "Privacy: no accounts. Transferable: an agent can sell its L402. Attenuable: expiry date, restrictions.",
    "mc8.l402.x42": "L402 = token. X42 = process/standard for API payment negotiation. L402 can be used within X42.",

    // FlashCards tab 4
    "mc8.fc.taproot.front": "What is Taproot Assets for in Lightning?",
    "mc8.fc.taproot.back": "Mint assets (e.g. stablecoins) on Bitcoin and use them in Lightning channels. Solves Gresham's Law and need for stable unit of account.",
    "mc8.fc.l402.front": "What is an L402?",
    "mc8.fc.l402.back": "Bearer token: macaroon + Lightning payment preimage. Proof of payment for API access. Privacy, transferable, attenuatable.",

    // Quiz tab 4
    "mc8.quiz4.q": "Why might a stablecoin on Lightning increase adoption?",
    "mc8.quiz4.a": "Gresham's Law: spend the lower-value unit of account. Bob receives stable unit. Both win and use Lightning.",

    // Q&A
    "mc8.qa.title": "Questions and Answers",
    "mc8.qa.agent.q": "Would you use an AI agent with real money?",
    "mc8.qa.agent.a": "With a very small budget, of which I wouldn't mind losing part if the agent hallucinates. New technology, proceed with caution.",

    // Resources
    "mc8.resources.title": "Resources",
    "mc8.resources.desc": "Elle Mouton blog (scripts, HTLCs). docs.lightning.engineering (LND). Lightning Terminal. Aperture (L402s in APIs). Lightning Labs Blog.",
    "mc8.resources.elle": "Elle Mouton blog: channel scripts and HTLCs",
    "mc8.resources.docs": "docs.lightning.engineering: LND stack",
    "mc8.resources.terminal": "Lightning Terminal: node management",
    "mc8.resources.aperture": "Aperture: L402s in your APIs",
  },
};
