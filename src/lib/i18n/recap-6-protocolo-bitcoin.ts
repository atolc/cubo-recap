// ═══════════════════════════════════════════════════════════════════════════
// 📚 RECAP #6: Protocolo Bitcoin — Bitcoin Protocol (6-protocolo-bitcoin)
// ═══════════════════════════════════════════════════════════════════════════

export const recap6Translations = {
  es: {
    // Metadata
    "mc6.title": "Protocolo Bitcoin: Bitcoin Core y Contribuir al Código",
    "mc6.date": "26 Junio 2025",
    "mc6.description": "Estructura de Bitcoin Core, puntos de entrada, transacciones, bloques, Merkle, validación, UTXO, red P2P, mempool y cómo empezar a contribuir.",
    "mc6.imageAlt": "Arquitectura del protocolo Bitcoin con transacciones, árbol de Merkle y red de nodos.",
    "mc6.subtitle": "Clase magistral técnica sobre el protocolo Bitcoin en sí: código fuente, arquitectura de Bitcoin Core y el camino para convertirse en contribuidor.",
    "mc6.lecture": "Plan B Program — Clase 6",
    "mc6.speaker": "Ponente: Jon (colaborador Bitcoin Core)",
    "mc6.location": "Clases Magistrales",

    "mc6.summary": "Bitcoin Core es la implementación de referencia del protocolo Bitcoin. La especificación definitiva es la implementación: el código es la fuente de verdad. Esta clase recorre la estructura del codebase C++: puntos de entrada (bitcoin.cpp, init.cpp, chainparams), primitivas de transacciones (COutPoint, CTxIn, CTxOut), el motor de scripts, bloques y árboles de Merkle, validación y UTXO set, red P2P y mempool. Para contribuir: revisa primero las PRs de otros; el código gana las discusiones.",

    "mc6.card.intro.title": "Filosofía y Usa la Fuente",
    "mc6.card.intro.desc": "La especificación es la implementación. Bitcoin Core, BIPs, revisar antes de codificar.",
    "mc6.card.file-map.title": "Mapa del Codebase",
    "mc6.card.file-map.desc": "Explorador interactivo de la estructura de Bitcoin Core. doc/, src/, primitivas.",
    "mc6.card.transactions.title": "Transacciones y Scripts",
    "mc6.card.transactions.desc": "COutPoint, CTxIn, CTxOut. EvalScript e interpreter.cpp. Opcodes y miniscript.",
    "mc6.card.merkle-tree.title": "Árbol de Merkle",
    "mc6.card.merkle-tree.desc": "Miles de transacciones en 32 bytes. Prueba de inclusión O(log n). Demo interactiva.",
    "mc6.card.consensus.title": "Consenso: Bloques, PoW, Validación",
    "mc6.card.consensus.desc": "CBlockHeader, ComputeMerkleRoot, CheckBlock, ConnectBlock. UTXO set y Chainstate.",
    "mc6.card.network.title": "Red P2P y Mempool",
    "mc6.card.network.desc": "net.cpp y net_processing. ProcessMessage. txmempool y CreateNewBlock.",
    "mc6.card.contribuir.title": "Cómo Contribuir",
    "mc6.card.contribuir.desc": "Revisar PRs, capital social, iniciativa. Flujo de contribución y Q&A.",
    "mc6.card.resources.title": "Recursos",
    "mc6.card.resources.desc": "Documentación, productividad, enlaces útiles para desarrolladores.",

    // Tabs
    "mc6.tab.philosophy": "Filosofía",
    "mc6.tab.structure": "Estructura",
    "mc6.tab.consensus": "Consenso",
    "mc6.tab.contribucion": "Red & Contribución",

    // ── TAB 1: FILOSOFÍA ──

    "mc6.intro.title": "Introducción: Jon y el Protocolo Bitcoin",
    "mc6.intro.desc": "Esta es la primera clase de la fase de clases magistrales, centrada en aspectos técnicos. Jon, colaborador de Bitcoin Core, presenta la estructura del código y cómo contribuir.",
    "mc6.intro.outline": "Esquema de la presentación: código fuente, puntos de entrada, transacciones y scripts, bloques y Merkle, validación y UTXO, red P2P, mempool y ensamblaje de bloques.",

    "mc6.source.title": "Usa la Fuente, Luke",
    "mc6.source.desc": "Si quieres trabajar en el protocolo Bitcoin, adquiere el hábito de ir directamente a la fuente. No uses a otros como proxy. Verifica la información tú mismo directamente.",
    "mc6.source.principle": "La especificación definitiva es la implementación. En Bitcoin, el código es la especificación.",

    "mc6.core.title": "Bitcoin Core: Implementación de Referencia",
    "mc6.core.desc": "Bitcoin Core es la implementación de referencia dominante (~75% de nodos). Hay otras como libbitcoin o Knots, pero Core sigue siendo el estándar práctico.",
    "mc6.core.lang": "Lenguajes: C++ (principal) y Python (pruebas funcionales). Es factible aprenderlos para trabajar en Bitcoin Core.",
    "mc6.core.code": "Base de código antigua con capas de cambios, estilos variados. No te obsesiones con limpiar código; enfócate en cambios significativos.",

    "mc6.bips.title": "Las BIPs",
    "mc6.bips.desc": "Las Propuestas de Mejora de Bitcoin son especificaciones del protocolo. El repositorio de BIPs lo mantienen editores. Pero al final del día, la especificación real es la implementación.",
    "mc6.bips.essential": "BIP 3 es la de proceso. Para contribuir, lee las BIPs abiertas como borradores en las PRs.",
    "mc6.bips.number": "No intentes asignar tu propio número a una BIP. Los editores deciden.",

    "mc6.review.title": "La Revisión Antes Que el Código",
    "mc6.review.desc": "Empieza revisando las pull requests de otros. Así aportas valor más fácilmente como principiante. Revisando, aprendes y ganas capital social. Con el tiempo verás qué hay que hacer.",
    "mc6.review.consensus": "La parte de consenso requiere la revisión más cuidadosa. Herramientas básicas: grep en la base de código.",

    // Quiz tab 1
    "mc6.quiz1.q": "¿Cuál es la mejor forma de empezar a contribuir al protocolo Bitcoin como desarrollador nuevo?",
    "mc6.quiz1.a": "Revisar las pull requests de otros en lugar de abrir PRs propios. Así aprendes, detectas errores, añades valor y ganas reconocimiento. Con el tiempo verás qué hay que hacer y se te pedirá que contribuyas.",

    // FlashCards tab 1
    "mc6.fc.source.front": "¿Qué significa 'Usa la fuente, Luke' en Bitcoin?",
    "mc6.fc.source.back": "Ir directamente al código de Bitcoin Core para verificar la información. No usar a otros como proxy. La especificación definitiva es la implementación.",
    "mc6.fc.bips.front": "¿Qué son las BIPs?",
    "mc6.fc.bips.back": "Propuestas de Mejora de Bitcoin. Especificaciones del protocolo mantenidas por editores. La implementación en Core sigue siendo la especificación real en la práctica.",

    // ── TAB 2: ESTRUCTURA ──

    "mc6.docs.title": "Punto de Partida: Documentación",
    "mc6.docs.desc": "El primer lugar para empezar: doc/productivity.md y doc/developer-notes.md. Te ponen en marcha sobre cómo contribuir.",
    "mc6.docs.path": "doc/productivity.md · doc/developer-notes.md",

    "mc6.entry.title": "Puntos de Entrada",
    "mc6.entry.desc": "El bucle principal del demonio está en src/bitcoin.cpp (muy raramente tocado). src/init.cpp es el archivo de inicialización (~2,300 líneas): configuración, red, cadena de bloques, importación de bloques, inicio del nodo.",
    "mc6.entry.chainparams": "src/kernel/chainparams.cpp: parámetros para mainnet, testnet, signet, regtest. Constantes de consenso: PoW limit, despliegues, bloque génesis.",

    "mc6.tx.title": "Transacciones y Primitivas",
    "mc6.tx.desc": "src/primitives/transaction.h define COutPoint, CTxIn, CTxOut, CTransaction. COutPoint referencia una salida. CTxIn tiene salida anterior, firma y witness. Son las primitivas fundamentales.",
    "mc6.tx.script": "src/script/: intérprete (interpreter.cpp), script.h con opcodes, miniscript, descriptores. EvalScript en interpreter.cpp evalúa scripts; tocarlo puede crear un hard fork.",

    "mc6.serialization.title": "Serialización",
    "mc6.serialization.desc": "src/serialization.h: plantillas C++ para operaciones de lectura/escritura. Crítico pero raramente modificado.",

    // Quiz tab 2
    "mc6.quiz2.q": "¿Por qué EvalScript en interpreter.cpp es tan delicado de modificar?",
    "mc6.quiz2.a": "Porque evalúa el script de Bitcoin. Un error puede crear un hard fork o vulnerabilidades. Satoshi mismo introdujo bugs ahí. Necesita mucha revisión si se toca.",

    // FlashCards tab 2
    "mc6.fc.ctxin.front": "¿Qué es CTxIn?",
    "mc6.fc.ctxin.back": "Entrada de transacción. Contiene la referencia a la salida anterior (COutPoint), la firma y el witness. Parte de las primitivas en primitives/transaction.h.",
    "mc6.fc.init.front": "¿Qué hace init.cpp?",
    "mc6.fc.init.back": "Archivo de inicialización de Bitcoin Core (~2,300 líneas). Configuración, parámetros, red, cadena de bloques, índices, billeteras, importación de bloques, inicio del nodo.",

    // ── TAB 3: CONSENSO ──

    "mc6.blocks.title": "Bloques y Cabeceras",
    "mc6.blocks.desc": "src/primitives/block.h: CBlockHeader (80 bytes: versión, hash previo, raíz Merkle, timestamp, nBits, nonce) y CBlockLocator.",

    "mc6.merkle.title": "Árbol de Merkle",
    "mc6.merkle.desc": "src/consensus/merkle.cpp. Miles de transacciones se condensan en un hash de 32 bytes en la cabecera del bloque. Permite probar que una transacción existe en un bloque.",
    "mc6.merkle.how": "Árbol binario: cada tx se hashea dos veces (doble SHA256). Pares se concatenan y hashean. Impar: se duplica la última. ComputeMerkleRoot hace el trabajo.",

    // MerkleTreeDemo labels (mc6)
    "mc6.merkle.demo.title": "Árbol de Merkle en Bitcoin",
    "mc6.merkle.demo.documents": "Transacciones",
    "mc6.merkle.demo.hashOf": "Hash de",
    "mc6.merkle.demo.merkleRoot": "Raíz de Merkle",
    "mc6.merkle.demo.rootExplanation": "Miles de transacciones condensadas en 32 bytes en la cabecera del bloque. Permite probar inclusión sin descargar todo el bloque.",
    "mc6.merkle.demo.proofTitle": "Prueba de inclusión para tx",
    "mc6.merkle.demo.proofExplanation": "Para probar que una transacción está en el bloque, solo necesitas los hashes hermanos del camino a la raíz. Verificación O(log n).",
    "mc6.merkle.demo.chainTitle": "Cadena de Bloques",
    "mc6.merkle.demo.chainExplanation": "Cada cabecera incluye el hash del bloque anterior. Modificar el pasado requiere recalcular toda la cadena. Computacionalmente prohibitivo.",
    "mc6.merkle.demo.tapDoc": "Selecciona una transacción para ver su prueba",

    "mc6.pow.title": "Prueba de Trabajo",
    "mc6.pow.desc": "src/pow.h y pow.cpp: GetNextWorkRequired, CalculateNextWorkRequired, CheckProofOfWork. Ajuste de dificultad cada 2,016 bloques.",

    "mc6.validation.title": "Validación",
    "mc6.validation.desc": "src/validation.cpp es uno de los archivos más importantes. AcceptToMemoryPool: lógica para aceptar transacciones en el mempool. CheckBlock: comprobaciones sin contexto. ConnectBlock: comprobaciones pesadas con contexto.",
    "mc6.validation.order": "Si CheckBlock falla, sales antes de las verificaciones pesadas de ConnectBlock.",

    "mc6.utxo.title": "El Conjunto UTXO",
    "mc6.utxo.desc": "src/coins.h y coins.cpp. Caché en memoria de alto rendimiento de salidas no gastadas. Chainstate = estado global de quién posee qué.",

    // Quiz tab 3
    "mc6.quiz3.q": "¿Por qué CheckBlock se ejecuta antes que ConnectBlock?",
    "mc6.quiz3.a": "CheckBlock son comprobaciones sin contexto (más baratas). Si fallan, evitas el trabajo pesado de ConnectBlock, que depende del contexto y requiere acceso al UTXO.",

    // FlashCards tab 3
    "mc6.fc.merkle.front": "¿Qué es la raíz de Merkle en un bloque?",
    "mc6.fc.merkle.back": "Hash único de 32 bytes que resume todas las transacciones del bloque. Permite verificar inclusiones con O(log n) datos. Va en la cabecera de 80 bytes.",
    "mc6.fc.chainstate.front": "¿Qué es el Chainstate?",
    "mc6.fc.chainstate.back": "El estado global de quién posee qué en Bitcoin. Implementado como caché de UTXOs en coins.cpp. Toda validación depende de él.",

    // Links to subpages
    "mc6.subpage.merkle": "Explorar árbol de Merkle en profundidad",
    "mc6.subpage.filemap": "Ver mapa interactivo de archivos",
    "mc6.subpage.contribuir": "Guía para contribuir",

    // ── TAB 4: RED Y CONTRIBUCIÓN ──

    "mc6.p2p.title": "Red P2P",
    "mc6.p2p.desc": "Dos capas: net.cpp (bajo nivel: sockets, CNode, conexiones) y net_processing.cpp (alto nivel: ProcessMessage, mensajes version, verack, getdata, etc.).",
    "mc6.p2p.process": "ProcessMessage en net_processing.cpp recibe peer, tipo de mensaje y flujo de datos. Procesa version, verack, getblocks, getdata y muchos más.",

    "mc6.mempool.title": "El Mempool",
    "mc6.mempool.desc": "No existe 'el' mempool. Cada nodo tiene el suyo con política propia. src/txmempool.cpp: almacenamiento y orden por densidad de tarifa. Política, no consenso.",
    "mc6.mempool.block": "src/node/miner.cpp: CreateNewBlock. Selecciona tx del mempool para construir bloque candidato. Lo que usan los mineros.",

    "mc6.contribution.title": "Cómo Contribuir",
    "mc6.contribution.desc": "1) Revisar PRs de otros. 2) Ganar capital social. 3) Ver qué hay que hacer. 4) Tomar la iniciativa: no preguntes, hazlo. 5) Respetar el tiempo de los demás.",
    "mc6.contribution.irc": "IRC de desarrollo de Bitcoin Core abierto. Para preguntas difíciles que ya investigaste. Bitcoin Stack Exchange primero.",
    "mc6.contribution.ai": "No abuses de la IA. No copies revisiones de IA. Es prueba de trabajo: haz el trabajo de verdad.",
    "mc6.contribution.humble": "Humildad e iniciativa. El código gana las discusiones.",

    // ContributionFlow steps
    "mc6.contrib.step1": "Revisar PRs",
    "mc6.contrib.step1.desc": "Revisa pull requests de otros. Aprende y añade valor.",
    "mc6.contrib.step2": "Capital social",
    "mc6.contrib.step2.desc": "Gana reconocimiento con revisiones sólidas.",
    "mc6.contrib.step3": "Encontrar trabajo",
    "mc6.contrib.step3.desc": "Verás qué hay que hacer. Se te pedirá contribuir.",
    "mc6.contrib.step4": "Iniciativa",
    "mc6.contrib.step4.desc": "No preguntes. Hazlo. La gente respeta la acción.",
    "mc6.contrib.step5": "Revisión",
    "mc6.contrib.step5.desc": "Recibirás revisiones. Humildad y mejora continua.",
    "mc6.contrib.nextStep": "Siguiente",
    "mc6.contrib.reset": "Reiniciar",

    // Q&A Session
    "mc6.qa.title": "Preguntas y Respuestas",
    "mc6.qa.maintainer": "¿Cómo se decide quién es mantenedor?",
    "mc6.qa.maintainer.a": "Lo deciden los mantenedores actuales. Para financiación: OpenSats, Brink, Spiral, Blockstream, Chaincode Labs, MIT DCI, etc. tienen comités propios.",
    "mc6.qa.qualities": "¿Qué cualidades para ser desarrollador de Bitcoin?",
    "mc6.qa.qualities.a": "Paciencia. Ahora es buen momento: Bitcoin Core necesita desarrolladores. Muchos veteranos se jubilan o se cansan.",
    "mc6.qa.maintainer.remove": "¿Se puede quitar el estatus de mantenedor?",
    "mc6.qa.maintainer.remove.a": "Sueles pedirlo y hay transición para buscar reemplazo. Consenso entre mantenedores.",
    "mc6.qa.work.same": "¿Dos desarrolladores en lo mismo?",
    "mc6.qa.work.same.a": "Si uno no progresa, otro puede proponer alternativa. Normalmente coordinados. Si hay issue abierto: no preguntes, hazlo. La iniciativa se respeta.",
    "mc6.qa.merge.rules": "¿Reglas automatizadas para merge?",
    "mc6.qa.merge.rules.a": "No. Serían jugables. Demasiado simples.",
    "mc6.qa.communication": "¿Dónde comunicarse?",
    "mc6.qa.communication.a": "IRC de Bitcoin Core siempre abierto. Stack Exchange primero. Respeta el tiempo. Da más de lo que tomas.",
    "mc6.qa.gui.qml": "¿GUI QML buen punto de entrada?",
    "mc6.qa.gui.qml.a": "Sí. Necesitan gente. Hebasto es el mantenedor. Contactar por IRC.",

    // Resources
    "mc6.resources.title": "Recursos",
    "mc6.resources.desc": "Documentación de Bitcoin Core, repo de BIPs, IRC, Bitcoin Stack Exchange. Lee doc/productivity.md y developer-notes.md.",
    "mc6.resources.back": "Volver al recap",
  },
  en: {
    // Metadata
    "mc6.title": "Bitcoin Protocol: Bitcoin Core and Contributing",
    "mc6.date": "June 26, 2025",
    "mc6.description": "Bitcoin Core structure, entry points, transactions, blocks, Merkle trees, validation, UTXO set, P2P network, mempool, and how to start contributing.",
    "mc6.imageAlt": "Bitcoin protocol architecture with transactions, a Merkle tree, and a network of nodes.",
    "mc6.subtitle": "Technical masterclass on the Bitcoin protocol: source code, Bitcoin Core architecture, and the path to becoming a contributor.",
    "mc6.lecture": "Plan B Program — Lecture 6",
    "mc6.speaker": "Speaker: Jon (Bitcoin Core contributor)",
    "mc6.location": "Masterclasses",

    "mc6.summary": "Bitcoin Core is the reference implementation of the Bitcoin protocol. The definitive specification is the implementation: the code is the source of truth. This lecture walks through the C++ codebase structure: entry points (bitcoin.cpp, init.cpp, chainparams), transaction primitives (COutPoint, CTxIn, CTxOut), the script engine, blocks and Merkle trees, validation and UTXO set, P2P network and mempool. To contribute: review others' PRs first; the code wins the arguments.",

    "mc6.card.intro.title": "Philosophy & Use the Source",
    "mc6.card.intro.desc": "The specification is the implementation. Bitcoin Core, BIPs, review before coding.",
    "mc6.card.file-map.title": "Codebase Map",
    "mc6.card.file-map.desc": "Interactive explorer of Bitcoin Core structure. doc/, src/, primitives.",
    "mc6.card.transactions.title": "Transactions & Scripts",
    "mc6.card.transactions.desc": "COutPoint, CTxIn, CTxOut. EvalScript and interpreter.cpp. Opcodes and miniscript.",
    "mc6.card.merkle-tree.title": "Merkle Tree",
    "mc6.card.merkle-tree.desc": "Thousands of transactions in 32 bytes. O(log n) inclusion proof. Interactive demo.",
    "mc6.card.consensus.title": "Consensus: Blocks, PoW, Validation",
    "mc6.card.consensus.desc": "CBlockHeader, ComputeMerkleRoot, CheckBlock, ConnectBlock. UTXO set and Chainstate.",
    "mc6.card.network.title": "P2P Network & Mempool",
    "mc6.card.network.desc": "net.cpp and net_processing. ProcessMessage. txmempool and CreateNewBlock.",
    "mc6.card.contribuir.title": "How to Contribute",
    "mc6.card.contribuir.desc": "Review PRs, social capital, initiative. Contribution flow and Q&A.",
    "mc6.card.resources.title": "Resources",
    "mc6.card.resources.desc": "Documentation, productivity, useful links for developers.",

    // Tabs
    "mc6.tab.philosophy": "Philosophy",
    "mc6.tab.structure": "Structure",
    "mc6.tab.consensus": "Consensus",
    "mc6.tab.contribucion": "Network & Contributing",

    // ── TAB 1: PHILOSOPHY ──

    "mc6.intro.title": "Introduction: Jon and the Bitcoin Protocol",
    "mc6.intro.desc": "First class of the masterclass phase, focused on technical aspects. Jon, a Bitcoin Core contributor, presents the code structure and how to contribute.",
    "mc6.intro.outline": "Outline: source code, entry points, transactions and scripts, blocks and Merkle, validation and UTXO, P2P network, mempool and block assembly.",

    "mc6.source.title": "Use the Source, Luke",
    "mc6.source.desc": "If you want to work on the Bitcoin protocol, get into the habit of going directly to the source. Don't use others as proxies. Verify information yourself.",
    "mc6.source.principle": "The definitive specification is the implementation. In Bitcoin, code is the specification.",

    "mc6.core.title": "Bitcoin Core: Reference Implementation",
    "mc6.core.desc": "Bitcoin Core is the dominant reference implementation (~75% of nodes). Others exist like libbitcoin or Knots, but Core remains the practical standard.",
    "mc6.core.lang": "Languages: C++ (main) and Python (functional tests). Feasible to learn them to work on Bitcoin Core.",
    "mc6.core.code": "Legacy codebase with layers of changes, varied styles. Don't obsess over cleaning code; focus on meaningful changes.",

    "mc6.bips.title": "BIPs",
    "mc6.bips.desc": "Bitcoin Improvement Proposals are protocol specifications. Editors maintain the BIP repo. But ultimately, the real specification is the implementation.",
    "mc6.bips.essential": "BIP 3 is the process one. To contribute, read BIPs open as drafts in PRs.",
    "mc6.bips.number": "Don't try to assign your own BIP number. Editors decide.",

    "mc6.review.title": "Review Before Code",
    "mc6.review.desc": "Start by reviewing others' pull requests. That's how you add value most easily as a beginner. By reviewing, you learn and gain social capital. Over time you'll see what needs doing.",
    "mc6.review.consensus": "The consensus layer requires the most careful review. Basic tools: grep in the codebase.",

    // Quiz tab 1
    "mc6.quiz1.q": "What's the best way to start contributing to the Bitcoin protocol as a new developer?",
    "mc6.quiz1.a": "Review others' pull requests rather than opening your own PRs. You learn, catch bugs, add value, and gain recognition. Over time you'll see what needs doing and be asked to contribute.",

    // FlashCards tab 1
    "mc6.fc.source.front": "What does 'Use the source, Luke' mean in Bitcoin?",
    "mc6.fc.source.back": "Going directly to Bitcoin Core code to verify information. Not using others as proxies. The definitive specification is the implementation.",
    "mc6.fc.bips.front": "What are BIPs?",
    "mc6.fc.bips.back": "Bitcoin Improvement Proposals. Protocol specifications maintained by editors. The Core implementation remains the real specification in practice.",

    // ── TAB 2: STRUCTURE ──

    "mc6.docs.title": "Starting Point: Documentation",
    "mc6.docs.desc": "First place to start: doc/productivity.md and doc/developer-notes.md. They get you started on how to contribute.",
    "mc6.docs.path": "doc/productivity.md · doc/developer-notes.md",

    "mc6.entry.title": "Entry Points",
    "mc6.entry.desc": "Main daemon loop in src/bitcoin.cpp (rarely touched). src/init.cpp is the initialization file (~2,300 lines): config, network, blockchain, block import, node startup.",
    "mc6.entry.chainparams": "src/kernel/chainparams.cpp: parameters for mainnet, testnet, signet, regtest. Consensus constants: PoW limit, deployments, genesis block.",

    "mc6.tx.title": "Transactions and Primitives",
    "mc6.tx.desc": "src/primitives/transaction.h defines COutPoint, CTxIn, CTxOut, CTransaction. COutPoint references an output. CTxIn has previous output, signature, witness. Core primitives.",
    "mc6.tx.script": "src/script/: interpreter (interpreter.cpp), script.h with opcodes, miniscript, descriptors. EvalScript in interpreter.cpp evaluates scripts; touching it can cause a hard fork.",

    "mc6.serialization.title": "Serialization",
    "mc6.serialization.desc": "src/serialization.h: C++ templates for read/write operations. Critical but rarely modified.",

    // Quiz tab 2
    "mc6.quiz2.q": "Why is EvalScript in interpreter.cpp so delicate to modify?",
    "mc6.quiz2.a": "Because it evaluates Bitcoin scripts. A bug can cause a hard fork or vulnerabilities. Satoshi himself introduced bugs there. Needs thorough review if touched.",

    // FlashCards tab 2
    "mc6.fc.ctxin.front": "What is CTxIn?",
    "mc6.fc.ctxin.back": "Transaction input. Contains reference to previous output (COutPoint), signature and witness. Part of primitives in primitives/transaction.h.",
    "mc6.fc.init.front": "What does init.cpp do?",
    "mc6.fc.init.back": "Bitcoin Core initialization file (~2,300 lines). Config, parameters, network, blockchain, indices, wallets, block import, node startup.",

    // ── TAB 3: CONSENSUS ──

    "mc6.blocks.title": "Blocks and Headers",
    "mc6.blocks.desc": "src/primitives/block.h: CBlockHeader (80 bytes: version, prev hash, Merkle root, timestamp, nBits, nonce) and CBlockLocator.",

    "mc6.merkle.title": "Merkle Tree",
    "mc6.merkle.desc": "src/consensus/merkle.cpp. Thousands of transactions condensed into a 32-byte hash in the block header. Proves a transaction exists in a block.",
    "mc6.merkle.how": "Binary tree: each tx hashed twice (double SHA256). Pairs concatenated and hashed. Odd count: duplicate last. ComputeMerkleRoot does the work.",

    // MerkleTreeDemo labels
    "mc6.merkle.demo.title": "Merkle Tree in Bitcoin",
    "mc6.merkle.demo.documents": "Transactions",
    "mc6.merkle.demo.hashOf": "Hash of",
    "mc6.merkle.demo.merkleRoot": "Merkle Root",
    "mc6.merkle.demo.rootExplanation": "Thousands of transactions condensed into 32 bytes in the block header. Enables inclusion proofs without downloading the full block.",
    "mc6.merkle.demo.proofTitle": "Inclusion proof for tx",
    "mc6.merkle.demo.proofExplanation": "To prove a transaction is in the block, you only need sibling hashes along the path to root. O(log n) verification.",
    "mc6.merkle.demo.chainTitle": "Block Chain",
    "mc6.merkle.demo.chainExplanation": "Each header includes the hash of the previous block. Modifying the past requires recalculating the entire chain. Computationally prohibitive.",
    "mc6.merkle.demo.tapDoc": "Select a transaction to see its proof",

    "mc6.pow.title": "Proof of Work",
    "mc6.pow.desc": "src/pow.h and pow.cpp: GetNextWorkRequired, CalculateNextWorkRequired, CheckProofOfWork. Difficulty adjustment every 2,016 blocks.",

    "mc6.validation.title": "Validation",
    "mc6.validation.desc": "src/validation.cpp is one of the most important files. AcceptToMemoryPool: logic for accepting transactions into mempool. CheckBlock: context-free checks. ConnectBlock: heavy context-dependent checks.",
    "mc6.validation.order": "If CheckBlock fails, you exit before ConnectBlock's heavy checks.",

    "mc6.utxo.title": "The UTXO Set",
    "mc6.utxo.desc": "src/coins.h and coins.cpp. High-performance in-memory cache of unspent outputs. Chainstate = global state of who owns what.",

    // Quiz tab 3
    "mc6.quiz3.q": "Why does CheckBlock run before ConnectBlock?",
    "mc6.quiz3.a": "CheckBlock are context-free checks (cheaper). If they fail, you avoid ConnectBlock's heavy work, which depends on context and UTXO access.",

    // FlashCards tab 3
    "mc6.fc.merkle.front": "What is the Merkle root in a block?",
    "mc6.fc.merkle.back": "32-byte hash summarizing all block transactions. Enables O(log n) inclusion verification. Goes in the 80-byte header.",
    "mc6.fc.chainstate.front": "What is Chainstate?",
    "mc6.fc.chainstate.back": "The global state of who owns what in Bitcoin. Implemented as UTXO cache in coins.cpp. All validation depends on it.",

    // Links to subpages
    "mc6.subpage.merkle": "Explore Merkle tree in depth",
    "mc6.subpage.filemap": "View interactive file map",
    "mc6.subpage.contribuir": "Contribution guide",

    // ── TAB 4: NETWORK AND CONTRIBUTION ──

    "mc6.p2p.title": "P2P Network",
    "mc6.p2p.desc": "Two layers: net.cpp (low level: sockets, CNode, connections) and net_processing.cpp (high level: ProcessMessage, version, verack, getdata, etc.).",
    "mc6.p2p.process": "ProcessMessage in net_processing.cpp receives peer, message type, data stream. Processes version, verack, getblocks, getdata and more.",

    "mc6.mempool.title": "The Mempool",
    "mc6.mempool.desc": "There is no single mempool. Each node has its own with its own policy. src/txmempool.cpp: storage and fee density ordering. Policy, not consensus.",
    "mc6.mempool.block": "src/node/miner.cpp: CreateNewBlock. Selects tx from mempool to build candidate block. What miners use.",

    "mc6.contribution.title": "How to Contribute",
    "mc6.contribution.desc": "1) Review others' PRs. 2) Gain social capital. 3) See what needs doing. 4) Take initiative: don't ask, do it. 5) Respect others' time.",
    "mc6.contribution.irc": "Bitcoin Core dev IRC open. For hard questions you've already researched. Bitcoin Stack Exchange first.",
    "mc6.contribution.ai": "Don't abuse AI. Don't copy AI reviews. Proof of work: do the real work.",
    "mc6.contribution.humble": "Humility and initiative. Code wins discussions.",

    // ContributionFlow steps
    "mc6.contrib.step1": "Review PRs",
    "mc6.contrib.step1.desc": "Review others' pull requests. Learn and add value.",
    "mc6.contrib.step2": "Social capital",
    "mc6.contrib.step2.desc": "Gain recognition with solid reviews.",
    "mc6.contrib.step3": "Find work",
    "mc6.contrib.step3.desc": "You'll see what needs doing. You'll be asked to contribute.",
    "mc6.contrib.step4": "Initiative",
    "mc6.contrib.step4.desc": "Don't ask. Do it. People respect action.",
    "mc6.contrib.step5": "Review",
    "mc6.contrib.step5.desc": "You'll receive reviews. Humility and continuous improvement.",
    "mc6.contrib.nextStep": "Next",
    "mc6.contrib.reset": "Reset",

    // Q&A Session
    "mc6.qa.title": "Q&A Session",
    "mc6.qa.maintainer": "How is a maintainer chosen?",
    "mc6.qa.maintainer.a": "Current maintainers decide. For funding: OpenSats, Brink, Spiral, Blockstream, Chaincode Labs, MIT DCI, etc. have their own committees.",
    "mc6.qa.qualities": "What qualities for a Bitcoin developer?",
    "mc6.qa.qualities.a": "Patience. Now is a good time: Bitcoin Core needs developers. Many veterans are retiring or tiring.",
    "mc6.qa.maintainer.remove": "Can maintainer status be removed?",
    "mc6.qa.maintainer.remove.a": "You usually ask and there's a transition to find replacement. Consensus among maintainers.",
    "mc6.qa.work.same": "Two developers on the same thing?",
    "mc6.qa.work.same.a": "If one isn't progressing, another may propose alternative. Usually coordinated. Open issue: don't ask, do it. Initiative is respected.",
    "mc6.qa.merge.rules": "Automated merge rules?",
    "mc6.qa.merge.rules.a": "No. They'd be gameable. Too simple.",
    "mc6.qa.communication": "Where to communicate?",
    "mc6.qa.communication.a": "Bitcoin Core IRC always open. Stack Exchange first. Respect time. Give more than you take.",
    "mc6.qa.gui.qml": "Is QML GUI a good entry point?",
    "mc6.qa.gui.qml.a": "Yes. They need people. Hebasto is the maintainer. Contact via IRC.",

    // Resources
    "mc6.resources.title": "Resources",
    "mc6.resources.desc": "Bitcoin Core docs, BIP repo, IRC, Bitcoin Stack Exchange. Read doc/productivity.md and developer-notes.md.",
    "mc6.resources.back": "Back to recap",
  },
};
