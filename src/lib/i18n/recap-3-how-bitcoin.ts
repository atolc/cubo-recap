// ═══════════════════════════════════════════════════════════════════════════
// 📚 RECAP #3: How Bitcoin — Cómo Bitcoin (3-how-bitcoin)
// ═══════════════════════════════════════════════════════════════════════════

export const recap3Translations = {
  es: {
    // Metadata
    "mc3.title": "Cómo Bitcoin: Criptografía y Efectivo Digital",
    "mc3.date": "10 Febrero 2026",
    "mc3.description": "De la criptografía simétrica a las firmas digitales. eCash de Chaum, el problema del doble gasto y el modelo UTXO. El viaje técnico hacia la desvirtualización del dinero.",
    "mc3.imageAlt": "Clave criptográfica y transacción UTXO de Bitcoin representada con bloques digitales enlazados.",
    "mc3.subtitle": "Retroceder en la virtualización del dinero: criptografía, firmas digitales, eCash y el camino hacia Bitcoin.",
    "mc3.lecture": "Plan B Program — Lecture 3",
    "mc3.speaker": "Ponente: Giacomo Zucco",
    "mc3.location": "CUBO+, El Salvador",
    "mc3.summary": "El dinero se virtualizó progresivamente: de objetos físicos a información pura atada a identidad. Esta clase explora cómo revertir ese proceso: criptografía simétrica y asimétrica, firmas digitales, eCash de Chaum y por qué falló, y el modelo UTXO como camino hacia efectivo digital soberano.",

    // Cards (landing)
    "mc3.card.virtualization.title": "Virtualización y Privacidad",
    "mc3.card.virtualization.desc": "El proceso de virtualización del dinero. Pérdida de privacidad y exclusión financiera. El objetivo: desvirtualizar.",
    "mc3.card.cryptography.title": "Criptografía: Simétrica y Asimétrica",
    "mc3.card.cryptography.desc": "Cifrado César, clave compartida, el problema del canal seguro. Criptografía asimétrica y firmas digitales. Demos interactivas.",
    "mc3.card.ecash.title": "eCash y el Problema del Doble Gasto",
    "mc3.card.ecash.desc": "David Chaum, firmas ciegas, DigiCash. Por qué eCash falló. e-Gold y el punto único de fallo.",
    "mc3.card.utxo.title": "Modelo UTXO",
    "mc3.card.utxo.desc": "Billetes digitales vs cuentas. El modelo UTXO de Bitcoin. Privacidad y verificabilidad sin terceros.",
    "mc3.card.resources.title": "Recursos y Cierre",
    "mc3.card.resources.desc": "Lecturas sobre criptografía, cypherpunks y los orígenes del efectivo digital.",

    // Tabs
    "mc3.tab.virtualization": "Virtualización",
    "mc3.tab.crypto": "Criptografía",
    "mc3.tab.ecash": "eCash & UTXO",

    // ── TAB 1: VIRTUALIZATION & PRIVACY ──

    "mc3.intro.title": "Recapitulación: La Evolución del Dinero",
    "mc3.intro.desc": "En la clase anterior recorrimos el viaje histórico del dinero: de coleccionables a monedas, de monedas a billetes, de billetes a crédito digital. Cada paso añadió conveniencia pero también dependencia en terceros.",

    "mc3.virtual.title": "El Proceso de Virtualización",
    "mc3.virtual.desc": "El dinero se fue \"virtualizando\" progresivamente. Primero un objeto físico puro (conchas). Luego un objeto físico con información certificada encima (monedas). Después un papel que representa una deuda virtual (billetes). Finalmente, información pura sin contraparte física (crédito digital).",

    "mc3.devirtual.title": "El Objetivo: Desvirtualizar el Dinero",
    "mc3.devirtual.desc": "¿Podemos retroceder sin perder las ventajas? El viaje propuesto: del crédito digital social a efectivo digital (billetes digitales), luego a monedas digitales, y finalmente a coleccionables digitales — manteniendo la conveniencia del mundo digital.",

    "mc3.devirtual.step1": "Efectivo Digital",
    "mc3.devirtual.step1.desc": "Como un billete digital: al portador, privado, sin identidad vinculada.",
    "mc3.devirtual.step2": "Moneda Digital",
    "mc3.devirtual.step2.desc": "Sin depender de un tercero para devolver valor. No conectado a crédito.",
    "mc3.devirtual.step3": "Coleccionable Digital",
    "mc3.devirtual.step3.desc": "Sin casa de moneda. Verificable directamente, como pesar oro o contar conchas.",

    "mc3.privacy.title": "El Problema de la Privacidad",
    "mc3.privacy.desc": "El crédito digital está conectado a tu identidad. No tener secretos para la organización que administra el dinero significa que pueden tomar tu propiedad, censurarte, excluirte y vigilarte.",

    "mc3.privacy.quote": "\"Si renuncias a tu privacidad por completo, la parte que tiene toda la información sobre ti estará extremadamente facilitada para esclavizarte.\"",

    "mc3.exclusion.title": "Exclusión Financiera",
    "mc3.exclusion.desc": "Verificar identidad tiene un costo. Si el usuario no genera suficientes ingresos para justificar el costo del KYC, queda financieramente excluido. No vale la pena para el sistema.",

    "mc3.attacks.title": "Ataques Facilitados por KYC",
    "mc3.attacks.desc": "El gobierno francés perdió el control sobre una lista KYC de compradores de Bitcoin. Esta lista contenía documentos, residencia, cantidad comprada y dirección de retiro. Resultado: secuestros, phishing y chantaje dirigido.",

    "mc3.attack.phishing": "Phishing dirigido",
    "mc3.attack.phishing.desc": "Correos con tu nombre, cantidad y marca de hardware wallet.",
    "mc3.attack.blackmail": "Chantaje",
    "mc3.attack.blackmail.desc": "\"Sé que tienes este coche en esta calle. Puedo dañarte si no me pagas.\"",
    "mc3.attack.kidnapping": "Secuestro",
    "mc3.attack.kidnapping.desc": "Ataques físicos con información precisa sobre la víctima y su riqueza.",

    "mc3.surveillance.quote": "\"La vigilancia digital es como una cárcel: es por tu seguridad. No te hace tan seguro, pero te sientes más seguro a cambio de una total falta de libertad.\"",

    // Quiz tab 1
    "mc3.quiz1.q": "¿Cuál es el principal riesgo de que el dinero digital esté vinculado a tu identidad?",
    "mc3.quiz1.a": "Permite censura, confiscación, vigilancia y exclusión financiera. La entidad que controla el dinero tiene poder total sobre tu propiedad y libertad económica.",

    // FlashCards tab 1
    "mc3.fc.virtualization.front": "¿Qué es la Virtualización del Dinero?",
    "mc3.fc.virtualization.back": "El proceso histórico por el cual el dinero pasó de ser un objeto puramente físico (conchas, oro) a información pura sin contraparte física (crédito digital). Cada paso añadió conveniencia pero también dependencia y pérdida de privacidad.",

    "mc3.fc.devirtualization.front": "¿Qué significa Desvirtualizar el Dinero?",
    "mc3.fc.devirtualization.back": "Retroceder en el proceso de virtualización sin perder las ventajas digitales. Crear un activo digital que sea al portador, escaso, privado y verificable sin terceros — como las conchas u oro, pero en formato digital.",

    // ── TAB 2: CRYPTOGRAPHY ──

    "mc3.symmetric.title": "Criptografía Simétrica (Cifrados)",
    "mc3.symmetric.desc": "El problema original: transmitir un secreto a distancia. La solución antigua fue el cifrado — tomas un mensaje y lo manipulas con una clave. El ejemplo clásico es el Cifrado César.",

    "mc3.caesar.title": "El Cifrado César",
    "mc3.caesar.desc": "Cada letra del mensaje se desplaza 'n' posiciones en el alfabeto. La clave es el número de pasos. Simple pero ilustra el concepto fundamental del cifrado.",

    "mc3.symmetric.problem": "El Problema Fundamental",
    "mc3.symmetric.problem.desc": "Todavía necesitas un canal seguro para intercambiar la clave. Puedes cifrar mensajes después, pero primero Alice y Bob deben encontrarse en persona para compartir la clave secreta. Esto no funciona para el efectivo digital — necesitas pagar a desconocidos.",

    "mc3.asymmetric.title": "Criptografía Asimétrica (Clave Pública)",
    "mc3.asymmetric.desc": "La idea revolucionaria: dividir la llave en dos mitades. Una mitad solo puede girar en una dirección (cifrar), la otra solo en la dirección contraria (descifrar). La mitad pública se comparte con todos. La mitad privada se guarda en secreto.",

    "mc3.asymmetric.advantage": "La Ventaja Clave",
    "mc3.asymmetric.advantage.desc": "No necesitas compartir un secreto privado ni un canal seguro. Solo necesitas una cámara secreta para crear tu clave. Después, cualquiera puede enviarte secretos usando tu clave pública, y solo tú puedes descifrarlos.",

    "mc3.signing.title": "Firmas Digitales",
    "mc3.signing.desc": "El giro inverso: en lugar de cifrar CON la clave pública del receptor (para secreto), Alice firma CON su propia clave privada (para autenticación). Bob verifica con la clave pública de Alice. Si coincide, sabe que solo Alice pudo haberlo firmado.",

    "mc3.signing.analogy": "\"Una firma es cualquier tipo de sello que será muy fácil de hacer para alguien con información secreta, y muy difícil para todos los demás reproducir, pero muy fácil de reconocer.\"",

    "mc3.signing.security": "Seguridad: para falsificar una firma digital por fuerza bruta necesitarías probablemente unos pocos billones de años.",

    // Quiz tab 2
    "mc3.quiz2.q": "¿Cuál es la diferencia fundamental entre criptografía simétrica y asimétrica?",
    "mc3.quiz2.a": "La criptografía simétrica usa la misma clave para cifrar y descifrar (requiere canal seguro previo). La asimétrica usa dos claves diferentes: una pública para cifrar y una privada para descifrar (no requiere canal seguro).",
    "mc3.quiz2.opt_b": "La simétrica usa una clave compartida (requiere canal seguro). La asimétrica usa clave pública y privada (no requiere canal seguro).",

    // FlashCards tab 2
    "mc3.fc.symmetric.front": "¿Qué es la Criptografía Simétrica?",
    "mc3.fc.symmetric.back": "Un sistema donde la misma clave se usa para cifrar y descifrar. Ejemplo: Cifrado César, Enigma. Problema: Alice y Bob deben encontrarse primero para compartir la clave secreta (necesitan un canal seguro).",

    "mc3.fc.asymmetric.front": "¿Qué es la Criptografía Asimétrica?",
    "mc3.fc.asymmetric.back": "Un sistema con dos claves: una pública (compartida con todos) y una privada (secreta). La pública cifra, la privada descifra. No requiere canal seguro previo. Base de Bitcoin.",

    "mc3.fc.signature.front": "¿Qué es una Firma Digital?",
    "mc3.fc.signature.back": "Usar tu clave privada para \"firmar\" un mensaje. Cualquiera con tu clave pública puede verificar que solo tú pudiste haberlo firmado, sin revelar tu clave privada. Bitcoin no usa cifrado, usa firmas digitales.",

    // Cipher Demo labels
    "mc3.cipher.title": "Cifrado César Interactivo",
    "mc3.cipher.input": "Mensaje",
    "mc3.cipher.key": "Clave",
    "mc3.cipher.output": "Resultado",
    "mc3.cipher.encrypt": "Cifrar",
    "mc3.cipher.decrypt": "Descifrar",
    "mc3.cipher.placeholder": "Escribe un mensaje...",
    "mc3.cipher.explanation": "El Cifrado César desplaza cada letra 'n' posiciones. Con clave 3: A→D, B→E, C→F. Es trivial de romper, pero ilustra la idea fundamental: un algoritmo público + una clave secreta.",
    "mc3.cipher.limitation": "⚠ Limitación: Alice y Bob deben intercambiar la clave en persona primero. No funciona para pagar a desconocidos.",

    // KeyPair Demo labels
    "mc3.keypair.title": "Demo: Criptografía Asimétrica",
    "mc3.keypair.generate": "Generar Par de Claves",
    "mc3.keypair.private": "Clave Privada (secreta)",
    "mc3.keypair.public": "Clave Pública (compartida)",
    "mc3.keypair.modeEncrypt": "Cifrado",
    "mc3.keypair.modeSign": "Firma Digital",
    "mc3.keypair.encStep1": "Bob toma el mensaje y la clave pública de Alice",
    "mc3.keypair.encStep2": "La función de cifrado produce texto ilegible",
    "mc3.keypair.encStep3": "El mensaje cifrado viaja por canal inseguro",
    "mc3.keypair.encStep4": "Alice descifra con su clave privada",
    "mc3.keypair.sigStep1": "Alice toma el mensaje y su clave privada",
    "mc3.keypair.sigStep2": "Produce el mensaje original + una firma digital",
    "mc3.keypair.sigStep3": "Ambos viajan por canal inseguro",
    "mc3.keypair.sigStep4": "Bob verifica la firma con la clave pública de Alice",
    "mc3.keypair.next": "Siguiente paso",
    "mc3.keypair.reset": "Reiniciar",
    "mc3.keypair.encSummary": "✓ Solo Alice puede descifrar. No se necesitó canal seguro. Cualquiera con la clave pública de Alice puede enviarle secretos.",
    "mc3.keypair.sigSummary": "✓ Bob está seguro de que el mensaje viene de Alice. No se reveló la clave privada. Bitcoin usa este mecanismo para autorizar transacciones.",

    // ── TAB 3: ECASH & UTXO ──

    "mc3.cypherpunk.title": "La Visión del Criptoanarquismo",
    "mc3.cypherpunk.desc": "Si no sabes dónde vive alguien, cuánta riqueza tiene o quién es, no puedes ir a robarle, esclavizarle o censurarle. La criptografía permite interactuar con seudónimos en línea sin exponer tu identidad física.",

    "mc3.cypherpunk.market": "El Problema del Mercado Digital",
    "mc3.cypherpunk.market.desc": "Los mercados requieren intercambio. Pero la información no es escasa — si te digo un secreto, ahora ambos lo sabemos. El stock-to-flow de la información tiende a cero. Para hacer mercados en Internet necesitamos efectivo digital: información demostrablemente escasa.",

    "mc3.ecash.title": "eCash de David Chaum",
    "mc3.ecash.desc": "El primer intento serio de efectivo digital. Un emisor (banco) en el mundo físico firma IOUs digitales dirigidos a claves públicas. Las transferencias son cadenas de firmas entre seudónimos.",

    "mc3.ecash.blindsig": "Firmas Ciegas (Blind Signatures)",
    "mc3.ecash.blindsig.desc": "Chaum inventó una técnica donde el emisor puede firmar sin saber qué está firmando. El resultado: efectivo digital privado, fungible y al portador. Intentó comercializarlo con DigiCash, pero los bancos rechazaron el esquema — preferían saber todo sobre sus clientes.",

    "mc3.egold.title": "La Lección de e-Gold",
    "mc3.egold.desc": "e-Gold era oro digital regulado, con licencias, usado por millones. El gobierno dijo: \"Ya no\". Arrestaron a los operadores y confiscaron todo. Demostró que cualquier emisor centralizado es un punto único de fallo: puede ser censurado si es grande, o estafarte si es pequeño.",

    "mc3.utxo.title": "El Modelo UTXO y la Privacidad",
    "mc3.utxo.desc": "Bitcoin no usa cuentas como un banco. Usa un modelo de \"billetes\" llamado UTXO (Unspent Transaction Output). Cada UTXO es como un billete individual que puedes gastar. Esto emula las propiedades del efectivo físico en el mundo digital.",

    "mc3.utxo.vs.title": "Cuentas vs UTXO",
    "mc3.utxo.accounts": "Modelo de Cuentas",
    "mc3.utxo.accounts.desc": "Un usuario, una cuenta, todo vinculado a una pseudo-identidad. Baja privacidad. Usado por la banca y la mayoría de altcoins.",
    "mc3.utxo.bills": "Modelo UTXO (Billetes)",
    "mc3.utxo.bills.desc": "Cada transacción crea \"billetes\" nuevos. Puedes crear una identidad nueva por transacción. Mayor privacidad. Usado por Bitcoin.",

    // Quiz tab 3
    "mc3.quiz3.q": "¿Por qué falló el modelo de eCash de David Chaum?",
    "mc3.quiz3.a": "Dependía de un emisor centralizado (banco o empresa). Este punto único de fallo podía ser censurado por gobiernos (como e-Gold) o rechazar el esquema porque los bancos preferían la vigilancia total de sus clientes (como DigiCash).",

    // FlashCards tab 3
    "mc3.fc.ecash.front": "¿Qué era eCash de David Chaum?",
    "mc3.fc.ecash.back": "El primer sistema de efectivo digital (1989). Usaba firmas ciegas para privacidad. Funcionaba con un emisor centralizado que firmaba IOUs digitales. Falló porque dependía de bancos que preferían la vigilancia, y porque el emisor era un punto único de fallo.",

    "mc3.fc.doublespend.front": "¿Qué es el Problema del Doble Gasto?",
    "mc3.fc.doublespend.back": "En el mundo digital, copiar información es trivial. Alice puede enviar el mismo \"billete digital\" a Bob y a sí misma simultáneamente. Sin un mecanismo de verificación, el dinero digital puede ser falsificado infinitamente. eCash lo resolvió con un testigo central; Bitcoin lo resuelve con la blockchain.",

    "mc3.fc.utxo.front": "¿Qué es el Modelo UTXO?",
    "mc3.fc.utxo.back": "UTXO = Unspent Transaction Output (Salida de Transacción No Gastada). Bitcoin no tiene \"cuentas\" con saldos. Tiene \"billetes\" digitales individuales. Cada transacción destruye UTXOs viejos y crea nuevos. Esto mejora la privacidad al emular el modelo de efectivo al portador.",

    // eCash Flow labels
    "mc3.ecash.flow.title": "Flujo de eCash: Del Depósito al Doble Gasto",
    "mc3.ecash.flow.step0": "Emisión: Alice deposita en el emisor",
    "mc3.ecash.flow.step0.desc": "Alice entrega $100 físicos al emisor (banco). El emisor firma un IOU digital dirigido a la clave pública de Alice.",
    "mc3.ecash.flow.step1": "Transferencia: Alice paga a Bob",
    "mc3.ecash.flow.step1.desc": "Alice crea un mensaje firmado transfiriendo el IOU a la clave pública de Bob. Bob no necesita conocer la identidad real de Alice.",
    "mc3.ecash.flow.step2": "Cadena de transferencias",
    "mc3.ecash.flow.step2.desc": "El IOU puede pasar de Bob a Carlos, de Carlos a Eva. Cada transferencia añade una firma a la cadena.",
    "mc3.ecash.flow.step3": "⚠ Problema: Doble Gasto",
    "mc3.ecash.flow.step3.desc": "Alice puede copiar el mensaje y enviarlo a dos personas simultáneamente. En el mundo digital, copiar es trivial. ¡El emisor quebraría!",
    "mc3.ecash.flow.step4": "Solución parcial: Testigo central",
    "mc3.ecash.flow.step4.desc": "El emisor debe co-firmar cada transferencia, verificando que es la primera vez. Funciona, pero reintroduce al tercero de confianza.",
    "mc3.ecash.flow.step5": "Fallo fatal: Punto único de fallo",
    "mc3.ecash.flow.step5.desc": "El emisor centralizado puede ser censurado (e-Gold), puede rechazar el esquema (bancos vs DigiCash), o puede estafar. No escala sin confianza.",
    "mc3.ecash.flow.next": "Siguiente",
    "mc3.ecash.flow.reset": "Reiniciar",
    "mc3.ecash.flow.doubleSpend": "⚠ ¡Doble gasto detectado! Alice envió el mismo billete digital dos veces. Esto es trivial en el mundo digital.",
    "mc3.ecash.flow.centralPoint": "Punto Único de Fallo",

    // Resources
    "mc3.resources.title": "Recursos y Lecturas",
    "mc3.resources.desc": "Textos fundamentales sobre criptografía, cypherpunks y los orígenes del efectivo digital.",
  },

  en: {
    // Metadata
    "mc3.title": "How Bitcoin: Cryptography & Digital Cash",
    "mc3.date": "February 10, 2026",
    "mc3.description": "From symmetric cryptography to digital signatures. Chaum's eCash, the double-spending problem, and the UTXO model. The technical journey toward de-virtualizing money.",
    "mc3.imageAlt": "A cryptographic key and Bitcoin UTXO transaction represented by connected digital blocks.",
    "mc3.subtitle": "Reversing the virtualization of money: cryptography, digital signatures, eCash, and the path to Bitcoin.",
    "mc3.lecture": "Plan B Program — Lecture 3",
    "mc3.speaker": "Speaker: Giacomo Zucco",
    "mc3.location": "CUBO+, El Salvador",
    "mc3.summary": "Money progressively virtualized: from physical objects to pure information tied to identity. This class explores how to reverse that process: symmetric and asymmetric cryptography, digital signatures, Chaum's eCash and why it failed, and the UTXO model as a path to sovereign digital cash.",

    // Cards (landing)
    "mc3.card.virtualization.title": "Virtualization and Privacy",
    "mc3.card.virtualization.desc": "The money virtualization process. Loss of privacy and financial exclusion. The goal: de-virtualize.",
    "mc3.card.cryptography.title": "Cryptography: Symmetric and Asymmetric",
    "mc3.card.cryptography.desc": "Caesar cipher, shared key, the secure channel problem. Asymmetric cryptography and digital signatures. Interactive demos.",
    "mc3.card.ecash.title": "eCash and the Double-Spend Problem",
    "mc3.card.ecash.desc": "David Chaum, blind signatures, DigiCash. Why eCash failed. e-Gold and the single point of failure.",
    "mc3.card.utxo.title": "UTXO Model",
    "mc3.card.utxo.desc": "Digital bills vs accounts. Bitcoin's UTXO model. Privacy and verifiability without third parties.",
    "mc3.card.resources.title": "Resources and Closing",
    "mc3.card.resources.desc": "Readings on cryptography, cypherpunks, and the origins of digital cash.",

    // Tabs
    "mc3.tab.virtualization": "Virtualization",
    "mc3.tab.crypto": "Cryptography",
    "mc3.tab.ecash": "eCash & UTXO",

    // ── TAB 1: VIRTUALIZATION & PRIVACY ──

    "mc3.intro.title": "Recap: The Evolution of Money",
    "mc3.intro.desc": "In the previous class we traced the historical journey of money: from collectibles to coins, from coins to banknotes, from banknotes to digital credit. Each step added convenience but also dependence on third parties.",

    "mc3.virtual.title": "The Virtualization Process",
    "mc3.virtual.desc": "Money progressively \"virtualized.\" First a purely physical object (shells). Then a physical object with certified information on top (coins). Then paper representing a virtual debt (banknotes). Finally, pure information with no physical counterpart (digital credit).",

    "mc3.devirtual.title": "The Goal: De-virtualize Money",
    "mc3.devirtual.desc": "Can we go back without losing the advantages? The proposed journey: from digital social credit to digital cash (digital banknotes), then to digital coins, and finally to digital collectibles — while keeping the convenience of the digital world.",

    "mc3.devirtual.step1": "Digital Cash",
    "mc3.devirtual.step1.desc": "Like a digital banknote: bearer, private, no identity linked.",
    "mc3.devirtual.step2": "Digital Coin",
    "mc3.devirtual.step2.desc": "No reliance on a third party to return value. Not connected to credit.",
    "mc3.devirtual.step3": "Digital Collectible",
    "mc3.devirtual.step3.desc": "No mint needed. Directly verifiable, like weighing gold or counting shells.",

    "mc3.privacy.title": "The Privacy Problem",
    "mc3.privacy.desc": "Digital credit is linked to your identity. Having no secrets from the organization managing the money means they can seize your property, censor you, exclude you, and surveil you.",

    "mc3.privacy.quote": "\"If you give up your privacy completely, the party that has all the information about you will be extremely facilitated to enslave you.\"",

    "mc3.exclusion.title": "Financial Exclusion",
    "mc3.exclusion.desc": "Verifying identity has a cost. If the user doesn't generate enough revenue to justify the KYC cost, they're financially excluded. They're simply not worth it for the system.",

    "mc3.attacks.title": "Attacks Enabled by KYC",
    "mc3.attacks.desc": "The French government lost control over a KYC list of Bitcoin buyers. This list contained documents, residence, amount purchased, and withdrawal address. Result: kidnappings, phishing, and targeted blackmail.",

    "mc3.attack.phishing": "Targeted Phishing",
    "mc3.attack.phishing.desc": "Emails with your name, amount, and hardware wallet brand.",
    "mc3.attack.blackmail": "Blackmail",
    "mc3.attack.blackmail.desc": "\"I know you have this car on this street. I can hurt you if you don't pay me.\"",
    "mc3.attack.kidnapping": "Kidnapping",
    "mc3.attack.kidnapping.desc": "Physical attacks with precise information about the victim and their wealth.",

    "mc3.surveillance.quote": "\"Digital surveillance is like a prison: it's for your safety. It doesn't really make you that safe, but you feel safer in exchange for a total lack of freedom.\"",

    // Quiz tab 1
    "mc3.quiz1.q": "What is the main risk of digital money being linked to your identity?",
    "mc3.quiz1.a": "It enables censorship, confiscation, surveillance, and financial exclusion. The entity controlling the money has total power over your property and economic freedom.",

    // FlashCards tab 1
    "mc3.fc.virtualization.front": "What is the Virtualization of Money?",
    "mc3.fc.virtualization.back": "The historical process by which money went from being a purely physical object (shells, gold) to pure information with no physical counterpart (digital credit). Each step added convenience but also dependence and loss of privacy.",

    "mc3.fc.devirtualization.front": "What does De-virtualizing Money mean?",
    "mc3.fc.devirtualization.back": "Going back in the virtualization process without losing digital advantages. Creating a digital asset that is bearer, scarce, private, and verifiable without third parties — like shells or gold, but in digital format.",

    // ── TAB 2: CRYPTOGRAPHY ──

    "mc3.symmetric.title": "Symmetric Cryptography (Ciphers)",
    "mc3.symmetric.desc": "The original problem: transmitting a secret at distance. The ancient solution was encryption — you take a message and manipulate it with a key. The classic example is the Caesar Cipher.",

    "mc3.caesar.title": "The Caesar Cipher",
    "mc3.caesar.desc": "Each letter of the message is shifted 'n' positions in the alphabet. The key is the number of steps. Simple but illustrates the fundamental concept of encryption.",

    "mc3.symmetric.problem": "The Fundamental Problem",
    "mc3.symmetric.problem.desc": "You still need a secure channel to exchange the key. You can encrypt messages afterwards, but first Alice and Bob must meet in person to share the secret key. This doesn't work for digital cash — you need to pay strangers.",

    "mc3.asymmetric.title": "Asymmetric Cryptography (Public Key)",
    "mc3.asymmetric.desc": "The revolutionary idea: split the key into two halves. One half can only turn one way (encrypt), the other only the opposite way (decrypt). The public half is shared with everyone. The private half is kept secret.",

    "mc3.asymmetric.advantage": "The Key Advantage",
    "mc3.asymmetric.advantage.desc": "You don't need to share a private secret or a secure channel. You only need a secret chamber to create your key. After that, anyone can send you secrets using your public key, and only you can decrypt them.",

    "mc3.signing.title": "Digital Signatures",
    "mc3.signing.desc": "The reverse twist: instead of encrypting WITH the recipient's public key (for secrecy), Alice signs WITH her own private key (for authentication). Bob verifies with Alice's public key. If it matches, he knows only Alice could have signed it.",

    "mc3.signing.analogy": "\"A signature is any kind of seal that will be very easy to make for someone with secret information, and very hard for everyone else to reproduce, but very easy to recognize.\"",

    "mc3.signing.security": "Security: to forge a digital signature by brute force you'd probably need a few trillion years.",

    // Quiz tab 2
    "mc3.quiz2.q": "What is the fundamental difference between symmetric and asymmetric cryptography?",
    "mc3.quiz2.a": "Symmetric cryptography uses the same key for encryption and decryption (requires a prior secure channel). Asymmetric uses two different keys: a public one to encrypt and a private one to decrypt (no secure channel needed).",
    "mc3.quiz2.opt_b": "Symmetric uses one shared key (requires secure channel). Asymmetric uses public and private keys (no secure channel needed).",

    // FlashCards tab 2
    "mc3.fc.symmetric.front": "What is Symmetric Cryptography?",
    "mc3.fc.symmetric.back": "A system where the same key is used to encrypt and decrypt. Example: Caesar Cipher, Enigma. Problem: Alice and Bob must first meet to share the secret key (they need a secure channel).",

    "mc3.fc.asymmetric.front": "What is Asymmetric Cryptography?",
    "mc3.fc.asymmetric.back": "A system with two keys: a public one (shared with everyone) and a private one (secret). The public key encrypts, the private key decrypts. No prior secure channel needed. The basis of Bitcoin.",

    "mc3.fc.signature.front": "What is a Digital Signature?",
    "mc3.fc.signature.back": "Using your private key to \"sign\" a message. Anyone with your public key can verify that only you could have signed it, without revealing your private key. Bitcoin doesn't use encryption, it uses digital signatures.",

    // Cipher Demo labels
    "mc3.cipher.title": "Interactive Caesar Cipher",
    "mc3.cipher.input": "Message",
    "mc3.cipher.key": "Key",
    "mc3.cipher.output": "Result",
    "mc3.cipher.encrypt": "Encrypt",
    "mc3.cipher.decrypt": "Decrypt",
    "mc3.cipher.placeholder": "Type a message...",
    "mc3.cipher.explanation": "The Caesar Cipher shifts each letter 'n' positions. With key 3: A→D, B→E, C→F. It's trivial to break, but illustrates the fundamental idea: a public algorithm + a secret key.",
    "mc3.cipher.limitation": "⚠ Limitation: Alice and Bob must exchange the key in person first. Doesn't work for paying strangers.",

    // KeyPair Demo labels
    "mc3.keypair.title": "Demo: Asymmetric Cryptography",
    "mc3.keypair.generate": "Generate Key Pair",
    "mc3.keypair.private": "Private Key (secret)",
    "mc3.keypair.public": "Public Key (shared)",
    "mc3.keypair.modeEncrypt": "Encryption",
    "mc3.keypair.modeSign": "Digital Signature",
    "mc3.keypair.encStep1": "Bob takes the message and Alice's public key",
    "mc3.keypair.encStep2": "The encryption function produces illegible text",
    "mc3.keypair.encStep3": "The encrypted message travels over an insecure channel",
    "mc3.keypair.encStep4": "Alice decrypts with her private key",
    "mc3.keypair.sigStep1": "Alice takes the message and her private key",
    "mc3.keypair.sigStep2": "Produces the original message + a digital signature",
    "mc3.keypair.sigStep3": "Both travel over an insecure channel",
    "mc3.keypair.sigStep4": "Bob verifies the signature with Alice's public key",
    "mc3.keypair.next": "Next step",
    "mc3.keypair.reset": "Reset",
    "mc3.keypair.encSummary": "✓ Only Alice can decrypt. No secure channel was needed. Anyone with Alice's public key can send her secrets.",
    "mc3.keypair.sigSummary": "✓ Bob is sure the message came from Alice. The private key was not revealed. Bitcoin uses this mechanism to authorize transactions.",

    // ── TAB 3: ECASH & UTXO ──

    "mc3.cypherpunk.title": "The Cryptoanarchist Vision",
    "mc3.cypherpunk.desc": "If you don't know where someone lives, how much wealth they have, or who they are, you can't go rob, enslave, or censor them. Cryptography allows interacting with pseudonyms online without exposing your physical identity.",

    "mc3.cypherpunk.market": "The Digital Market Problem",
    "mc3.cypherpunk.market.desc": "Markets require exchange. But information is not scarce — if I tell you a secret, now we both know it. The stock-to-flow of information tends to zero. To make markets on the Internet we need digital cash: provably scarce information.",

    "mc3.ecash.title": "David Chaum's eCash",
    "mc3.ecash.desc": "The first serious attempt at digital cash. An issuer (bank) in the physical world signs digital IOUs addressed to public keys. Transfers are chains of signatures between pseudonyms.",

    "mc3.ecash.blindsig": "Blind Signatures",
    "mc3.ecash.blindsig.desc": "Chaum invented a technique where the issuer can sign without knowing what it's signing. The result: private, fungible, bearer digital cash. He tried to commercialize it with DigiCash, but banks rejected the scheme — they preferred knowing everything about their customers.",

    "mc3.egold.title": "The e-Gold Lesson",
    "mc3.egold.desc": "e-Gold was regulated digital gold, fully licensed, used by millions. The government said: \"No more.\" They arrested operators and confiscated everything. It proved that any centralized issuer is a single point of failure: it can be censored if big, or scam you if small.",

    "mc3.utxo.title": "The UTXO Model and Privacy",
    "mc3.utxo.desc": "Bitcoin doesn't use accounts like a bank. It uses a \"bills\" model called UTXO (Unspent Transaction Output). Each UTXO is like an individual bill you can spend. This emulates the properties of physical cash in the digital world.",

    "mc3.utxo.vs.title": "Accounts vs UTXO",
    "mc3.utxo.accounts": "Account Model",
    "mc3.utxo.accounts.desc": "One user, one account, everything linked to a pseudo-identity. Low privacy. Used by banking and most altcoins.",
    "mc3.utxo.bills": "UTXO Model (Bills)",
    "mc3.utxo.bills.desc": "Each transaction creates new \"bills.\" You can create a new identity per transaction. Higher privacy. Used by Bitcoin.",

    // Quiz tab 3
    "mc3.quiz3.q": "Why did David Chaum's eCash model fail?",
    "mc3.quiz3.a": "It depended on a centralized issuer (bank or company). This single point of failure could be censored by governments (like e-Gold), could reject the scheme because banks preferred total surveillance of their customers (like DigiCash), or could scam.",

    // FlashCards tab 3
    "mc3.fc.ecash.front": "What was David Chaum's eCash?",
    "mc3.fc.ecash.back": "The first digital cash system (1989). Used blind signatures for privacy. Worked with a centralized issuer signing digital IOUs. Failed because it depended on banks that preferred surveillance, and because the issuer was a single point of failure.",

    "mc3.fc.doublespend.front": "What is the Double-Spending Problem?",
    "mc3.fc.doublespend.back": "In the digital world, copying information is trivial. Alice can send the same \"digital bill\" to Bob and to herself simultaneously. Without a verification mechanism, digital money can be counterfeited infinitely. eCash solved it with a central witness; Bitcoin solves it with the blockchain.",

    "mc3.fc.utxo.front": "What is the UTXO Model?",
    "mc3.fc.utxo.back": "UTXO = Unspent Transaction Output. Bitcoin doesn't have \"accounts\" with balances. It has individual digital \"bills.\" Each transaction destroys old UTXOs and creates new ones. This improves privacy by emulating the bearer cash model.",

    // eCash Flow labels
    "mc3.ecash.flow.title": "eCash Flow: From Deposit to Double Spend",
    "mc3.ecash.flow.step0": "Issuance: Alice deposits with the issuer",
    "mc3.ecash.flow.step0.desc": "Alice hands $100 physical cash to the issuer (bank). The issuer signs a digital IOU addressed to Alice's public key.",
    "mc3.ecash.flow.step1": "Transfer: Alice pays Bob",
    "mc3.ecash.flow.step1.desc": "Alice creates a signed message transferring the IOU to Bob's public key. Bob doesn't need to know Alice's real identity.",
    "mc3.ecash.flow.step2": "Chain of transfers",
    "mc3.ecash.flow.step2.desc": "The IOU can pass from Bob to Carlos, from Carlos to Eva. Each transfer adds a signature to the chain.",
    "mc3.ecash.flow.step3": "⚠ Problem: Double Spending",
    "mc3.ecash.flow.step3.desc": "Alice can copy the message and send it to two people simultaneously. In the digital world, copying is trivial. The issuer would go bankrupt!",
    "mc3.ecash.flow.step4": "Partial solution: Central witness",
    "mc3.ecash.flow.step4.desc": "The issuer must co-sign each transfer, verifying it's the first time. Works, but reintroduces the trusted third party.",
    "mc3.ecash.flow.step5": "Fatal flaw: Single point of failure",
    "mc3.ecash.flow.step5.desc": "The centralized issuer can be censored (e-Gold), can reject the scheme (banks vs DigiCash), or can scam. Doesn't scale without trust.",
    "mc3.ecash.flow.next": "Next",
    "mc3.ecash.flow.reset": "Reset",
    "mc3.ecash.flow.doubleSpend": "⚠ Double spend detected! Alice sent the same digital bill twice. This is trivial in the digital world.",
    "mc3.ecash.flow.centralPoint": "Single Point of Failure",

    // Resources
    "mc3.resources.title": "Resources & Readings",
    "mc3.resources.desc": "Foundational texts on cryptography, cypherpunks, and the origins of digital cash.",
  },
};
