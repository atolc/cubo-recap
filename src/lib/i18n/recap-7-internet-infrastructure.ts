// ═══════════════════════════════════════════════════════════════════════════
// 📚 RECAP #7: Infraestructura de Internet (7-internet-infrastructure)
// ═══════════════════════════════════════════════════════════════════════════

export const recap7Translations = {
  es: {
    // Metadata
    "mc7.title": "Infraestructura de Internet",
    "mc7.date": "26 Junio 2025",
    "mc7.description": "Orígenes de internet, fundamentos de redes, BGP, confianza y seguridad, cables submarinos vs satélites, cómo convertirse en parte de internet.",
    "mc7.imageAlt": "Cable submarino de fibra óptica conectado a centros de datos y redes de Internet globales.",
    "mc7.subtitle": "Clase magistral sobre la infraestructura que hace posible internet: ARPANET, redes de paquetes, BGP, y por qué un desarrollador de Bitcoin debería preocuparse.",
    "mc7.lecture": "Plan B Program — Clase 7",
    "mc7.speaker": "Ponente: Michelle (KTO Miner, Cofundadora Nodel)",
    "mc7.location": "Clases Magistrales",

    "mc7.summary": "Internet no es un solo sistema centralizado: son más de 100.000 redes independientes sin autoridad central. Para entender Bitcoin — y sus riesgos a nivel de red — hay que entender la infraestructura subyacente: ARPANET, TCP/IP, conmutación de paquetes, cables submarinos vs. satélites, BGP como protocolo de enrutamiento global, y por qué incidentes como el secuestro de MyEtherWallet o el error de Telecom Malaysia importan. Esta clase recorre orígenes, fundamentos, BGP en profundidad, confianza y defensas (RPKI, MANRS), y cómo implementar tu propia presencia en internet.",

    "mc7.card.origins.title": "Orígenes de Internet",
    "mc7.card.origins.desc": "Por qué importa. ARPANET, TCP/IP. Circuitos vs. paquetes. Cables vs. satélites.",
    "mc7.card.fundamentals.title": "Fundamentos de Red",
    "mc7.card.fundamentals.desc": "FAI, peering, tránsito. Hub, switch, router. ASN y RIRs.",
    "mc7.card.bgp.title": "BGP en Profundidad",
    "mc7.card.bgp.desc": "RIB vs FIB. AS Path, Local Preference. Tránsito vs peering.",
    "mc7.card.security.title": "Seguridad y Confianza",
    "mc7.card.security.desc": "Incidentes reales. RPKI. MANRS. Defensas contra secuestro BGP.",
    "mc7.card.implementation.title": "Implementación Práctica",
    "mc7.card.implementation.desc": "Obtener ASN e IPs. RIRs. Autoalojarse. Anycast.",
    "mc7.card.resources.title": "Recursos",
    "mc7.card.resources.desc": "Enlaces, documentación y lecturas recomendadas.",

    // Tabs
    "mc7.tab.origins": "Orígenes",
    "mc7.tab.fundamentals": "Fundamentos",
    "mc7.tab.bgp": "BGP",
    "mc7.tab.security": "Seguridad & Implementación",

    // ── TAB 1: ORÍGENES ──

    "mc7.intro.title": "Introducción: Michelle y la Infraestructura",
    "mc7.intro.desc": "Michelle es cofundadora y CTO de Nodel (nodós completos Bitcoin desde 2017), dirige Host4Coins (VPS anónimo pagado con Bitcoin/Lightning) y Precision Labs (consultoría en infraestructura: servidores, redes, ciberseguridad, sistemas espaciales).",
    "mc7.intro.outline": "Esquema: Orígenes, Fundamentos de redes, Inmersión BGP, Confianza y seguridad, Implementación.",

    "mc7.why.title": "¿Por Qué Preocuparse por Internet?",
    "mc7.why.desc": "Para entender completamente Bitcoin hay que entender los sistemas subyacentes: internet y todo lo que funciona encima. Los ataques y errores a nivel de red son reales y ocurren todo el tiempo.",
    "mc7.why.examples": "Ejemplos: secuestro MyEtherWallet 2018, error Telecom Malaysia, Pakistan Telecom derribó YouTube globalmente.",
    "mc7.why.decentralized": "Internet es una red de más de 100.000 redes independientes. No hay autoridad central. La infraestructura está descentralizada; nuestro uso de ella no lo está.",

    "mc7.arpanet.title": "Historia de ARPANET e Internet",
    "mc7.arpanet.desc": "ARPANET fue una red conjunta de investigación y militar del gobierno de EE. UU. en los años 70. 56k era un enlace backbone entonces.",
    "mc7.arpanet.milestones": "1984: MILNET se separa. 1983: TCP/IP estándar. 1986: NSFNet 56k. 1988: T1 (1.5 Mbps). 1995: BGP4 — no ha cambiado desde entonces.",

    "mc7.circuit.title": "Red de Circuitos",
    "mc7.circuit.desc": "Cada parte del número conecta el circuito. Se reserva durante toda la comunicación. Si un salto se rompe, toda la comunicación termina.",

    "mc7.packet.title": "Red de Paquetes (Internet)",
    "mc7.packet.desc": "La decisión se toma para cada paquete. Cada paquete puede seguir una ruta diferente. Los recursos se reservan salto por salto. Si un paquete se pierde, puede retransmitirse por otra ruta.",
    "mc7.packet.nuclear": "Se diseñó así porque EE. UU. quería una red que sobreviviera a una explosión nuclear: reenrutar alrededor del ataque.",

    "mc7.cables.title": "Cables Submarinos vs. Satélites",
    "mc7.cables.desc": "Las comunicaciones de larga distancia son principalmente por cable desde 1858. En 2024 hay ~550 cables submarinos, 1.4 millones de km.",
    "mc7.cables.capacity": "Cable: cientos a miles de TB/s. Satélite: escala de Gb/s. RTT transatlántico: cable 55-75ms, satélite 600-800ms.",

    "mc7.starlink.title": "¿Qué es Starlink?",
    "mc7.starlink.desc": "Starlink no es parte del backbone. Es un proveedor de acceso (FAI), como tu móvil o ISP de casa. El backbone termina en la estación terrestre.",
    "mc7.starlink.blockstream": "Blockstream Satellite alquila capacidad en satélites de telecomunicaciones para transmitir la cadena de bloques de Bitcoin.",

    // Quiz tab 1
    "mc7.quiz1.q": "¿Por qué internet usa conmutación de paquetes en lugar de circuitos?",
    "mc7.quiz1.a": "Se diseñó para sobrevivir a ataques que destruyeran partes de la red. Los paquetes pueden reenrutarse alrededor de la destrucción; un circuito reservado se rompería por completo.",

    // FlashCards tab 1
    "mc7.fc.circuit.front": "¿Qué es una red de circuitos?",
    "mc7.fc.circuit.back": "Reserva el circuito completo durante toda la comunicación. Si un salto se rompe, la comunicación termina. Ejemplo: antiguo sistema telefónico.",
    "mc7.fc.packet.front": "¿Qué es una red de paquetes?",
    "mc7.fc.packet.back": "Cada paquete puede tomar una ruta diferente. Decisión salto por salto. Paquetes perdidos se retransmiten. Internet funciona así.",

    // ── TAB 2: FUNDAMENTOS ──

    "mc7.vocab.title": "Vocabulario de Proveedores",
    "mc7.vocab.fai": "FAI (Fournisseur d'Accès à Internet): proveedor de acceso punto a punto a internet. Starlink, tu ISP, móvil: todos son FAI.",
    "mc7.vocab.peering": "Peering: conexión entre dos ASNs.",
    "mc7.vocab.transit": "Tránsito: peering que proporciona vista completa de internet.",
    "mc7.vocab.tier1": "Tier 1: red que ve todo internet solo por peerings. Menos de 10 en el mundo.",
    "mc7.vocab.tier2": "Tier 2: compran algo de Tier 1 para ver el resto.",
    "mc7.vocab.ixp": "IXP: Puntos de Intercambio donde los ISPs se conectan entre sí.",

    "mc7.devices.title": "Dispositivos de Red",
    "mc7.devices.hub": "Hub: envía paquetes a todos los puertos. Ya no existe.",
    "mc7.devices.switch": "Switch: hub inteligente capa 2. Usa tabla MAC, envía solo al puerto destino.",
    "mc7.devices.router": "Router: capa 3. Mira IP destino, tabla de enrutamiento, siguiente salto.",

    "mc7.routing.title": "Tablas de Enrutamiento",
    "mc7.routing.direct": "Directamente conectada: red física del router.",
    "mc7.routing.static": "Ruta estática: configuración manual.",
    "mc7.routing.default": "Ruta por defecto: 0.0.0.0/0 = todo lo demás (internet).",
    "mc7.routing.dynamic": "Protocolos dinámicos: IGP (RIP, OSPF, IS-IS), EGP (solo BGP).",

    "mc7.asn.title": "Sistemas Autónomos y ASN",
    "mc7.asn.desc": "AS = organización definida por un número. ASN = ID de tu red. Un AS debe ser continuo: todos los routers interconectados. ASN = ISP = participante en internet global.",
    "mc7.asn.rir": "RIRs: RIPE (Europa), ARIN (América del Norte), APNIC (Asia-Pacífico), LACNIC (Latinoamérica), AFRINIC (África).",
    "mc7.asn.ipv4": "IPv4: mínimo /24 anunciable. Lista de espera o mercado secundario (€8k-15k).",
    "mc7.asn.ipv6": "IPv6: mayormente gratis. Mínimo /48. Hay más IPs que átomos en el universo.",

    // Quiz tab 2
    "mc7.quiz2.q": "¿Qué es un ASN (Autonomous System Number)?",
    "mc7.quiz2.a": "El identificador de tu red en internet global. Un ASN = un ISP = un participante. Todos los routers del AS deben estar interconectados físicamente.",

    // FlashCards tab 2
    "mc7.fc.peering.front": "¿Qué es peering?",
    "mc7.fc.peering.back": "Conexión entre dos ASNs. Normalmente gratuito. Te anuncias a ti mismo y clientes, no todo internet.",
    "mc7.fc.transit.front": "¿Qué es tránsito?",
    "mc7.fc.transit.back": "Peering de pago que te da vista completa de internet (1M+ rutas). Pagas por capacidad del enlace, no por tráfico.",
    "mc7.fc.asn.front": "¿Qué es un AS (Sistema Autónomo)?",
    "mc7.fc.asn.back": "Organización o parte definida por un número. Debe ser pieza continua. ASN = un participante en internet global.",

    // ── TAB 3: BGP ──

    "mc7.bgp.title": "Conceptos Básicos de BGP",
    "mc7.bgp.desc": "BGP solo hace una cosa: dice a tu red asociada 'Sé cómo llegar a ese destino'. Puerto TCP 179. RFC 1771 (1995), RFC 4271.",
    "mc7.bgp.rib": "RIB: tabla completa en software. Múltiples rutas por subred.",
    "mc7.bgp.fib": "FIB: mejor ruta en kernel/hardware para reenvío real.",

    "mc7.aspath.title": "AS Path y Selección de Ruta",
    "mc7.aspath.desc": "AS Path: Sistemas Autónomos que atraviesas (no routers como traceroute).",
    "mc7.aspath.rules": "Reglas: 1) Local Preference (más alto gana). 2) Shortest AS Path. 3) Más específico gana (/24 > /22).",

    "mc7.traffic.title": "Control de Tráfico",
    "mc7.traffic.egress": "Salida: fácil de controlar. Eliges dónde enviar.",
    "mc7.traffic.ingress": "Entrada: muy difícil. Anunciar rutas más específicas es la forma de influir.",

    "mc7.economics.title": "Tránsito vs. Peering",
    "mc7.economics.transit": "Tránsito: de pago, 1M+ rutas. Pagas por capacidad, no por GB.",
    "mc7.economics.peering": "Peering: normalmente gratuito. Solo te anuncias. Tarifa plana por puerto en IXP posible.",

    // Quiz tab 3
    "mc7.quiz3.q": "¿Cuál es la diferencia entre RIB y FIB en BGP?",
    "mc7.quiz3.a": "RIB (Routing Information Base) contiene la tabla completa con múltiples rutas por subred. FIB (Forwarding Information Base) tiene solo la mejor ruta usada para reenviar paquetes reales.",

    // FlashCards tab 3
    "mc7.fc.bgp.front": "¿Qué hace BGP?",
    "mc7.fc.bgp.back": "Protocolo de enrutamiento que dice 'Sé cómo llegar a ese destino'. Puerto TCP 179. No ha cambiado desde 1995.",
    "mc7.fc.aspath.front": "¿Qué es el AS Path?",
    "mc7.fc.aspath.back": "La secuencia de Sistemas Autónomos que atraviesas para llegar a un destino. Diferente del traceroute (que muestra routers).",

    // ── TAB 4: SEGURIDAD E IMPLEMENTACIÓN ──

    "mc7.trust.title": "El Problema de la Confianza en BGP",
    "mc7.trust.desc": "BGP es 'confía, no verifiques'. Si un peer dice 'puedo alcanzar X', aceptas. Funciona por comunidad pequeña (<10.000 personas gestionan internet), reputación. La mayoría de problemas son errores, no malicia.",

    "mc7.incidents.title": "Incidentes Históricos",
    "mc7.incidents.malaysia": "Telecom Malaysia: anunció 179.000 prefijos por error a Level3. Ralentización global.",
    "mc7.incidents.pakistan": "Pakistan Telecom: intentó bloquear YouTube, propagó ruta globalmente. YouTube caído 2 horas.",
    "mc7.incidents.facebook": "Facebook 2021: mala config BGP, 6h caído. COVID, no había nadie. $6 mil millones pérdida.",
    "mc7.incidents.mew": "MyEtherWallet 2018: actor malicioso anunció IPs de Route 53, redirigió DNS. ~$150k robados. Ataque muy barato.",

    "mc7.defenses.title": "Defensas y Filtrado",
    "mc7.defenses.maxprefix": "Max Prefix: límite de prefijos. Hubiera evitado incidente Malaysia.",
    "mc7.defenses.routeobjects": "Route Objects: enlazan bloque IP a ASN. Anuncios sin objeto deberían rechazarse.",
    "mc7.defenses.bogons": "Listas Bogones: subredes que no deberían existir.",
    "mc7.defenses.bcp38": "BCP 38: anti-suplantación de IP.",

    "mc7.rpki.title": "RPKI y ROA",
    "mc7.rpki.desc": "RPKI: bases de datos con mensajes firmados que certifican qué ASN puede anunciar qué red.",
    "mc7.rpki.states": "Valid: coincide. Invalid: debería rechazarse. Unknown: no hay entrada.",
    "mc7.rpki.deployment": "~50% rutas con firma. ~30% redes verifican. ~15% rechazan inválidas.",
    "mc7.rpki.2026": "2026: >50% rutas con ROAs, ~75% del tráfico hacia rutas firmadas. Sparkle (Tier-1) y otros rechazan prefijos RPKI-inválidos.",
    "mc7.rpki.stealthy": "Riesgo (NDSS 2026): el despliegue parcial de ROV permite 'secuestros BGP sigilosos' en redes legacy no validadas.",

    // Quiz security (RPKI)
    "mc7.quiz4.q": "¿Qué hace RPKI para mejorar la seguridad BGP?",
    "mc7.quiz4.a": "RPKI certifica qué ASN puede anunciar qué bloque IP (ROA). Las redes con ROV verifican y rechazan anuncios inválidos. En 2026, Tier-1 como Sparkle rechazan prefijos inválidos.",

    "mc7.fc.rpki.front": "¿Qué es RPKI?",
    "mc7.fc.rpki.back": "Infraestructura de claves públicas para certificar el origen de rutas. Los ROAs firman qué ASN puede anunciar qué bloque. ROV (Route Origin Validation) rechaza anuncios no autorizados.",

    "mc7.selfhost.title": "Convertirse en Parte de Internet",
    "mc7.selfhost.homelab": "Home Lab: ordenadores, switches, fibra.",
    "mc7.selfhost.datacenter": "Rack en DC: router BGP, clúster, NAS, uplinks redundantes.",
    "mc7.selfhost.steps": "1) ASN + IPv6 (RIR). 2) IPv4. 3) Conectividad. 4) Config router BGP. 5) Conexión out-of-band para gestión.",

    "mc7.anycast.title": "Anycast",
    "mc7.anycast.desc": "Unicast: un bloque, una ubicación. Anycast: mismo bloque en múltiples ubicaciones. Ping desde distintos sitios → servidor más cercano.",
    "mc7.anycast.uses": "Distribución geográfica, resiliencia, absorción DDoS.",

    // Quiz implementation
    "mc7.quiz5.q": "¿Por qué Anycast es útil para servicios como nodos Bitcoin?",
    "mc7.quiz5.a": "Anuncias el mismo bloque en múltiples ubicaciones. El tráfico llega al servidor más cercano: distribución geográfica, resiliencia si una cae, y absorción de DDoS.",

    "mc7.fc.anycast.front": "¿Qué es Anycast?",
    "mc7.fc.anycast.back": "Anunciar el mismo bloque IP en múltiples ubicaciones. Ping desde distintos sitios → servidor más cercano. Usado para DNS, CDN, nodos Bitcoin.",

    "mc7.manrs.title": "MANRS y la Comunidad",
    "mc7.manrs.desc": "MANRS: Mutually Agreed Norms for Routing Security. Lista ISPs con filtrado adecuado. +1000 participantes. NOGs en casi todos los países.",

    "mc7.conclusions.title": "Conclusiones",
    "mc7.conclusions.desc": "Sin punto único de control. Confianza por reputación. Comunidad pequeña de ingenieros. No dejes que te asuste: es benevolente. Una escuela primaria en Suiza tiene su propio AS.",

    // Q&A
    "mc7.qa.title": "Preguntas y Respuestas",
    "mc7.qa.satoshi.q": "¿Podrían agencias rastrear a Satoshi con registros antiguos?",
    "mc7.qa.satoshi.a": "Si se encontrara la IP de la primera transacción y el ISP aún tuviera registros. Ningún país exige guardar registros tanto tiempo. En teoría posible encontrar suscriptor del ISP.",
    "mc7.qa.bgp.q": "¿Por qué la arquitectura no ha cambiado desde 1995?",
    "mc7.qa.bgp.a": "Suficientemente buena. Cambiar BGP = cambiar 100% de routers (cientos de miles, $500k-1M cada uno). No es actualizable por diseño.",
    "mc7.qa.ipv6.q": "¿IPv6 reemplazará IPv4?",
    "mc7.qa.ipv6.a": "Nunca nos desharemos de IPv4. IPv6 tiene adopción en Europa Occidental, pero equipos legacy solo IPv4. IPv6 fue diseñado por académicos, muy complicado, fallos de seguridad por diseño.",
    "mc7.qa.lightning.q": "¿Estado de Lightning Network?",
    "mc7.qa.lightning.a": "El gran desafío es el cálculo de enrutamiento con capacidad de canales. A→B pasando por C con restricciones de capacidad es muy difícil. Necesitamos matemáticos y programadores.",

    // Resources
    "mc7.resources.title": "Recursos",
    "mc7.resources.desc": "MANRS, NOGs locales, RIRs para obtener ASN e IPs. La comunidad de operadores de red es abierta y ayuda.",
  },
  en: {
    // Metadata
    "mc7.title": "Internet Infrastructure",
    "mc7.date": "June 26, 2025",
    "mc7.description": "Origins of the internet, network fundamentals, BGP, trust and security, submarine cables vs satellites, how to become part of the internet.",
    "mc7.imageAlt": "A submarine fiber-optic cable connected to data centers and global Internet networks.",
    "mc7.subtitle": "Masterclass on the infrastructure that makes the internet possible: ARPANET, packet networks, BGP, and why a Bitcoin developer should care.",
    "mc7.lecture": "Plan B Program — Lecture 7",
    "mc7.speaker": "Speaker: Michelle (KTO Miner, Co-founder Nodel)",
    "mc7.location": "Masterclasses",

    "mc7.summary": "The Internet is not a single centralized system: it is over 100,000 independent networks with no central authority. To understand Bitcoin — and its risks at the network level — you need to understand the underlying infrastructure: ARPANET, TCP/IP, packet switching, submarine cables vs. satellites, BGP as the global routing protocol, and why incidents like the MyEtherWallet hijack or Telecom Malaysia's error matter. This lecture covers origins, fundamentals, BGP in depth, trust and defenses (RPKI, MANRS), and how to implement your own presence on the internet.",

    "mc7.card.origins.title": "Origins of the Internet",
    "mc7.card.origins.desc": "Why it matters. ARPANET, TCP/IP. Circuits vs. packets. Cables vs. satellites.",
    "mc7.card.fundamentals.title": "Network Fundamentals",
    "mc7.card.fundamentals.desc": "FAI, peering, transit. Hub, switch, router. ASN and RIRs.",
    "mc7.card.bgp.title": "BGP in Depth",
    "mc7.card.bgp.desc": "RIB vs FIB. AS Path, Local Preference. Transit vs peering.",
    "mc7.card.security.title": "Security and Trust",
    "mc7.card.security.desc": "Real incidents. RPKI. MANRS. Defenses against BGP hijacking.",
    "mc7.card.implementation.title": "Practical Implementation",
    "mc7.card.implementation.desc": "Obtaining ASN and IPs. RIRs. Self-hosting. Anycast.",
    "mc7.card.resources.title": "Resources",
    "mc7.card.resources.desc": "Links, documentation and recommended readings.",

    // Tabs
    "mc7.tab.origins": "Origins",
    "mc7.tab.fundamentals": "Fundamentals",
    "mc7.tab.bgp": "BGP",
    "mc7.tab.security": "Security & Implementation",

    // ── TAB 1: ORIGINS ──

    "mc7.intro.title": "Introduction: Michelle and Infrastructure",
    "mc7.intro.desc": "Michelle is co-founder and CTO of Nodel (full Bitcoin nodes since 2017), runs Host4Coins (anonymous VPS paid with Bitcoin/Lightning) and Precision Labs (consulting on servers, networks, cybersecurity, space systems).",
    "mc7.intro.outline": "Outline: Origins, Network fundamentals, BGP deep dive, Trust and security, Implementation.",

    "mc7.why.title": "Why Care About the Internet?",
    "mc7.why.desc": "To fully understand Bitcoin you must understand the underlying systems: the internet and everything that runs on it. Network-level attacks and errors are real and happen all the time.",
    "mc7.why.examples": "Examples: MyEtherWallet hijacking 2018, Telecom Malaysia error, Pakistan Telecom took down YouTube globally.",
    "mc7.why.decentralized": "The internet is a network of 100,000+ independent networks. No central authority. Infrastructure is decentralized; our use of it is not.",

    "mc7.arpanet.title": "History of ARPANET and Internet",
    "mc7.arpanet.desc": "ARPANET was a joint US government research and military network in the 70s. 56k was a backbone link back then.",
    "mc7.arpanet.milestones": "1984: MILNET splits off. 1983: TCP/IP standard. 1986: NSFNet 56k. 1988: T1 (1.5 Mbps). 1995: BGP4 — unchanged since.",

    "mc7.circuit.title": "Circuit Switching",
    "mc7.circuit.desc": "Each part of the number connects the circuit. Reserved for the entire communication. If a hop breaks, the whole communication ends.",

    "mc7.packet.title": "Packet Switching (Internet)",
    "mc7.packet.desc": "Decision made for each packet. Each packet can take a different route. Resources reserved hop by hop. Lost packets can be retransmitted via another path.",
    "mc7.packet.nuclear": "Designed because the US wanted a network that could survive a nuclear explosion: reroute around the attack.",

    "mc7.cables.title": "Submarine Cables vs Satellites",
    "mc7.cables.desc": "Long-distance communications are mainly by cable since 1858. In 2024 there are ~550 submarine cables, 1.4 million km.",
    "mc7.cables.capacity": "Cable: hundreds to thousands of TB/s. Satellite: Gb/s scale. Transatlantic RTT: cable 55-75ms, satellite 600-800ms.",

    "mc7.starlink.title": "What is Starlink?",
    "mc7.starlink.desc": "Starlink is not part of the backbone. It is an access provider (FAI), like your mobile or home ISP. The backbone ends at the ground station.",
    "mc7.starlink.blockstream": "Blockstream Satellite rents capacity on telecom satellites to broadcast the Bitcoin blockchain.",

    // Quiz tab 1
    "mc7.quiz1.q": "Why does the internet use packet switching instead of circuit switching?",
    "mc7.quiz1.a": "Designed to survive attacks that would destroy parts of the network. Packets can reroute around destruction; a reserved circuit would break entirely.",

    // FlashCards tab 1
    "mc7.fc.circuit.front": "What is circuit switching?",
    "mc7.fc.circuit.back": "Reserves the entire circuit for the full communication. If a hop breaks, communication ends. Example: old telephone system.",
    "mc7.fc.packet.front": "What is packet switching?",
    "mc7.fc.packet.back": "Each packet can take a different route. Decision hop by hop. Lost packets retransmitted. How the internet works.",

    // ── TAB 2: FUNDAMENTALS ──

    "mc7.vocab.title": "Provider Vocabulary",
    "mc7.vocab.fai": "FAI (Fournisseur d'Accès à Internet): point-to-point internet access provider. Starlink, your ISP, mobile: all are FAI.",
    "mc7.vocab.peering": "Peering: connection between two ASNs.",
    "mc7.vocab.transit": "Transit: peering that provides full view of the internet.",
    "mc7.vocab.tier1": "Tier 1: network that sees all internet only via peerings. Fewer than 10 in the world.",
    "mc7.vocab.tier2": "Tier 2: buy some from Tier 1 to see the rest.",
    "mc7.vocab.ixp": "IXP: Internet Exchange Points where ISPs connect to each other.",

    "mc7.devices.title": "Network Devices",
    "mc7.devices.hub": "Hub: sends packets to all ports. No longer exists.",
    "mc7.devices.switch": "Switch: smart hub layer 2. Uses MAC table, sends only to destination port.",
    "mc7.devices.router": "Router: layer 3. Looks at destination IP, routing table, next hop.",

    "mc7.routing.title": "Routing Tables",
    "mc7.routing.direct": "Directly connected: router's physical network.",
    "mc7.routing.static": "Static route: manual config.",
    "mc7.routing.default": "Default route: 0.0.0.0/0 = everything else (internet).",
    "mc7.routing.dynamic": "Dynamic protocols: IGP (RIP, OSPF, IS-IS), EGP (BGP only).",

    "mc7.asn.title": "Autonomous Systems and ASN",
    "mc7.asn.desc": "AS = organization defined by a number. ASN = your network ID. An AS must be contiguous: all routers interconnected. ASN = ISP = participant in global internet.",
    "mc7.asn.rir": "RIRs: RIPE (Europe), ARIN (North America), APNIC (Asia-Pacific), LACNIC (Latin America), AFRINIC (Africa).",
    "mc7.asn.ipv4": "IPv4: minimum /24 announcement. Waitlist or secondary market (€8k-15k).",
    "mc7.asn.ipv6": "IPv6: mostly free. Minimum /48. More IPs than atoms in the universe.",

    // Quiz tab 2
    "mc7.quiz2.q": "What is an ASN (Autonomous System Number)?",
    "mc7.quiz2.a": "The identifier of your network on the global internet. One ASN = one ISP = one participant. All routers in the AS must be physically interconnected.",

    // FlashCards tab 2
    "mc7.fc.peering.front": "What is peering?",
    "mc7.fc.peering.back": "Connection between two ASNs. Usually free. You announce yourself and customers, not all internet.",
    "mc7.fc.transit.front": "What is transit?",
    "mc7.fc.transit.back": "Paid peering that gives you full view of internet (1M+ routes). You pay for link capacity, not traffic.",
    "mc7.fc.asn.front": "What is an AS (Autonomous System)?",
    "mc7.fc.asn.back": "Organization or part defined by a number. Must be contiguous. ASN = one participant on global internet.",

    // ── TAB 3: BGP ──

    "mc7.bgp.title": "BGP Basics",
    "mc7.bgp.desc": "BGP does one thing: tells your associated network 'I know how to reach that destination'. TCP port 179. RFC 1771 (1995), RFC 4271.",
    "mc7.bgp.rib": "RIB: full table in software. Multiple routes per subnet.",
    "mc7.bgp.fib": "FIB: best route in kernel/hardware for actual forwarding.",

    "mc7.aspath.title": "AS Path and Route Selection",
    "mc7.aspath.desc": "AS Path: Autonomous Systems you traverse (not routers like traceroute).",
    "mc7.aspath.rules": "Rules: 1) Local Preference (highest wins). 2) Shortest AS Path. 3) More specific wins (/24 > /22).",

    "mc7.traffic.title": "Traffic Control",
    "mc7.traffic.egress": "Egress: easy to control. You choose where to send.",
    "mc7.traffic.ingress": "Ingress: very hard. Announcing more specific routes is how you influence.",

    "mc7.economics.title": "Transit vs Peering",
    "mc7.economics.transit": "Transit: paid, 1M+ routes. Pay for capacity, not per GB.",
    "mc7.economics.peering": "Peering: usually free. You only announce yourself. Flat fee for IXP port possible.",

    // Quiz tab 3
    "mc7.quiz3.q": "What is the difference between RIB and FIB in BGP?",
    "mc7.quiz3.a": "RIB (Routing Information Base) contains the full table with multiple routes per subnet. FIB (Forwarding Information Base) has only the best route used for actual packet forwarding.",

    // FlashCards tab 3
    "mc7.fc.bgp.front": "What does BGP do?",
    "mc7.fc.bgp.back": "Routing protocol that says 'I know how to reach that destination'. TCP port 179. Unchanged since 1995.",
    "mc7.fc.aspath.front": "What is AS Path?",
    "mc7.fc.aspath.back": "The sequence of Autonomous Systems you traverse to reach a destination. Different from traceroute (which shows routers).",

    // ── TAB 4: SECURITY AND IMPLEMENTATION ──

    "mc7.trust.title": "The Trust Problem in BGP",
    "mc7.trust.desc": "BGP is 'trust, don't verify'. If a peer says 'I can reach X', you accept. Works because of small community (<10,000 people manage the internet), reputation. Most problems are errors, not malice.",

    "mc7.incidents.title": "Historical Incidents",
    "mc7.incidents.malaysia": "Telecom Malaysia: accidentally announced 179,000 prefixes to Level3. Global slowdown.",
    "mc7.incidents.pakistan": "Pakistan Telecom: tried to block YouTube, propagated route globally. YouTube down 2 hours.",
    "mc7.incidents.facebook": "Facebook 2021: bad BGP config, 6h down. COVID, nobody in office. $6 billion loss.",
    "mc7.incidents.mew": "MyEtherWallet 2018: malicious actor announced Route 53 IPs, redirected DNS. ~$150k stolen. Very cheap attack.",

    "mc7.defenses.title": "Defenses and Filtering",
    "mc7.defenses.maxprefix": "Max Prefix: prefix limit. Would have prevented Malaysia incident.",
    "mc7.defenses.routeobjects": "Route Objects: link IP block to ASN. Announcements without object should be rejected.",
    "mc7.defenses.bogons": "Bogon lists: subnets that shouldn't exist.",
    "mc7.defenses.bcp38": "BCP 38: IP spoofing prevention.",

    "mc7.rpki.title": "RPKI and ROA",
    "mc7.rpki.desc": "RPKI: databases with signed messages certifying which ASN can announce which network.",
    "mc7.rpki.states": "Valid: matches. Invalid: should reject. Unknown: no entry.",
    "mc7.rpki.deployment": "~50% routes with signature. ~30% networks verify. ~15% reject invalid.",
    "mc7.rpki.2026": "2026: >50% routes with ROAs, ~75% of traffic to signed routes. Sparkle (Tier-1) and others reject RPKI-invalid prefixes.",
    "mc7.rpki.stealthy": "Risk (NDSS 2026): partial ROV deployment enables 'stealthy BGP hijacks' on unvalidated legacy networks.",

    // Quiz security (RPKI)
    "mc7.quiz4.q": "What does RPKI do to improve BGP security?",
    "mc7.quiz4.a": "RPKI certifies which ASN can announce which IP block (ROA). Networks with ROV verify and reject invalid announcements. In 2026, Tier-1 like Sparkle reject invalid prefixes.",

    "mc7.fc.rpki.front": "What is RPKI?",
    "mc7.fc.rpki.back": "Public key infrastructure for certifying route origins. ROAs sign which ASN can announce which block. ROV (Route Origin Validation) rejects unauthorized announcements.",

    "mc7.selfhost.title": "Becoming Part of the Internet",
    "mc7.selfhost.homelab": "Home Lab: computers, switches, fiber.",
    "mc7.selfhost.datacenter": "Data center rack: BGP router, cluster, NAS, redundant uplinks.",
    "mc7.selfhost.steps": "1) ASN + IPv6 (RIR). 2) IPv4. 3) Connectivity. 4) BGP router config. 5) Out-of-band connection for management.",

    "mc7.anycast.title": "Anycast",
    "mc7.anycast.desc": "Unicast: one block, one location. Anycast: same block in multiple locations. Ping from different places → nearest server.",
    "mc7.anycast.uses": "Geographic distribution, resilience, DDoS absorption.",

    // Quiz implementation
    "mc7.quiz5.q": "Why is Anycast useful for services like Bitcoin nodes?",
    "mc7.quiz5.a": "You announce the same block in multiple locations. Traffic reaches the nearest server: geographic distribution, resilience if one fails, and DDoS absorption.",

    "mc7.fc.anycast.front": "What is Anycast?",
    "mc7.fc.anycast.back": "Announcing the same IP block in multiple locations. Ping from different places → nearest server. Used for DNS, CDN, Bitcoin nodes.",

    "mc7.manrs.title": "MANRS and Community",
    "mc7.manrs.desc": "MANRS: Mutually Agreed Norms for Routing Security. Lists ISPs with proper filtering. 1000+ participants. NOGs in almost every country.",

    "mc7.conclusions.title": "Conclusions",
    "mc7.conclusions.desc": "No single point of control. Trust through reputation. Small community of engineers. Don't let it scare you: it's benevolent. A Swiss primary school has its own AS.",

    // Q&A
    "mc7.qa.title": "Questions and Answers",
    "mc7.qa.satoshi.q": "Could agencies trace Satoshi with old records?",
    "mc7.qa.satoshi.a": "If the IP of the first transaction were found and the ISP still had records. No country requires keeping records that long. Theoretically possible to find ISP subscriber.",
    "mc7.qa.bgp.q": "Why hasn't the architecture changed since 1995?",
    "mc7.qa.bgp.a": "Good enough. Changing BGP = change 100% of routers (hundreds of thousands, $500k-1M each). Not upgradeable by design.",
    "mc7.qa.ipv6.q": "Will IPv6 replace IPv4?",
    "mc7.qa.ipv6.a": "We will never get rid of IPv4. IPv6 has adoption in Western Europe, but legacy gear only supports IPv4. IPv6 was designed by academics, very complex, security flaws by design.",
    "mc7.qa.lightning.q": "Lightning Network status?",
    "mc7.qa.lightning.a": "The big challenge is routing calculation with channel capacity. A→B via C with capacity constraints is very hard. Need mathematicians and programmers.",

    // Resources
    "mc7.resources.title": "Resources",
    "mc7.resources.desc": "MANRS, local NOGs, RIRs for ASN and IPs. The network operators community is open and helpful.",
  },
};
