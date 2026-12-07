// ═══════════════════════════════════════════════════════════════════════════
// 📚 RECAP #4: Where Bitcoin — Dónde Bitcoin (4-where-bitcoin)
// ═══════════════════════════════════════════════════════════════════════════

export const recap4Translations = {
  es: {
    // Metadata
    "mc4.title": "Dónde Bitcoin: Blockchain, Minería y Lightning",
    "mc4.date": "12 Febrero 2026",
    "mc4.description": "De la cadena de tiempo a Lightning Network. Árboles de Merkle, prueba de trabajo, halving, ajuste de dificultad, el problema de escalabilidad y segundas capas.",
    "mc4.imageAlt": "Minería de Bitcoin y nodos conectados por una cadena temporal hacia comunidades globales.",
    "mc4.subtitle": "Blockchain como cadena de tiempo, minería, la ecuación del halving, el dilema de escalabilidad y la solución de Lightning Network.",
    "mc4.lecture": "Plan B Program — Lecture 4",
    "mc4.speaker": "Ponente: Giacomo Zucco",
    "mc4.location": "CUBO+, El Salvador",
    "mc4.summary": "La blockchain de Bitcoin es una cadena de tiempo descentralizada. Esta clase explora los árboles de Merkle, la prueba de trabajo, la ecuación del halving, el ajuste de dificultad, el dilema de escalabilidad (modelo de la bañera) y Lightning Network como solución de segunda capa.",
    "mc4.card.timechain.title": "Timechain y Árboles de Merkle",
    "mc4.card.timechain.desc": "Blockchain como cadena de tiempo. El modelo del periódico. Árboles de Merkle para verificación eficiente.",
    "mc4.card.mining.title": "Minería, Halving y Dificultad",
    "mc4.card.mining.desc": "Proof of Work, la ecuación de 21 millones, halving cada 210k bloques. Ajuste de dificultad.",
    "mc4.card.scalability.title": "Escalabilidad: El Modelo de la Bañera",
    "mc4.card.scalability.desc": "Bloques pequeños vs grandes. El trade-off entre custodia y validación centralizada.",
    "mc4.card.lightning.title": "Lightning Network",
    "mc4.card.lightning.desc": "Canales de pago, HTLCs, routing, multipath y privacidad.",
    "mc4.card.adoption.title": "Adopción y Volatilidad",
    "mc4.card.adoption.desc": "Power Law, Gresham, ciclos de precio y Tether.",
    "mc4.card.resources.title": "Recursos",
    "mc4.card.resources.desc": "Lecturas y próximos pasos.",
    // Tabs
    "mc4.tab.timechain": "Timechain",
    "mc4.tab.mining": "Minería & Escasez",
    "mc4.tab.scalability": "Escalabilidad",
    "mc4.tab.adoption": "Adopción",

    // ── TAB 1: TIMECHAIN ──

    "mc4.recap.title": "Repaso del Viaje",
    "mc4.recap.desc": "Empezamos con 'Por qué Bitcoin': de coleccionables a dinero fiduciario digital. Argumentamos que era malo para la privacidad. Pasamos a eCash. Argumentamos que era malo por la censura. Pasamos a Reusable Proof of Work. Argumentamos que era malo por la falta de una cronología confiable. Y pasamos a una blockchain.",

    "mc4.timechain.title": "Blockchain = Cadena de Tiempo",
    "mc4.timechain.desc": "Satoshi nunca usó la palabra 'blockchain'. En el white paper habla de 'chain of blocks'. En el código lo llamó 'time chain' (cadena de tiempo). La idea es que esta cadena es una cronología. Luego la gente empezó a decir 'blockchain' y se convirtió en una palabra de moda para cualquier cosa.",
    "mc4.timechain.hype": "Incluso Disney creó su propia blockchain (Dragon Chain). Una empresa puso 'blockchain' en su nombre y las acciones se dispararon. Fue un gran hype. Ahora finalmente está casi muerto y volvemos a la definición original de Satoshi.",

    "mc4.timestamp.title": "Timestamps y el Modelo del Periódico",
    "mc4.timestamp.desc": "El problema original: timestamping. Los anuncios clasificados en periódicos permitían publicar documentos como prueba del tiempo. Cambiar la historia requeriría retirar todas las copias y convencer al editor de imprimir una versión falsa. Es bastante bueno como timestamping.",

    "mc4.timestamp.problems": "Problemas del Periódico",
    "mc4.timestamp.privacy": "Falta de privacidad: tienes que compartir tu documento.",
    "mc4.timestamp.scale": "Escalabilidad: si tienes miles de personas, necesitas una página enorme llena de hashes aleatorios.",

    "mc4.merkle.title": "La Solución del Árbol de Merkle",
    "mc4.merkle.desc": "Un árbol de Merkle es una construcción donde hasheas documentos en pares, luego hasheas los hashes, hasta obtener una única raíz. Para probar un documento, solo necesitas publicar la raíz en el periódico. Con millones de documentos, solo necesitas unas pocas pruebas.",

    "mc4.hashchain.title": "La Cadena de Hash",
    "mc4.hashchain.desc": "Si añades el hash del día anterior a la raíz de hoy, cambiar un periódico de hace dos años requiere cambiar todos los periódicos desde ese día en adelante. Eso se vuelve enormemente caro. Guard Time ya hacía esto desde principios de los 2000.",

    // Merkle Tree Demo labels
    "mc4.merkle.demo.title": "Árbol de Merkle Interactivo",
    "mc4.merkle.demo.documents": "Documentos",
    "mc4.merkle.demo.hashOf": "Hash de",
    "mc4.merkle.demo.root": "Raíz de Merkle",
    "mc4.merkle.demo.rootExplanation": "Solo la raíz necesita publicarse en el periódico. Con millones de documentos, se necesitan muy pocas pruebas para verificar cualquiera de ellos.",
    "mc4.merkle.demo.proofTitle": "Prueba de inclusión para",
    "mc4.merkle.demo.proofExplanation": "Para probar este documento, solo necesitas estos hashes como evidencia, más la raíz publicada. No necesitas descargar todos los documentos.",
    "mc4.merkle.demo.chainTitle": "Cadena de Hash (Hash Chain)",
    "mc4.merkle.demo.chainExplanation": "Cada raíz incluye el hash de la raíz anterior. Para falsificar un día, debes recalcular todos los días posteriores. Esto es computacionalmente prohibitivo.",
    "mc4.merkle.demo.tapDoc": "Selecciona un documento para ver su prueba de inclusión",

    // Quiz tab 1
    "mc4.quiz1.q": "¿Por qué Satoshi llamó a la blockchain 'time chain' (cadena de tiempo)?",
    "mc4.quiz1.a": "Porque su función principal es establecer una cronología confiable y descentralizada de las transacciones. Cada bloque es un timestamp que prueba que las transacciones existieron en ese momento, encadenados para hacer que cambiar el pasado sea prohibitivamente caro.",

    // FlashCards tab 1
    "mc4.fc.timechain.front": "¿Qué es la Cadena de Tiempo (Timechain)?",
    "mc4.fc.timechain.back": "El nombre original de Satoshi para la blockchain. Una cadena de pruebas de trabajo donde cada bloque incluye una raíz de Merkle de las transacciones y el hash del bloque anterior, creando una cronología inmutable.",

    "mc4.fc.merkle.front": "¿Qué es un Árbol de Merkle?",
    "mc4.fc.merkle.back": "Una estructura donde los datos se hashean en pares recursivamente hasta obtener una única raíz. Permite probar la inclusión de cualquier dato con solo log(n) pruebas, sin necesitar todos los datos. Bitcoin lo usa para incluir miles de transacciones en un solo hash.",

    // ── TAB 2: MINING & SCARCITY ──

    "mc4.pow.title": "Prueba de Trabajo como Periódico",
    "mc4.pow.desc": "¿Podemos confiar en los periódicos? No a largo plazo. La intuición brillante de Satoshi: reutilizar la prueba de trabajo no solo para crear escasez en el activo, sino también para crear escasez en la cronología. Si ya usamos PoW para la emisión, ¿podemos usarla para reemplazar el periódico?",

    "mc4.pow.reuse": "Reutilización de la Prueba de Trabajo",
    "mc4.pow.reuse.desc": "En cada prueba de trabajo, incluyes la raíz de Merkle de todas las transacciones que ves, más la raíz del bloque anterior. Reemplazas completamente al periódico. El PoW es la función de costo que hace que cambiar el pasado sea prohibitivamente caro.",

    "mc4.fees.title": "Tarifas (Fees)",
    "mc4.fees.desc": "¿Por qué alguien haría este trabajo? El periódico lo hacía porque le pagabas. En Bitcoin, la tarifa de transacción es la diferencia entre las entradas y las salidas. Si incluyes transacciones en tu prueba de trabajo, cobras todas las tarifas. Este es el incentivo.",

    "mc4.mining.title": "Minería",
    "mc4.mining.desc": "Satoshi usó el término 'mining' como analogía: extraer oro del suelo. Pero el minero no solo extrae nuevas monedas (recompensa de bloque), también recoge el 'polvo de oro' de todas las transacciones (tarifas). Incentivo dual: emisión + tarifas.",

    "mc4.bitgold.title": "Bit Gold y el Problema del Voto",
    "mc4.bitgold.desc": "Nick Szabo propuso Bit Gold (1999-2006): una red de computadoras votando sobre la historia usando PoW como coeficiente de voto. El problema: en un sistema abierto, Alicia puede crear 1,000 nodos falsos y votar por su propia cronología.",

    "mc4.pos.title": "Proof of Stake: Por qué No Funciona",
    "mc4.pos.desc": "En lugar de PoW, seleccionas votantes basándote en cuánto dinero han bloqueado. Pero esto es circular: necesitas una cronología para saber quién bloqueó dinero, y la cronología depende de los votantes. No te cuesta nada votar en cronologías diferentes. Andrew Poelstra lo probó matemáticamente en 2015.",

    "mc4.halving.title": "El Halving y la Ecuación de Satoshi",
    "mc4.halving.desc": "Cada 210,000 bloques, la recompensa se divide por dos. Los primeros 210,000 bloques: 50 BTC. Los siguientes: 25 BTC. Luego 12.5, 6.25... hasta llegar a 1 satoshi y después cero. Esta serie converge a exactamente 21 millones de BTC.",
    "mc4.halving.current": "Post-halving 2024: la recompensa actual es 3.125 BTC por bloque. La dificultad superó 148T hashes en 2025; el hashrate alcanzó récords de ~1.150 TH/s.",

    "mc4.satoshi.title": "Satoshis y Bitcoins",
    "mc4.satoshi.desc": "El satoshi es la unidad fundamental e indivisible del protocolo, como un átomo de oro. El bitcoin (100 millones de satoshis) es una unidad convencional, como un gramo de oro. Puedes medir en gramos, kilos o toneladas, pero no puedes tener medio átomo.",

    "mc4.scarcity.title": "Escasez Absoluta",
    "mc4.scarcity.desc": "Sin el halving, la inflación disminuiría pero nunca se detendría. Con el halving, la serie converge: 2.1 cuatrillones de satoshis = 21 millones de BTC. El stock-to-flow se vuelve infinito cuando el flujo llega a cero. Escasez absoluta.",

    "mc4.difficulty.title": "El Ajuste de Dificultad",
    "mc4.difficulty.desc": "Cada 2,016 bloques, el sistema compara el tiempo real con el esperado (2 semanas). Si los bloques llegan muy rápido, aumenta la dificultad. Si llegan lentos, la reduce. Esto mantiene ~10 minutos por bloque y hace que cada halving ocurra ~cada 4 años.",

    "mc4.difficulty.orphans": "Ramas Huérfanas",
    "mc4.difficulty.orphans.desc": "Si los bloques llegan cada milisegundo, no hay tiempo para que la red acuerde el último bloque. Mucho trabajo se desperdicia. Solo los mineros gigantes sobreviven. El ajuste de dificultad previene esta centralización.",

    // Quiz tab 2
    "mc4.quiz2.q": "¿Por qué es necesario el halving para lograr escasez absoluta?",
    "mc4.quiz2.a": "Sin el halving, la emisión disminuiría pero nunca llegaría a cero, resultando en una oferta infinita. El halving crea una serie geométrica convergente que produce exactamente 21 millones de BTC, haciendo que el flujo de emisión eventualmente sea cero y el stock-to-flow infinito.",

    // FlashCards tab 2
    "mc4.fc.mining.front": "¿Qué es la Minería de Bitcoin?",
    "mc4.fc.mining.back": "El proceso de crear pruebas de trabajo que incluyen transacciones en la cadena de tiempo. El minero recibe dos incentivos: la recompensa de bloque (nuevos BTC) y las tarifas de las transacciones incluidas. Eventualmente, solo quedarán las tarifas.",

    "mc4.fc.halving.front": "¿Qué es el Halving?",
    "mc4.fc.halving.back": "Cada 210,000 bloques (~4 años), la recompensa por bloque se divide por dos. Esto crea escasez absoluta: la serie converge a 21 millones de BTC. El último satoshi se minará alrededor del año 2140.",

    "mc4.fc.difficulty.front": "¿Qué es el Ajuste de Dificultad?",
    "mc4.fc.difficulty.back": "Cada 2,016 bloques, Bitcoin ajusta automáticamente la dificultad de minería para mantener ~10 minutos por bloque. Si se agrega más poder de cómputo, la dificultad sube. Si se retira, baja. Es uno de los inventos más brillantes de Satoshi.",

    // Halving Chart labels
    "mc4.halving.chart.title": "Cronograma del Halving",
    "mc4.halving.chart.epoch": "Época",
    "mc4.halving.chart.reward": "Recompensa/Bloque",
    "mc4.halving.chart.totalSupply": "Oferta Acumulada",
    "mc4.halving.chart.sats": "sats",
    "mc4.halving.chart.btc": "BTC",
    "mc4.halving.chart.year": "Año",
    "mc4.halving.chart.remaining": "Restante",
    "mc4.halving.chart.maxSupply": "Oferta Máxima",
    "mc4.halving.chart.halvingExplanation": "Cada ~4 años la recompensa se divide por dos. Los primeros 210,000 bloques dieron 50 BTC cada uno. Los siguientes 210,000 dieron 25 BTC, y así sucesivamente hasta llegar a cero.",
    "mc4.halving.chart.convergence": "La serie matemática converge a exactamente 2,100,000,000,000,000 satoshis = 21,000,000 BTC. No es infinita. Es finita y predecible.",

    // ── TAB 3: SCALABILITY ──

    "mc4.exclusion.title": "El Problema de la Exclusión",
    "mc4.exclusion.desc": "En un sistema de timestamping (Guard Time), solo necesitas probar inclusión: que tu documento existe. Con Bitcoin, además necesitas probar exclusión: que NO existe otra transacción gastando las mismas monedas. Esto requiere que cada participante descargue cada transacción jamás realizada.",

    "mc4.exclusion.inclusion": "Prueba de Inclusión",
    "mc4.exclusion.inclusion.desc": "Fácil con árboles de Merkle: solo necesitas log(n) hashes. Guard Time escalaba perfectamente con un hash por día para millones de clientes.",
    "mc4.exclusion.exclusion": "Prueba de Exclusión",
    "mc4.exclusion.exclusion.desc": "Mucho más difícil: para estar seguro de que no hay doble gasto, debes ver TODAS las transacciones. Esto no escala. En el año 2300, tendrías que descargar cada transacción desde 2009.",

    "mc4.bathtub.title": "La Bañera de Escalabilidad",
    "mc4.bathtub.desc": "Bloques muy pequeños = enviar es caro (solo los ricos pueden transaccionar on-chain, los demás delegan como en un banco). Bloques muy grandes = recibir es caro (solo grandes centros de datos pueden verificar, volvemos a una casa de moneda central). Es un dilema sin solución on-chain.",

    "mc4.bathtub.left": "Bloques Pequeños → Banco Custodiado",
    "mc4.bathtub.left.desc": "Solo ~10 instituciones tienen claves. Todos abren cuentas con Coinbase, Fidelity, Bank of America. Volvemos al escenario bancario.",
    "mc4.bathtub.right": "Bloques Grandes → Casa de Moneda Central",
    "mc4.bathtub.right.desc": "Solo ~10 centros de datos pueden verificar. Tienes tus claves pero debes preguntar a Amazon/Google si tu transacción es válida.",

    "mc4.blockchain.bad": "Blockchain Mala, Mal Necesario",
    "mc4.blockchain.bad.desc": "La mayor parte del hype fue 'blockchain sin Bitcoin'. La realidad es que necesitamos Bitcoin sin la blockchain siempre que sea posible. Mala para la privacidad, mala para la escalabilidad, mala para la velocidad. Pero necesaria. ¿Podemos minimizar su uso?",

    // Bathtub Slider labels
    "mc4.bathtub.slider.title": "Simulador de la Bañera de Escalabilidad",
    "mc4.bathtub.slider.blockSize": "Tamaño de Bloque",
    "mc4.bathtub.slider.tiny": "Diminuto",
    "mc4.bathtub.slider.huge": "Enorme",
    "mc4.bathtub.slider.sendCost": "Costo de Enviar",
    "mc4.bathtub.slider.receiveCost": "Costo de Verificar",
    "mc4.bathtub.slider.custodyKeys": "Custodian Claves",
    "mc4.bathtub.slider.verifyNodes": "Pueden Verificar",
    "mc4.bathtub.slider.leftTitle": "Régimen Bancario",
    "mc4.bathtub.slider.leftDesc": "Tarifas altísimas. Solo instituciones ricas transaccionan on-chain. El resto delega custodia como en un banco tradicional.",
    "mc4.bathtub.slider.rightTitle": "Régimen de Casa de Moneda",
    "mc4.bathtub.slider.rightDesc": "Todos pueden enviar, pero solo centros de datos gigantes pueden verificar. Debes confiar en ellos para saber si recibiste dinero real.",
    "mc4.bathtub.slider.sweetSpot": "Zona Balanceada + Segundas Capas",
    "mc4.bathtub.slider.sweetSpotDesc": "Bloques moderados permiten verificación razonable. Las segundas capas (Lightning) resuelven el costo de enviar sin sacrificar la verificación.",

    // Quiz tab 3
    "mc4.quiz3.q": "¿Cuál es el dilema fundamental de escalabilidad de Bitcoin on-chain?",
    "mc4.quiz3.a": "Bloques pequeños hacen que enviar sea caro (exclusión financiera para usuarios comunes). Bloques grandes hacen que verificar/recibir sea caro (centralización en pocos nodos). No hay solución puramente on-chain; se necesitan segundas capas como Lightning Network.",

    // FlashCards tab 3
    "mc4.fc.bathtub.front": "¿Qué es la 'Bañera de Escalabilidad'?",
    "mc4.fc.bathtub.back": "El dilema entre bloques pequeños (enviar caro, verificar barato) y bloques grandes (enviar barato, verificar caro). Ambos extremos llevan a centralización: en custodia (izquierda) o en verificación (derecha). La solución: bloques moderados + segundas capas.",

    "mc4.fc.exclusion.front": "¿Qué es una Prueba de Exclusión?",
    "mc4.fc.exclusion.back": "Demostrar que NO existe una transacción contradictoria que gaste las mismas monedas. A diferencia de una prueba de inclusión (fácil con Merkle), la exclusión requiere ver TODAS las transacciones. Este es el cuello de botella de escalabilidad de Bitcoin.",

    // ── TAB 4: ADOPTION (Lightning + Volatility + Tether) ──

    "mc4.lightning.title": "Lightning Network: Segundas Capas",
    "mc4.lightning.desc": "On-chain es genial para cantidades grandes y si puedes esperar. Pero si quieres rapidez o bajo costo, on-chain es terrible. Lightning resuelve esto con canales de pago fuera de la cadena.",

    "mc4.routing.title": "Enrutamiento (Routing)",
    "mc4.routing.desc": "No necesitas un canal con cada persona. Abres canales con unos pocos, ellos con otros, y con un promedio de 3 conexiones por nodo puedes alcanzar toda la economía. Como los 'seis grados de Kevin Bacon': en promedio, 7 saltos para llegar a cualquiera.",

    "mc4.htlc.title": "HTLCs: Contratos Atómicos",
    "mc4.htlc.desc": "Un contrato inteligente que dice: 'Te doy esta transacción firmada, Bob, pero solo si pruebas que hiciste lo mismo con Carlos'. La cadena es atómica: o todas funcionan o ninguna. No necesitas confiar en nadie del camino.",

    "mc4.multipath.title": "Multicamino (Multipath)",
    "mc4.multipath.desc": "Si tu canal con Bob tiene capacidad de 2 BTC pero necesitas enviar 3, divides el pago por múltiples rutas. El pago se ramifica como un rayo y se reúne en el destino. Por eso se llama Lightning Network.",

    "mc4.lightning.privacy": "Privacidad en Lightning",
    "mc4.lightning.privacy.desc": "Carlos no sabe que está enrutando un pago entre Alice y Zoe. Solo sabe que Bob le pide que pague a Diana. Con Blinded Paths, ni siquiera el remitente conoce la ruta completa. Nadie sabe a dónde va el dinero.",

    "mc4.ptlc.title": "De HTLC a PTLC",
    "mc4.ptlc.desc": "En HTLC, todos comparten el mismo hash secreto (un gobierno espiando toda la ruta podría reconstruir el pago). En PTLC, cada salto usa un número diferente. Privacidad mucho mayor.",

    // Lightning Route Demo labels
    "mc4.lightning.demo.title": "Demo: Enrutamiento Lightning",
    "mc4.lightning.demo.step0": "Alice quiere pagar a Zoe",
    "mc4.lightning.demo.step0.desc": "Alice no tiene canal directo con Zoe. Pero tiene canales con Bob, y Bob tiene con Diana, que conecta con Zoe.",
    "mc4.lightning.demo.step1": "Salto 1: Alice → Bob",
    "mc4.lightning.demo.step1.desc": "Alice crea un HTLC: 'Bob, te pago si pruebas que enrutaste a Diana'. El pago está bloqueado condicionalmente.",
    "mc4.lightning.demo.step2": "Salto 2: Bob → Diana",
    "mc4.lightning.demo.step2.desc": "Bob crea un HTLC con Diana: 'Te pago si pruebas que enrutaste a Zoe'. Bob no sabe que el destino final es Zoe.",
    "mc4.lightning.demo.step3": "Salto 3: Diana → Zoe",
    "mc4.lightning.demo.step3.desc": "Diana crea el último HTLC con Zoe. Zoe revela el secreto, desencadenando la liquidación atómica de toda la cadena.",
    "mc4.lightning.demo.step4": "Privacidad: ¿Quién sabe qué?",
    "mc4.lightning.demo.step4.desc": "Bob solo sabe: Alice → Bob → Diana. No sabe de Zoe. Diana solo sabe: Bob → Diana → Zoe. No sabe de Alice. Cada nodo solo ve a sus vecinos directos.",
    "mc4.lightning.demo.step5": "Pago completado",
    "mc4.lightning.demo.step5.desc": "El pago se liquidó atómicamente. Zero transacciones on-chain. Instantáneo. Privado. Tarifas mínimas. Y la blockchain ni se enteró.",
    "mc4.lightning.demo.next": "Siguiente",
    "mc4.lightning.demo.reset": "Reiniciar",
    "mc4.lightning.demo.privacy": "Con Blinded Paths, incluso Alice no conoce la ruta completa hacia Zoe. Zoe proporciona una ruta parcialmente cifrada. La privacidad del receptor mejora enormemente.",

    "mc4.volatility.title": "El Problema de la Volatilidad",
    "mc4.volatility.desc": "Bitcoin es genial como reserva de valor a largo plazo, pero la volatilidad dificulta su uso como medio de intercambio para comerciantes que necesitan liquidar en corto plazo.",

    "mc4.powerlaw.title": "La Ley de Potencia (Power Law)",
    "mc4.powerlaw.desc": "El logaritmo del precio de Bitcoin vs. el logaritmo del tiempo muestra una correlación del 97%+. Es precio = coeficiente × (días desde génesis)^5.8. Descubierto por Giovanni Santostasi, físico de ondas gravitacionales. La adopción de protocolos abiertos sigue leyes de potencia, multiplicada por la Ley de Metcalfe (valor ∝ nodos²).",
    "mc4.powerlaw.warning": "⚠ No uses esto para trading. El ruido encima del patrón es suficiente para arruinarte. Solo sirve para analizar la macro tendencia.",

    "mc4.cycles.title": "Los Tres Factores del Precio",
    "mc4.cycles.demand": "Demanda (Ley de Potencia)",
    "mc4.cycles.demand.desc": "La adopción crece como potencia del tiempo. Es el factor más fuerte actualmente.",
    "mc4.cycles.inflation": "Inflación Monetaria",
    "mc4.cycles.inflation.desc": "Incluso sin adopción, el precio nominal sube por la devaluación del dólar. A largo plazo, $1M valdrá tan poco que Bitcoin llegará ahí solo por inflación.",
    "mc4.cycles.fouryear": "Ciclos de 4 Años",
    "mc4.cycles.fouryear.desc": "Posiblemente conectados al halving, a la Fed, o a ciclos psicológicos. Los suelos y picos siguen un patrón de ~4 años.",

    "mc4.gresham.title": "La Paradoja de Gresham",
    "mc4.gresham.desc": "Si el precio sube, la gente gasta primero el dinero malo (fiat) y ahorra el bueno (bitcoin). Esto obstaculiza el comercio con Bitcoin, aunque se compensa parcialmente por comerciantes que ofrecen descuentos por recibir bitcoin.",

    "mc4.tether.title": "Tether y la Analogía de BitTorrent",
    "mc4.tether.desc": "Bitcoin es como BitTorrent: imposible de detener. Tether (USDT) es como VKontakte: más centralizado pero tolerado porque la alternativa descentralizada es peor para los reguladores. Tether emite créditos en dólares que se mueven como tokens digitales.",

    "mc4.tether.risk": "Riesgo de Tether",
    "mc4.tether.risk.desc": "USDT no es Bitcoin. Puede ser confiscado, censurado y cerrado. Los usuarios conocerán la diferencia cuando: el dólar se hiperinfle, Tether sea forzado a confiscar, o Tether sea cerrado.",

    // Quiz tab 4
    "mc4.quiz4.q": "¿Por qué Lightning Network mejora la privacidad respecto a on-chain?",
    "mc4.quiz4.a": "En Lightning, cada nodo intermediario solo conoce a sus vecinos directos, no el origen ni el destino del pago. Con Blinded Paths, ni siquiera el remitente conoce la ruta completa. Además, los pagos no quedan registrados en la blockchain pública.",

    // Quiz adoption (Gresham)
    "mc4.quiz5.q": "¿Qué barrera dificulta el uso de Bitcoin como medio de intercambio cotidiano cuando el precio sube?",
    "mc4.quiz5.a": "La Ley de Gresham: el dinero malo desplaza al bueno. Cuando Bitcoin se aprecia, la gente gasta primero el fiat (dinero malo) y ahorra Bitcoin (dinero bueno). Esto dificulta el comercio con Bitcoin, aunque los comerciantes pueden ofrecer descuentos por recibirlo.",

    // FlashCards tab 4
    "mc4.fc.lightning.front": "¿Qué es Lightning Network?",
    "mc4.fc.lightning.back": "Una segunda capa sobre Bitcoin que permite pagos instantáneos, baratos y privados usando canales de pago fuera de la cadena. Los pagos se enrutan a través de múltiples saltos usando contratos atómicos (HTLCs). Solo se usa la blockchain para abrir/cerrar canales.",

    "mc4.fc.powerlaw.front": "¿Qué es la Ley de Potencia de Bitcoin?",
    "mc4.fc.powerlaw.back": "Un modelo que muestra que el precio de Bitcoin sigue una función potencia del tiempo (precio ∝ tiempo^5.8) con 97%+ de correlación. Resultado de la adopción exponencial de protocolos abiertos × Ley de Metcalfe. No sirve para trading por el ruido a corto plazo.",

    "mc4.fc.gresham.front": "¿Qué es la Ley de Gresham en Bitcoin?",
    "mc4.fc.gresham.back": "El dinero malo desplaza al bueno de la circulación. Si tienes dólares y bitcoin, primero gastas los dólares (dinero malo que se devalúa) y ahorras bitcoin (dinero bueno que se aprecia). Esto dificulta el uso de Bitcoin como medio de intercambio cotidiano.",

    // Resources
    "mc4.resources.title": "Recursos y Lecturas",
    "mc4.resources.desc": "Papers y recursos mencionados en la clase sobre blockchain, minería, escalabilidad y Lightning.",
  },

  en: {
    // Metadata
    "mc4.title": "Where Bitcoin: Blockchain, Mining & Lightning",
    "mc4.date": "February 12, 2026",
    "mc4.description": "From the timechain to Lightning Network. Merkle trees, proof of work, halving, difficulty adjustment, the scalability problem, and second layers.",
    "mc4.imageAlt": "Bitcoin mining and network nodes connected by a timechain toward global communities.",
    "mc4.subtitle": "Blockchain as a timechain, mining, the halving equation, the scalability dilemma, and the Lightning Network solution.",
    "mc4.lecture": "Plan B Program — Lecture 4",
    "mc4.speaker": "Speaker: Giacomo Zucco",
    "mc4.location": "CUBO+, El Salvador",
    "mc4.summary": "Bitcoin's blockchain is a decentralized time chain. This class explores Merkle trees, proof of work, the halving equation, difficulty adjustment, the scalability dilemma (bathtub model), and Lightning Network as a second-layer solution.",
    "mc4.card.timechain.title": "Timechain and Merkle Trees",
    "mc4.card.timechain.desc": "Blockchain as time chain. The newspaper model. Merkle trees for efficient verification.",
    "mc4.card.mining.title": "Mining, Halving and Difficulty",
    "mc4.card.mining.desc": "Proof of Work, the 21 million equation, halving every 210k blocks. Difficulty adjustment.",
    "mc4.card.scalability.title": "Scalability: The Bathtub Model",
    "mc4.card.scalability.desc": "Small vs large blocks. The trade-off between custody and centralized validation.",
    "mc4.card.lightning.title": "Lightning Network",
    "mc4.card.lightning.desc": "Payment channels, HTLCs, routing, multipath and privacy.",
    "mc4.card.adoption.title": "Adoption & Volatility",
    "mc4.card.adoption.desc": "Power Law, Gresham, price cycles and Tether.",
    "mc4.card.resources.title": "Resources",
    "mc4.card.resources.desc": "Readings and next steps.",
    // Tabs
    "mc4.tab.timechain": "Timechain",
    "mc4.tab.mining": "Mining & Scarcity",
    "mc4.tab.scalability": "Scalability",
    "mc4.tab.adoption": "Adoption",

    // ── TAB 1: TIMECHAIN ──

    "mc4.recap.title": "Journey Recap",
    "mc4.recap.desc": "We started with 'Why Bitcoin': from collectibles to fiat digital money. We argued it was bad for privacy. Moved to eCash. Argued it was bad because of censorship. Moved to Reusable Proof of Work. Argued it was bad because of lack of a reliable timeline. And moved to a blockchain.",

    "mc4.timechain.title": "Blockchain = Timechain",
    "mc4.timechain.desc": "Satoshi never used the word 'blockchain.' In the white paper he says 'chain of blocks.' In the code he called it 'time chain.' The idea is that this chain is a timeline. Then people started saying 'blockchain' and it became a buzzword for anything.",
    "mc4.timechain.hype": "Even Disney created its own blockchain (Dragon Chain). A company put 'blockchain' in its name and stocks skyrocketed. It was massive hype. Now it's finally almost dead and we're returning to Satoshi's original definition.",

    "mc4.timestamp.title": "Timestamps & the Newspaper Model",
    "mc4.timestamp.desc": "The original problem: timestamping. Classified ads in newspapers allowed publishing documents as proof of time. Changing history would require retrieving all copies and convincing the editor to print a fake version. Pretty good for timestamping.",

    "mc4.timestamp.problems": "Newspaper Problems",
    "mc4.timestamp.privacy": "Lack of privacy: you have to share your document.",
    "mc4.timestamp.scale": "Scalability: if you have thousands of people, you need a huge page full of random hashes.",

    "mc4.merkle.title": "The Merkle Tree Solution",
    "mc4.merkle.desc": "A Merkle tree is a construction where you hash documents in pairs, then hash the hashes, until you get a single root. To prove a document, you only need to publish the root in the newspaper. With millions of documents, you only need a few proofs.",

    "mc4.hashchain.title": "The Hash Chain",
    "mc4.hashchain.desc": "If you add yesterday's hash to today's root, changing a newspaper from two years ago requires changing every newspaper since. That becomes enormously expensive. Guard Time was already doing this since the early 2000s.",

    // Merkle Tree Demo labels
    "mc4.merkle.demo.title": "Interactive Merkle Tree",
    "mc4.merkle.demo.documents": "Documents",
    "mc4.merkle.demo.hashOf": "Hash of",
    "mc4.merkle.demo.root": "Merkle Root",
    "mc4.merkle.demo.rootExplanation": "Only the root needs to be published in the newspaper. With millions of documents, very few proofs are needed to verify any of them.",
    "mc4.merkle.demo.proofTitle": "Inclusion proof for",
    "mc4.merkle.demo.proofExplanation": "To prove this document, you only need these hashes as evidence, plus the published root. You don't need to download all documents.",
    "mc4.merkle.demo.chainTitle": "Hash Chain",
    "mc4.merkle.demo.chainExplanation": "Each root includes the hash of the previous root. To forge one day, you must recalculate all subsequent days. This is computationally prohibitive.",
    "mc4.merkle.demo.tapDoc": "Select a document to see its inclusion proof",

    // Quiz tab 1
    "mc4.quiz1.q": "Why did Satoshi call the blockchain a 'time chain'?",
    "mc4.quiz1.a": "Because its main function is to establish a reliable, decentralized timeline of transactions. Each block is a timestamp proving transactions existed at that moment, chained together to make changing the past prohibitively expensive.",

    // FlashCards tab 1
    "mc4.fc.timechain.front": "What is the Timechain?",
    "mc4.fc.timechain.back": "Satoshi's original name for the blockchain. A chain of proofs of work where each block includes a Merkle root of transactions and the hash of the previous block, creating an immutable timeline.",

    "mc4.fc.merkle.front": "What is a Merkle Tree?",
    "mc4.fc.merkle.back": "A structure where data is hashed in pairs recursively until you get a single root. Allows proving inclusion of any data with only log(n) proofs, without needing all data. Bitcoin uses it to include thousands of transactions in a single hash.",

    // ── TAB 2: MINING & SCARCITY ──

    "mc4.pow.title": "Proof of Work as a Newspaper",
    "mc4.pow.desc": "Can we trust newspapers? Not long-term. Satoshi's brilliant insight: reuse proof of work not just to create scarcity in the asset, but also to create scarcity in the timeline. If we already use PoW for issuance, can we use it to replace the newspaper?",

    "mc4.pow.reuse": "Reusing Proof of Work",
    "mc4.pow.reuse.desc": "In each proof of work, you include the Merkle root of all transactions you see, plus the previous block's root. You completely replace the newspaper. PoW is the cost function that makes changing the past prohibitively expensive.",

    "mc4.fees.title": "Fees",
    "mc4.fees.desc": "Why would anyone do this work? The newspaper did it because you paid them. In Bitcoin, the transaction fee is the difference between inputs and outputs. If you include transactions in your proof of work, you collect all fees. That's the incentive.",

    "mc4.mining.title": "Mining",
    "mc4.mining.desc": "Satoshi used the term 'mining' as an analogy: extracting gold from the ground. But the miner not only extracts new coins (block reward), they also collect the 'gold dust' from all transactions (fees). Dual incentive: issuance + fees.",

    "mc4.bitgold.title": "Bit Gold & the Voting Problem",
    "mc4.bitgold.desc": "Nick Szabo proposed Bit Gold (1999-2006): a network of computers voting on history using PoW as the voting coefficient. The problem: in an open system, Alice can create 1,000 fake nodes and vote for her own timeline.",

    "mc4.pos.title": "Proof of Stake: Why It Doesn't Work",
    "mc4.pos.desc": "Instead of PoW, you select voters based on how much money they've locked up. But this is circular: you need a timeline to know who locked money, and the timeline depends on voters. It costs nothing to vote on different timelines. Andrew Poelstra proved it mathematically in 2015.",

    "mc4.halving.title": "The Halving & Satoshi's Equation",
    "mc4.halving.desc": "Every 210,000 blocks, the reward is halved. First 210,000 blocks: 50 BTC. Next: 25 BTC. Then 12.5, 6.25... until reaching 1 satoshi and then zero. This series converges to exactly 21 million BTC.",
    "mc4.halving.current": "Post-2024 halving: current reward is 3.125 BTC per block (~312,500 sats). Difficulty exceeded 148T hashes in 2025; hashrate hit records of ~1,150 TH/s.",

    "mc4.satoshi.title": "Satoshis and Bitcoins",
    "mc4.satoshi.desc": "The satoshi is the fundamental, indivisible unit of the protocol, like an atom of gold. The bitcoin (100 million satoshis) is a conventional unit, like a gram of gold. You can measure in grams, kilos, or tons, but you can't have half an atom.",

    "mc4.scarcity.title": "Absolute Scarcity",
    "mc4.scarcity.desc": "Without the halving, inflation would decrease but never stop. With the halving, the series converges: 2.1 quadrillion satoshis = 21 million BTC. Stock-to-flow becomes infinite when flow reaches zero. Absolute scarcity.",

    "mc4.difficulty.title": "The Difficulty Adjustment",
    "mc4.difficulty.desc": "Every 2,016 blocks, the system compares actual time with expected time (2 weeks). If blocks come too fast, difficulty increases. If too slow, it decreases. This maintains ~10 minutes per block and makes each halving happen ~every 4 years.",

    "mc4.difficulty.orphans": "Orphan Branches",
    "mc4.difficulty.orphans.desc": "If blocks arrive every millisecond, there's no time for the network to agree on the latest block. Much work is wasted. Only giant miners survive. The difficulty adjustment prevents this centralization.",

    // Quiz tab 2
    "mc4.quiz2.q": "Why is the halving necessary to achieve absolute scarcity?",
    "mc4.quiz2.a": "Without the halving, issuance would decrease but never reach zero, resulting in infinite supply. The halving creates a convergent geometric series producing exactly 21 million BTC, making the issuance flow eventually zero and stock-to-flow infinite.",

    // FlashCards tab 2
    "mc4.fc.mining.front": "What is Bitcoin Mining?",
    "mc4.fc.mining.back": "The process of creating proofs of work that include transactions in the timechain. The miner receives two incentives: the block reward (new BTC) and the fees from included transactions. Eventually, only fees will remain.",

    "mc4.fc.halving.front": "What is the Halving?",
    "mc4.fc.halving.back": "Every 210,000 blocks (~4 years), the block reward is halved. This creates absolute scarcity: the series converges to 21 million BTC. The last satoshi will be mined around the year 2140.",

    "mc4.fc.difficulty.front": "What is the Difficulty Adjustment?",
    "mc4.fc.difficulty.back": "Every 2,016 blocks, Bitcoin automatically adjusts mining difficulty to maintain ~10 minutes per block. If more computing power is added, difficulty goes up. If removed, it goes down. One of Satoshi's most brilliant inventions.",

    // Halving Chart labels
    "mc4.halving.chart.title": "Halving Schedule",
    "mc4.halving.chart.epoch": "Epoch",
    "mc4.halving.chart.reward": "Reward/Block",
    "mc4.halving.chart.totalSupply": "Cumulative Supply",
    "mc4.halving.chart.sats": "sats",
    "mc4.halving.chart.btc": "BTC",
    "mc4.halving.chart.year": "Year",
    "mc4.halving.chart.remaining": "Remaining",
    "mc4.halving.chart.maxSupply": "Max Supply",
    "mc4.halving.chart.halvingExplanation": "Every ~4 years the reward is halved. The first 210,000 blocks gave 50 BTC each. The next 210,000 gave 25 BTC, and so on until reaching zero.",
    "mc4.halving.chart.convergence": "The mathematical series converges to exactly 2,100,000,000,000,000 satoshis = 21,000,000 BTC. It's not infinite. It's finite and predictable.",

    // ── TAB 3: SCALABILITY ──

    "mc4.exclusion.title": "The Exclusion Problem",
    "mc4.exclusion.desc": "In a timestamping system (Guard Time), you only need to prove inclusion: that your document exists. With Bitcoin, you also need to prove exclusion: that NO other transaction spends the same coins. This requires every participant to download every transaction ever made.",

    "mc4.exclusion.inclusion": "Inclusion Proof",
    "mc4.exclusion.inclusion.desc": "Easy with Merkle trees: you only need log(n) hashes. Guard Time scaled perfectly with one hash per day for millions of clients.",
    "mc4.exclusion.exclusion": "Exclusion Proof",
    "mc4.exclusion.exclusion.desc": "Much harder: to be sure there's no double spend, you must see ALL transactions. This doesn't scale. In the year 2300, you'd have to download every transaction since 2009.",

    "mc4.bathtub.title": "The Scalability Bathtub",
    "mc4.bathtub.desc": "Very small blocks = sending is expensive (only the rich can transact on-chain, others delegate like a bank). Very large blocks = receiving is expensive (only large data centers can verify, back to a central mint). It's a dilemma with no on-chain solution.",

    "mc4.bathtub.left": "Small Blocks → Custodial Banking",
    "mc4.bathtub.left.desc": "Only ~10 institutions hold keys. Everyone opens accounts with Coinbase, Fidelity, Bank of America. Back to the banking scenario.",
    "mc4.bathtub.right": "Large Blocks → Central Mint",
    "mc4.bathtub.right.desc": "Only ~10 data centers can verify. You have your keys but must ask Amazon/Google if your transaction is valid.",

    "mc4.blockchain.bad": "Blockchain Bad, Necessary Evil",
    "mc4.blockchain.bad.desc": "Most of the hype was 'blockchain without Bitcoin.' Reality is we need Bitcoin without the blockchain whenever possible. Bad for privacy, bad for scalability, bad for speed. But necessary. Can we minimize its use?",

    // Bathtub Slider labels
    "mc4.bathtub.slider.title": "Scalability Bathtub Simulator",
    "mc4.bathtub.slider.blockSize": "Block Size",
    "mc4.bathtub.slider.tiny": "Tiny",
    "mc4.bathtub.slider.huge": "Huge",
    "mc4.bathtub.slider.sendCost": "Cost to Send",
    "mc4.bathtub.slider.receiveCost": "Cost to Verify",
    "mc4.bathtub.slider.custodyKeys": "Hold Keys",
    "mc4.bathtub.slider.verifyNodes": "Can Verify",
    "mc4.bathtub.slider.leftTitle": "Banking Regime",
    "mc4.bathtub.slider.leftDesc": "Sky-high fees. Only wealthy institutions transact on-chain. Everyone else delegates custody like in a traditional bank.",
    "mc4.bathtub.slider.rightTitle": "Central Mint Regime",
    "mc4.bathtub.slider.rightDesc": "Everyone can send, but only giant data centers can verify. You must trust them to know if you received real money.",
    "mc4.bathtub.slider.sweetSpot": "Balanced Zone + Second Layers",
    "mc4.bathtub.slider.sweetSpotDesc": "Moderate blocks allow reasonable verification. Second layers (Lightning) solve the sending cost without sacrificing verification.",

    // Quiz tab 3
    "mc4.quiz3.q": "What is the fundamental on-chain scalability dilemma of Bitcoin?",
    "mc4.quiz3.a": "Small blocks make sending expensive (financial exclusion for regular users). Large blocks make verifying/receiving expensive (centralization into few nodes). There's no purely on-chain solution; second layers like Lightning Network are needed.",

    // FlashCards tab 3
    "mc4.fc.bathtub.front": "What is the 'Scalability Bathtub'?",
    "mc4.fc.bathtub.back": "The dilemma between small blocks (expensive to send, cheap to verify) and large blocks (cheap to send, expensive to verify). Both extremes lead to centralization: in custody (left) or verification (right). The solution: moderate blocks + second layers.",

    "mc4.fc.exclusion.front": "What is an Exclusion Proof?",
    "mc4.fc.exclusion.back": "Proving that NO contradictory transaction spending the same coins exists. Unlike an inclusion proof (easy with Merkle), exclusion requires seeing ALL transactions. This is Bitcoin's scalability bottleneck.",

    // ── TAB 4: ADOPTION (Lightning + Volatility + Tether) ──

    "mc4.lightning.title": "Lightning Network: Second Layers",
    "mc4.lightning.desc": "On-chain is great for large amounts and if you can wait. But if you want speed or low cost, on-chain is terrible. Lightning solves this with off-chain payment channels.",

    "mc4.routing.title": "Routing",
    "mc4.routing.desc": "You don't need a channel with every person. Open channels with a few, they with others, and with an average of 3 connections per node you can reach the whole economy. Like 'six degrees of Kevin Bacon': on average, 7 hops to reach anyone.",

    "mc4.htlc.title": "HTLCs: Atomic Contracts",
    "mc4.htlc.desc": "A smart contract that says: 'I give you this signed transaction, Bob, but only if you prove you did the same with Carlos.' The chain is atomic: either all work or none do. You don't need to trust anyone along the path.",

    "mc4.multipath.title": "Multipath",
    "mc4.multipath.desc": "If your channel with Bob has 2 BTC capacity but you need to send 3, you split the payment across multiple routes. The payment branches like lightning and reunites at the destination. That's why it's called Lightning Network.",

    "mc4.lightning.privacy": "Privacy in Lightning",
    "mc4.lightning.privacy.desc": "Carlos doesn't know he's routing a payment between Alice and Zoe. He only knows Bob is asking him to pay Diana. With Blinded Paths, not even the sender knows the full route. Nobody knows where the money goes.",

    "mc4.ptlc.title": "From HTLC to PTLC",
    "mc4.ptlc.desc": "In HTLC, everyone shares the same secret hash (a government spying on the whole route could reconstruct the payment). In PTLC, each hop uses a different number. Much greater privacy.",

    // Lightning Route Demo labels
    "mc4.lightning.demo.title": "Demo: Lightning Routing",
    "mc4.lightning.demo.step0": "Alice wants to pay Zoe",
    "mc4.lightning.demo.step0.desc": "Alice doesn't have a direct channel with Zoe. But she has channels with Bob, and Bob has one with Diana, who connects to Zoe.",
    "mc4.lightning.demo.step1": "Hop 1: Alice → Bob",
    "mc4.lightning.demo.step1.desc": "Alice creates an HTLC: 'Bob, I'll pay you if you prove you routed to Diana.' The payment is conditionally locked.",
    "mc4.lightning.demo.step2": "Hop 2: Bob → Diana",
    "mc4.lightning.demo.step2.desc": "Bob creates an HTLC with Diana: 'I'll pay you if you prove you routed to Zoe.' Bob doesn't know the final destination is Zoe.",
    "mc4.lightning.demo.step3": "Hop 3: Diana → Zoe",
    "mc4.lightning.demo.step3.desc": "Diana creates the final HTLC with Zoe. Zoe reveals the secret, triggering the atomic settlement of the entire chain.",
    "mc4.lightning.demo.step4": "Privacy: Who knows what?",
    "mc4.lightning.demo.step4.desc": "Bob only knows: Alice → Bob → Diana. Doesn't know about Zoe. Diana only knows: Bob → Diana → Zoe. Doesn't know about Alice. Each node only sees its direct neighbors.",
    "mc4.lightning.demo.step5": "Payment completed",
    "mc4.lightning.demo.step5.desc": "The payment settled atomically. Zero on-chain transactions. Instant. Private. Minimal fees. And the blockchain never knew.",
    "mc4.lightning.demo.next": "Next",
    "mc4.lightning.demo.reset": "Reset",
    "mc4.lightning.demo.privacy": "With Blinded Paths, even Alice doesn't know the full route to Zoe. Zoe provides a partially encrypted route. Receiver privacy improves enormously.",

    "mc4.volatility.title": "The Volatility Problem",
    "mc4.volatility.desc": "Bitcoin is great as a long-term store of value, but volatility makes it hard to use as a medium of exchange for merchants who need to settle short-term.",

    "mc4.powerlaw.title": "The Power Law",
    "mc4.powerlaw.desc": "The log of Bitcoin's price vs. the log of time shows 97%+ correlation. It's price = coefficient × (days since genesis)^5.8. Discovered by Giovanni Santostasi, a gravitational wave physicist. Open protocol adoption follows power laws, multiplied by Metcalfe's Law (value ∝ nodes²).",
    "mc4.powerlaw.warning": "⚠ Don't use this for trading. The noise on top of the pattern is enough to ruin you. It only works for analyzing the macro trend.",

    "mc4.cycles.title": "The Three Price Factors",
    "mc4.cycles.demand": "Demand (Power Law)",
    "mc4.cycles.demand.desc": "Adoption grows as a power of time. Currently the strongest factor.",
    "mc4.cycles.inflation": "Monetary Inflation",
    "mc4.cycles.inflation.desc": "Even without adoption, nominal price rises due to dollar devaluation. Long-term, $1M will be worth so little that Bitcoin will reach it just from inflation.",
    "mc4.cycles.fouryear": "4-Year Cycles",
    "mc4.cycles.fouryear.desc": "Possibly connected to the halving, the Fed, or psychological cycles. Floors and peaks follow a ~4-year pattern.",

    "mc4.gresham.title": "Gresham's Paradox",
    "mc4.gresham.desc": "If the price is rising, people spend bad money (fiat) first and save good money (bitcoin). This hinders Bitcoin commerce, though it's partially offset by merchants offering discounts for receiving bitcoin.",

    "mc4.tether.title": "Tether & the BitTorrent Analogy",
    "mc4.tether.desc": "Bitcoin is like BitTorrent: impossible to stop. Tether (USDT) is like VKontakte: more centralized but tolerated because the decentralized alternative is worse for regulators. Tether issues dollar credits that move as digital tokens.",

    "mc4.tether.risk": "Tether Risk",
    "mc4.tether.risk.desc": "USDT is not Bitcoin. It can be confiscated, censored, and shut down. Users will learn the difference when: the dollar hyperinflates, Tether is forced to confiscate, or Tether is shut down.",

    // Quiz tab 4
    "mc4.quiz4.q": "Why does Lightning Network improve privacy compared to on-chain?",
    "mc4.quiz4.a": "In Lightning, each intermediary node only knows its direct neighbors, not the payment's origin or destination. With Blinded Paths, even the sender doesn't know the full route. Plus, payments aren't recorded on the public blockchain.",

    // Quiz adoption (Gresham)
    "mc4.quiz5.q": "What barrier hinders Bitcoin's use as an everyday medium of exchange when the price rises?",
    "mc4.quiz5.a": "Gresham's Law: bad money drives out good. When Bitcoin appreciates, people spend fiat (bad money) first and save Bitcoin (good money). This hinders Bitcoin commerce, though merchants may offer discounts for receiving it.",

    // FlashCards tab 4
    "mc4.fc.lightning.front": "What is Lightning Network?",
    "mc4.fc.lightning.back": "A second layer on top of Bitcoin enabling instant, cheap, and private payments using off-chain payment channels. Payments are routed through multiple hops using atomic contracts (HTLCs). The blockchain is only used to open/close channels.",

    "mc4.fc.powerlaw.front": "What is Bitcoin's Power Law?",
    "mc4.fc.powerlaw.back": "A model showing Bitcoin's price follows a power function of time (price ∝ time^5.8) with 97%+ correlation. Result of exponential open protocol adoption × Metcalfe's Law. Not useful for trading due to short-term noise.",

    "mc4.fc.gresham.front": "What is Gresham's Law in Bitcoin?",
    "mc4.fc.gresham.back": "Bad money drives out good money from circulation. If you have dollars and bitcoin, you spend dollars first (bad money that devalues) and save bitcoin (good money that appreciates). This hinders everyday Bitcoin commerce.",

    // Resources
    "mc4.resources.title": "Resources & Readings",
    "mc4.resources.desc": "Papers and resources mentioned in the lecture on blockchain, mining, scalability, and Lightning.",
  },
};
