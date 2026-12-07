// ═══════════════════════════════════════════════════════════════════════════
// 📚 RECAP #5: Preferencia Temporal — Temporal Preference (5-temporal-preference)
// ═══════════════════════════════════════════════════════════════════════════

export const recap5Translations = {
  es: {
    // Metadata
    "mc5.title": "Preferencia Temporal: Praxeología, Dinero y Civilización",
    "mc5.date": "13 Febrero 2026",
    "mc5.description": "Praxeología, acción humana, preferencia temporal, ahorro como capital, el dinero como información, mercado libre vs. coerción, y por qué Bitcoin es la forma última de dinero.",
    "mc5.imageAlt": "Reloj de arena, ahorro y cultivo reflejan la preferencia temporal y la inversión a largo plazo.",
    "mc5.subtitle": "De los axiomas de la praxeología a la preferencia temporal, el papel del ahorro, la función del dinero y la civilización como intercambio voluntario.",
    "mc5.lecture": "Plan B Program — Lecture 5",
    "mc5.speaker": "Ponente: Knut Svanholm (Swanomon)",
    "mc5.location": "CUBO+, El Salvador",

    "mc5.summary": "La economía no funciona como la física: los seres humanos actúan por libre albedrío, no por leyes predecibles. La praxeología aborda esta realidad a partir de axiomas irrefutables — como las matemáticas — y deduce leyes sobre la acción humana sin necesidad de experimentos empíricos. La preferencia temporal es universal: todos preferimos obtener algo ahora que después, lo cual explica el interés y la estructura del ahorro. Robinson Crusoe y su red de pesca ilustran cómo el capital es tiempo almacenado: posponer consumo para invertir en herramientas multiplica la productividad futura. El dinero resuelve la doble coincidencia de necesidades y permite el cálculo económico; Bitcoin lo lleva a su forma más pura: información que coordina valor. La civilización surge del intercambio voluntario; la coerción — impuestos, inflación — degrada la cooperación. Una sociedad con menor preferencia temporal construye más, ahorra más y prospera.",

    "mc5.card.praxeology.title": "Praxeología: Los fundamentos",
    "mc5.card.praxeology.desc": "Ciencia a priori de la acción humana. Axiomas irrefutables, economía vs. método empírico, jerarquía de valores ordinal.",
    "mc5.card.time-preference.title": "Preferencia Temporal",
    "mc5.card.time-preference.desc": "Ley universal: todos preferimos ahora que después. Tiempo como recurso definitivo. Alta vs. baja preferencia. Experimento del malvavisco.",
    "mc5.card.crusoe-capital.title": "Crusoe y el Capital",
    "mc5.card.crusoe-capital.desc": "La red de pesca como base de la civilización. Ahorro = capital. Componentes del tiempo en la acción.",
    "mc5.card.money.title": "Dinero y Acción Humana",
    "mc5.card.money.desc": "Doble coincidencia de necesidades. Propiedades del buen dinero. Precios señalan, no miden. Por qué el socialismo falla.",
    "mc5.card.taxes.title": "Impuestos y Preferencia Temporal",
    "mc5.card.taxes.desc": "El granjero de manzanos: cómo los impuestos destruyen el crecimiento exponencial. Simulador interactivo de impuestos vs. capital.",
    "mc5.card.civilization.title": "Mercados Libres vs. Coerción",
    "mc5.card.civilization.desc": "Competencia biológica vs. cataláctica. Civilización = intercambio voluntario. Bitcoin como dinero-información.",
    "mc5.card.resources.title": "Recursos y Lecturas",
    "mc5.card.resources.desc": "Libros recomendados sobre praxeología, preferencia temporal y economía austriaca.",

    // Tabs
    "mc5.tab.praxeology": "Praxeología",
    "mc5.tab.preference": "Preferencia Temporal",
    "mc5.tab.money": "Dinero & Civilización",

    // ── TAB 1: PRAXEOLOGY ──

    "mc5.intro.title": "El Ponente: Knut Svanholm",
    "mc5.intro.desc": "Autor de 'Sovereignty Through Mathematics' y 'Bitcoin: Everything Divided by 21 Million'. Su trasfondo en transporte marítimo lo llevó a caer profundamente en la madriguera del conejo de Bitcoin y la economía austriaca.",

    "mc5.praxeology.title": "Los Fundamentos de la Praxeología",
    "mc5.praxeology.desc": "La praxeología es una ciencia a priori, como las matemáticas. No depende de pruebas empíricas sino del razonamiento deductivo desde primeros principios. Las ciencias sociales al fin tenían tanto sentido como las matemáticas.",

    "mc5.empirical.title": "Ciencias A Posteriori vs. A Priori",
    "mc5.empirical.desc": "Las ciencias empíricas (física, química) dependen de la observación. La praxeología, como las matemáticas, parte de axiomas irrefutables. Podemos saber que 2+2=4 sin probarlo empíricamente.",

    "mc5.whynot.title": "¿Por qué la economía no es empírica?",
    "mc5.whynot.desc": "Los seres humanos actúan por libre albedrío. Si lanzas una roca a un lago, puedes calcular cuándo llega al fondo. Si lanzas un ser humano, puede nadar, gritar, disfrutar... La acción humana no es predecible con el método científico.",

    "mc5.axiom1.title": "Axioma 1: La Acción Humana es Conducta Propositiva",
    "mc5.axiom1.desc": "Intentar argumentar contra esto requiere mostrar conducta propositiva. En el acto de refutar, pruebas que la declaración es verdadera. Es lógicamente irrefutable.",

    "mc5.axiom2.title": "Axioma 2: Los Humanos Controlan Sus Cuerpos",
    "mc5.axiom2.desc": "Para argumentar contra esto, necesitas usar tu lengua, cuerdas vocales, boca y cerebro. Al intentar refutar, estás demostrando que los humanos controlan sus cuerpos.",

    "mc5.action.title": "La Naturaleza de la Acción Humana",
    "mc5.action.desc": "El propósito de toda acción es eliminar inquietud. Siempre que hacemos algo a propósito, imaginamos un estado futuro donde nos sentiremos menos inquietos.",
    "mc5.action.rational": "'Racional' en praxeología significa 'con propósito'. No significa inteligente ni que tú lo harías. Solo que se hace con una intención específica.",
    "mc5.action.inaction": "La inacción también es una acción. Si creemos que no hacer nada nos dará más satisfacción, elegimos no hacer nada.",

    "mc5.values.title": "La Jerarquía de Valores",
    "mc5.values.desc": "Lo que elegimos hacer revela nuestra jerarquía de valores. Esta jerarquía es siempre ordinal (podemos ordenar preferencias) y nunca cardinal (no podemos medir cuánto más nos gusta algo). Los valores se revelan a través de la acción, no de las palabras.",
    "mc5.values.politician": "Si un político dice que los niveles del mar subirán y luego compra una propiedad frente a la playa, mira lo que hacen, no lo que dicen.",

    // Quiz tab 1
    "mc5.quiz1.q": "¿Por qué la praxeología es una ciencia a priori y no empírica?",
    "mc5.quiz1.a": "Porque la acción humana es propositiva y libre, no predecible como los fenómenos físicos. Los axiomas de la praxeología son lógicamente irrefutables: intentar negarlos los prueba verdaderos. No necesitamos observación empírica para derivar sus leyes, solo razonamiento deductivo desde primeros principios.",

    // FlashCards tab 1
    "mc5.fc.praxeology.front": "¿Qué es la Praxeología?",
    "mc5.fc.praxeology.back": "La ciencia de la acción humana. Una ciencia a priori que, como las matemáticas, parte de axiomas irrefutables y usa razonamiento deductivo. Su primer axioma: la acción humana es conducta propositiva (intentar negarlo lo prueba verdadero).",

    "mc5.fc.action.front": "¿Qué es 'racional' en praxeología?",
    "mc5.fc.action.back": "Significa 'con propósito'. No implica inteligencia ni que sea lo que tú harías. Toda acción tiene una intención específica: eliminar inquietud. Incluso la inacción es una acción si elegimos conscientemente no hacer nada.",

    "mc5.fc.ordinal.front": "¿Por qué los valores son ordinales y no cardinales?",
    "mc5.fc.ordinal.back": "Podemos saber que preferimos A sobre B, pero no podemos medir cuánto más. El dinero señala precios, pero no mide el valor. Los valores se revelan a través de acciones, no de palabras.",

    // ── TAB 2: TEMPORAL PREFERENCE ──

    "mc5.tp.title": "La Ley Universal de la Preferencia Temporal",
    "mc5.tp.desc": "Todos los seres humanos prefieren obtener algo ahora que después. La preferencia temporal es siempre positiva. Esta es la razón por la que existe el interés: es simplemente un precio del futuro.",
    "mc5.tp.formal": "Ley universal: todas las acciones prefieren la satisfacción antes que después. Incluso ahorrar es obtener satisfacción ahora — la satisfacción de saber que tendremos recursos en el futuro.",

    "mc5.time.title": "El Tiempo: El Recurso Definitivo",
    "mc5.time.desc": "El tiempo no se puede acumular, almacenar ni recuperar. Incluso en un mundo de recursos ilimitados, deberíamos decidir cómo asignar nuestro tiempo. Es naturalmente escaso para todos.",
    "mc5.time.mortality": "No sabemos cuándo moriremos. Debemos actuar como si pudiéramos ser atropellados por un autobús mañana. Por eso preferimos las cosas ahora en lugar de nunca.",
    "mc5.time.immortal": "Un ser inmortal e indestructible nunca tendría incentivos para actuar. ¿Por qué hacer algo si puedes posponer cualquier cosa para siempre?",

    "mc5.prax.time.title": "El Marco Praxeológico del Tiempo",
    "mc5.prax.time.past": "Pasado: el tiempo antes de que ocurra una acción.",
    "mc5.prax.time.present": "Presente: el lapso durante el cual tiene lugar la acción.",
    "mc5.prax.time.future": "Futuro: el tiempo después de que la acción se completa.",
    "mc5.prax.time.extended": "En praxeología, el presente no es un instante sino un proceso continuo: percibir inquietud, formar un plan y actuar para eliminarla.",

    "mc5.highlow.title": "Alta vs. Baja Preferencia Temporal",
    "mc5.highlow.high": "Alta Preferencia Temporal",
    "mc5.highlow.high.desc": "Prioriza gratificación inmediata. Estado de miedo. Como estar desnudo en la jungla: necesitas refugio y comida para sobrevivir ahora mismo.",
    "mc5.highlow.low": "Baja Preferencia Temporal",
    "mc5.highlow.low.desc": "Dispuesto a retrasar satisfacción para mayores beneficios. Estado de amor. Más recursos, más seguridad, más capacidad de ser amoroso con el prójimo.",
    "mc5.highlow.fear": "Miedo",
    "mc5.highlow.love": "Amor",

    "mc5.crusoe.title": "Robinson Crusoe y la Red de Pesca",
    "mc5.crusoe.desc": "Robinson tiene hambre y pesca con las manos (rápido pero ineficiente). Decidir construir una red requiere baja preferencia temporal: retrasar el consumo para mayor productividad futura. El pescado ahorrado durante la construcción representa capital. El ahorro es la base de la civilización.",
    "mc5.crusoe.hands": "Pescar con manos: rápido, ineficiente. Alta preferencia temporal.",
    "mc5.crusoe.net": "Construir red: lento, pero multiplica la producción. Baja preferencia temporal.",
    "mc5.crusoe.capital": "El pescado ahorrado = capital. El ahorro financia la inversión en mejor tecnología.",

    "mc5.production.title": "Componentes del Tiempo en la Acción",
    "mc5.production.work": "Tiempo de trabajo: el esfuerzo dedicado a la meta.",
    "mc5.production.wait": "Tiempo de espera: el intervalo entre el esfuerzo y el resultado.",
    "mc5.production.foresight": "Período de previsión: el horizonte temporal de las decisiones.",
    "mc5.production.utility": "Duración de la utilidad: cuánto tiempo satisface el resultado.",

    "mc5.capital.title": "Capital = Tiempo Almacenado",
    "mc5.capital.desc": "Al reducir la preferencia temporal, aceleras la acumulación de capital. Procesos de producción más largos y sofisticados aumentan la productividad. Más capital = menos sacrificios para alcanzar tus metas.",

    "mc5.tax.title": "El Impacto de los Impuestos",
    "mc5.tax.desc": "Un granjero con un manzano puede duplicar sus árboles cada año (crecimiento exponencial). Con 50% de impuestos, nunca llega al segundo árbol. Esto es lo que no se ve: no sabemos cuánto mejor podría haber sido el mundo sin tanta intervención.",

    "mc5.marshmallow.title": "El Experimento del Malvavisco",
    "mc5.marshmallow.desc": "Stanford, años 70: niños que esperaron 20 minutos por un segundo malvavisco tuvieron mejor empleo, matrimonios más estables y más éxito 20 años después. La preferencia temporal es un predictor potente del éxito en la vida.",

    "mc5.interest.title": "Tasas de Interés Negativas: Un Absurdo",
    "mc5.interest.desc": "La preferencia temporal es siempre positiva, por lo tanto las tasas de interés no pueden ser negativas. La única razón por la que lo 'son' es porque están imprimiendo dinero. En un mercado libre con dinero sólido, el mercado reduce las tasas de interés naturalmente sin planificación central.",

    // Quiz tab 2
    "mc5.quiz2.q": "¿Por qué la preferencia temporal es siempre positiva?",
    "mc5.quiz2.a": "Porque todos los seres humanos son mortales y el tiempo es su recurso más escaso. Nadie quiere posponer satisfacción indefinidamente. Incluso ahorrar proporciona satisfacción inmediata (la seguridad de tener recursos futuros). Un ser inmortal no tendría incentivos para actuar.",

    // FlashCards tab 2
    "mc5.fc.tp.front": "¿Qué es la Preferencia Temporal?",
    "mc5.fc.tp.back": "La tendencia universal de preferir satisfacción antes que después. Es siempre positiva. Es la razón por la que existe el interés: un precio del futuro. Alta preferencia temporal = gratificación inmediata (miedo). Baja = gratificación retrasada (amor, capital, civilización).",

    "mc5.fc.capital.front": "¿Qué es el Capital según la Praxeología?",
    "mc5.fc.capital.back": "Tiempo almacenado. Es el resultado del ahorro: posponer consumo presente para invertir en procesos de producción más largos y productivos. Robinson ahorra peces para construir una red que multiplicará su producción futura.",

    "mc5.fc.marshmallow.front": "¿Qué demostró el Experimento del Malvavisco?",
    "mc5.fc.marshmallow.back": "Los niños capaces de retrasar la gratificación (baja preferencia temporal) tuvieron significativamente más éxito 20 años después: mejores empleos, matrimonios más estables, mejores métricas en general. La preferencia temporal predice el éxito en la vida.",

    // TimePreference Slider labels
    "mc5.tp.slider.title": "Simulador de Preferencia Temporal",
    "mc5.tp.slider.high": "Alta Preferencia Temporal",
    "mc5.tp.slider.low": "Baja Preferencia Temporal",
    "mc5.tp.slider.highDesc": "Estado de miedo. Gratificación inmediata. Procesos de producción cortos. Sin ahorro. Como estar desnudo en la jungla.",
    "mc5.tp.slider.lowDesc": "Estado de amor. Gratificación retrasada. Procesos de producción largos y sofisticados. Alto ahorro. Capital abundante.",
    "mc5.tp.slider.level": "Preferencia Temporal",
    "mc5.tp.slider.fear": "Miedo",
    "mc5.tp.slider.love": "Amor",
    "mc5.tp.slider.horizon": "Horizonte",
    "mc5.tp.slider.horizonShort": "Corto plazo: sobrevivir hoy",
    "mc5.tp.slider.horizonLong": "Largo plazo: construir para el futuro",
    "mc5.tp.slider.savings": "Ahorro",
    "mc5.tp.slider.savingsLow": "Bajo",
    "mc5.tp.slider.savingsHigh": "Alto",
    "mc5.tp.slider.production": "Producción",
    "mc5.tp.slider.productionSimple": "Simple",
    "mc5.tp.slider.productionComplex": "Compleja",

    // TaxGrowth Demo labels
    "mc5.tax.demo.title": "Simulador: Manzanos y Impuestos",
    "mc5.tax.demo.taxRate": "Tasa Impositiva",
    "mc5.tax.demo.year": "Año",
    "mc5.tax.demo.trees": "Árboles",
    "mc5.tax.demo.apples": "Manzanas",
    "mc5.tax.demo.freeMarket": "Mercado libre",
    "mc5.tax.demo.withTax": "Con impuestos",
    "mc5.tax.demo.lostGrowth": "Crecimiento perdido",
    "mc5.tax.demo.explanation": "Un granjero duplica sus manzanos cada año. Con impuestos, parte de sus ganancias es confiscada, destruyendo el crecimiento exponencial. A 50%, nunca llega al segundo árbol. Esto es 'lo que no se ve': el progreso que nunca existió.",
    "mc5.tax.demo.reset": "Reiniciar",
    "mc5.tax.demo.noTax": "Mercado libre",
    "mc5.tax.demo.lowTax": "Impuesto moderado",
    "mc5.tax.demo.highTax": "Impuesto alto",
    "mc5.tax.demo.confiscatory": "Confiscatorio",

    // ── TAB 3: MONEY & CIVILIZATION ──

    "mc5.money.title": "El Dinero y la Acción Humana",
    "mc5.money.desc": "El dinero resuelve dos problemas: la doble coincidencia de necesidades del trueque, y permitir cálculos económicos. Es improductivo en sí mismo — un stock muerto. Pero es un lenguaje para coordinar seres humanos.",

    "mc5.money.problems.title": "Los Dos Problemas que Resuelve",
    "mc5.money.problems.coincidence": "Doble coincidencia de necesidades: sin dinero, necesitas que alguien quiera exactamente lo que ofreces y ofrezca exactamente lo que quieres.",
    "mc5.money.problems.calculation": "Cálculo económico: permite planificar, presupuestar y comparar compensaciones.",

    "mc5.bitcoin.title": "Bitcoin: El Dinero como Información",
    "mc5.bitcoin.desc": "Bitcoin demostró que el dinero solo necesita ser información. La información está configurada de modo que es más costoso hacer trampa que seguir las reglas. Esto hace posible los 21 millones, la resistencia a la censura y el fin del doble gasto.",
    "mc5.bitcoin.abstract": "Es un acuerdo sobre reglas fijas entre seres humanos. No es misterioso. Es simplemente una forma más pura de hablar entre nosotros sobre valor.",

    "mc5.properties.title": "Propiedades del Buen Dinero",
    "mc5.properties.durability": "Durabilidad",
    "mc5.properties.portability": "Portabilidad",
    "mc5.properties.divisibility": "Divisibilidad",
    "mc5.properties.uniformity": "Uniformidad",
    "mc5.properties.scarcity": "Escasez",
    "mc5.properties.acceptance": "Aceptación",
    "mc5.properties.note": "Bitcoin tiene todas excepto la aceptación generalizada. Pero la aceptación es un derivado de las demás — llegará con el tiempo.",

    "mc5.prices.title": "El Precio Señala, No Mide",
    "mc5.prices.desc": "Los precios son ratios de intercambio históricos, no pronósticos. Una etiqueta de precio es una suposición de lo que alguien pagará, basada en el pasado. Se puede regatear por todo. Los precios nos permiten evitar la malinversión.",

    "mc5.socialism.title": "Por Qué el Socialismo No Funciona",
    "mc5.socialism.desc": "No es un problema de incentivos sino de señales de precios. Mises lo explicó en 1922: el planificador central no puede saber qué producir porque no hay señal de precios. El mercado libre descubre los deseos de las personas a través de lo que están dispuestos a pagar.",

    "mc5.competition.title": "Competencia Biológica vs. Cataláctica",
    "mc5.competition.biological": "Biológica: garra y colmillo. El ganador se lo lleva todo. Competencia por recursos escasos mediante la fuerza.",
    "mc5.competition.catallactic": "Cataláctica: mercado libre. El ganador es quien ofrece el mejor bien al menor costo. Beneficia a todos, especialmente al consumidor.",

    "mc5.freedom.title": "Definición de Libertad",
    "mc5.freedom.desc": "La esfera en la que un individuo puede elegir entre modos alternativos de acción. Cuanto más puedes elegir, más libre eres. También: si controlas tus ansias, eres libre internamente.",

    "mc5.civilization.title": "Civilización = Intercambio Voluntario",
    "mc5.civilization.desc": "El comercio voluntario es civilización. Ambas partes creen que se beneficiarán. Las interacciones involuntarias (fuerza, coerción) son bárbaras. La civilización comienza cuando se elige cooperación sobre dominación.",

    "mc5.slavery.title": "El Grado de Esclavitud",
    "mc5.slavery.desc": "Un esclavo es gravado al 100%. Si te gravan al 20%, eres un 20% esclavo. La coerción es impuestos + inflación. La Curva de Laffer sugiere una tasa 'óptima' para el estado. Svanholm argumenta que esa tasa es 0%.",

    "mc5.salvador.title": "Reflexión sobre El Salvador",
    "mc5.salvador.desc": "El Salvador pasó de capital mundial del asesinato a prosperidad. Su política de Bitcoin está allanando el camino para una sociedad más pacífica y con preferencia temporal más baja. La arquitectura más bella del mundo fue construida bajo el patrón oro.",

    // Quiz tab 3
    "mc5.quiz3.q": "¿Por qué el socialismo falla según la praxeología?",
    "mc5.quiz3.a": "No es un problema de incentivos sino de señales de precios. Sin mercado libre, el planificador central no puede saber qué producir porque no hay precios que revelen los verdaderos deseos de las personas. El mercado libre es el proceso voluntario que descubre qué necesita la sociedad.",

    // FlashCards tab 3
    "mc5.fc.money.front": "¿Qué es el Dinero según la Praxeología?",
    "mc5.fc.money.back": "Un lenguaje para expresar valor entre seres humanos. Improductivo en sí mismo (stock muerto), pero resuelve la doble coincidencia de necesidades y permite el cálculo económico. Bitcoin lo llevó a su forma más pura: dinero como información.",

    "mc5.fc.civilization.front": "¿Qué es Civilización en términos praxeológicos?",
    "mc5.fc.civilization.back": "Intercambio voluntario donde ambas partes creen beneficiarse. Lo opuesto: coerción (bárbaro). Competencia cataláctica (mercado) vs. biológica (fuerza). El libre comercio es civilización. Los impuestos son un grado de esclavitud.",

    "mc5.fc.socialism.front": "¿Por qué el Socialismo no funciona?",
    "mc5.fc.socialism.back": "Problema de señales de precios, no de incentivos. Sin mercado libre no hay forma de saber qué quiere la gente. Mises lo demostró en 1922: el planificador central produce malinversión — cosas que nadie quiere a costa de lo que la gente sí quiere.",

    // Resources
    "mc5.resources.title": "Recursos y Lecturas",
    "mc5.resources.desc": "Libros y conceptos mencionados en la clase sobre preferencia temporal, praxeología y economía austriaca.",
  },

  en: {
    // Metadata
    "mc5.title": "Temporal Preference: Praxeology, Money & Civilization",
    "mc5.date": "February 13, 2026",
    "mc5.description": "Praxeology, human action, time preference, savings as capital, money as information, free market vs. coercion, and why Bitcoin is the ultimate form of money.",
    "mc5.imageAlt": "An hourglass, savings, and seedlings illustrate time preference and long-term investment.",
    "mc5.subtitle": "From the axioms of praxeology to time preference, the role of savings, the function of money, and civilization as voluntary exchange.",
    "mc5.lecture": "Plan B Program — Lecture 5",
    "mc5.speaker": "Speaker: Knut Svanholm (Swanomon)",
    "mc5.location": "CUBO+, El Salvador",

    "mc5.summary": "Economics doesn't work like physics: humans act from free will, not predictable laws. Praxeology addresses this reality from irrefutable axioms — like mathematics — and deduces laws about human action without empirical experiments. Time preference is universal: we all prefer getting something now rather than later, which explains interest and the structure of savings. Robinson Crusoe and his fishing net illustrate how capital is stored time: postponing consumption to invest in tools multiplies future productivity. Money solves the double coincidence of wants and enables economic calculation; Bitcoin takes it to its purest form: information that coordinates value. Civilization emerges from voluntary exchange; coercion — taxes, inflation — degrades cooperation. A society with lower time preference builds more, saves more, and prospers.",

    "mc5.card.praxeology.title": "Praxeology: The Foundations",
    "mc5.card.praxeology.desc": "A priori science of human action. Irrefutable axioms, economics vs. empirical method, ordinal value hierarchy.",
    "mc5.card.time-preference.title": "Time Preference",
    "mc5.card.time-preference.desc": "Universal law: we all prefer now over later. Time as the ultimate resource. High vs. low preference. Marshmallow experiment.",
    "mc5.card.crusoe-capital.title": "Crusoe & Capital",
    "mc5.card.crusoe-capital.desc": "The fishing net as foundation of civilization. Savings = capital. Time components of action.",
    "mc5.card.money.title": "Money & Human Action",
    "mc5.card.money.desc": "Double coincidence of wants. Properties of good money. Prices signal, they don't measure. Why socialism fails.",
    "mc5.card.taxes.title": "Taxes & Time Preference",
    "mc5.card.taxes.desc": "The apple farmer: how taxes destroy exponential growth. Interactive simulator of taxes vs. capital.",
    "mc5.card.civilization.title": "Free Markets vs. Coercion",
    "mc5.card.civilization.desc": "Biological vs. catallactic competition. Civilization = voluntary exchange. Bitcoin as money-information.",
    "mc5.card.resources.title": "Resources & Readings",
    "mc5.card.resources.desc": "Recommended books on praxeology, time preference, and Austrian economics.",

    // Tabs
    "mc5.tab.praxeology": "Praxeology",
    "mc5.tab.preference": "Time Preference",
    "mc5.tab.money": "Money & Civilization",

    // ── TAB 1: PRAXEOLOGY ──

    "mc5.intro.title": "The Speaker: Knut Svanholm",
    "mc5.intro.desc": "Author of 'Sovereignty Through Mathematics' and 'Bitcoin: Everything Divided by 21 Million.' His background in shipping led him deep down the Bitcoin rabbit hole and into Austrian economics.",

    "mc5.praxeology.title": "The Foundations of Praxeology",
    "mc5.praxeology.desc": "Praxeology is an a priori science, like mathematics. It doesn't depend on empirical evidence but on deductive reasoning from first principles. Social sciences finally made as much sense as mathematics.",

    "mc5.empirical.title": "A Posteriori vs. A Priori Sciences",
    "mc5.empirical.desc": "Empirical sciences (physics, chemistry) depend on observation. Praxeology, like mathematics, starts from irrefutable axioms. We can know that 2+2=4 without testing it empirically.",

    "mc5.whynot.title": "Why Isn't Economics Empirical?",
    "mc5.whynot.desc": "Human beings act from free will. If you throw a rock in a lake, you can calculate when it hits the bottom. If you throw a human, they may swim, scream, enjoy it... Human action isn't predictable with the scientific method.",

    "mc5.axiom1.title": "Axiom 1: Human Action is Purposeful Behavior",
    "mc5.axiom1.desc": "Trying to argue against this requires showing purposeful behavior. In the act of refuting, you prove the statement true. It's logically irrefutable.",

    "mc5.axiom2.title": "Axiom 2: Humans Control Their Own Bodies",
    "mc5.axiom2.desc": "To argue against this, you need to use your tongue, vocal cords, mouth, and brain. By trying to refute, you're demonstrating that humans do control their bodies.",

    "mc5.action.title": "The Nature of Human Action",
    "mc5.action.desc": "The purpose of all action is to remove uneasiness. Whenever we do something on purpose, we imagine a future state where we'll feel less uneasy.",
    "mc5.action.rational": "'Rational' in praxeology means 'with purpose.' It doesn't mean smart or something you'd do. Just that it's done with a specific intention.",
    "mc5.action.inaction": "Inaction is also an action. If we believe doing nothing gives us the most satisfaction, we choose to do nothing.",

    "mc5.values.title": "The Hierarchy of Values",
    "mc5.values.desc": "What we choose to do reveals our value hierarchy. This hierarchy is always ordinal (we can rank preferences) and never cardinal (we can't measure how much more we like something). Values are revealed through action, not words.",
    "mc5.values.politician": "If a politician says sea levels will rise and then buys beachfront property, look at what they do, not what they say.",

    // Quiz tab 1
    "mc5.quiz1.q": "Why is praxeology an a priori science rather than empirical?",
    "mc5.quiz1.a": "Because human action is purposeful and free, not predictable like physical phenomena. Praxeology's axioms are logically irrefutable: trying to deny them proves them true. We don't need empirical observation to derive its laws, only deductive reasoning from first principles.",

    // FlashCards tab 1
    "mc5.fc.praxeology.front": "What is Praxeology?",
    "mc5.fc.praxeology.back": "The science of human action. An a priori science that, like mathematics, starts from irrefutable axioms and uses deductive reasoning. Its first axiom: human action is purposeful behavior (trying to deny it proves it true).",

    "mc5.fc.action.front": "What is 'Rational' in Praxeology?",
    "mc5.fc.action.back": "It means 'with purpose.' It doesn't imply intelligence or that it's what you'd do. All action has a specific intention: to remove uneasiness. Even inaction is an action if we consciously choose to do nothing.",

    "mc5.fc.ordinal.front": "Why Are Values Ordinal, Not Cardinal?",
    "mc5.fc.ordinal.back": "We can know we prefer A over B, but can't measure how much more. Money signals prices but doesn't measure value. Values are revealed through actions, not words.",

    // ── TAB 2: TEMPORAL PREFERENCE ──

    "mc5.tp.title": "The Universal Law of Time Preference",
    "mc5.tp.desc": "All human beings prefer getting something now rather than later. Time preference is always positive. This is why interest exists: it's simply a price of the future.",
    "mc5.tp.formal": "Universal law: all actions prefer satisfaction sooner rather than later. Even saving provides immediate satisfaction — the satisfaction of knowing we'll have resources in the future.",

    "mc5.time.title": "Time: The Ultimate Resource",
    "mc5.time.desc": "Time cannot be accumulated, stored, or recovered. Even in a world of unlimited resources, we'd still need to decide how to allocate our time. It's naturally scarce for everyone.",
    "mc5.time.mortality": "We don't know when we'll die. We must act as if we could be hit by a bus tomorrow. That's why we prefer things now rather than never.",
    "mc5.time.immortal": "An immortal, indestructible being would never have incentives to act. Why do anything if you can postpone everything forever?",

    "mc5.prax.time.title": "The Praxeological Framework of Time",
    "mc5.prax.time.past": "Past: the time before an action occurs.",
    "mc5.prax.time.present": "Present: the span during which the action takes place.",
    "mc5.prax.time.future": "Future: the time after the action is completed.",
    "mc5.prax.time.extended": "In praxeology, the present is not an instant but a continuous process: perceiving uneasiness, forming a plan, and acting to remove it.",

    "mc5.highlow.title": "High vs. Low Time Preference",
    "mc5.highlow.high": "High Time Preference",
    "mc5.highlow.high.desc": "Prioritizes immediate gratification. State of fear. Like being naked in the jungle: you need shelter and food to survive right now.",
    "mc5.highlow.low": "Low Time Preference",
    "mc5.highlow.low.desc": "Willing to delay satisfaction for greater benefits. State of love. More resources, more security, more capacity to be loving toward others.",
    "mc5.highlow.fear": "Fear",
    "mc5.highlow.love": "Love",

    "mc5.crusoe.title": "Robinson Crusoe & the Fishing Net",
    "mc5.crusoe.desc": "Robinson is hungry and fishes with his hands (fast but inefficient). Deciding to build a net requires low time preference: delaying consumption for greater future productivity. The saved fish during construction represents capital. Savings are the foundation of civilization.",
    "mc5.crusoe.hands": "Fishing with hands: fast, inefficient. High time preference.",
    "mc5.crusoe.net": "Building net: slow, but multiplies production. Low time preference.",
    "mc5.crusoe.capital": "Saved fish = capital. Savings fund investment in better technology.",

    "mc5.production.title": "Time Components of Action",
    "mc5.production.work": "Work time: the effort dedicated to the goal.",
    "mc5.production.wait": "Wait time: the interval between effort and result.",
    "mc5.production.foresight": "Foresight period: the time horizon of decisions.",
    "mc5.production.utility": "Utility duration: how long the result provides satisfaction.",

    "mc5.capital.title": "Capital = Stored Time",
    "mc5.capital.desc": "By lowering time preference, you accelerate capital accumulation. Longer, more sophisticated production processes increase productivity. More capital = fewer sacrifices to reach your goals.",

    "mc5.tax.title": "The Impact of Taxation",
    "mc5.tax.desc": "A farmer with one apple tree can double their trees each year (exponential growth). With 50% taxation, they never get to the second tree. This is 'the unseen': we don't know how much better the world could have been without so much intervention.",

    "mc5.marshmallow.title": "The Marshmallow Experiment",
    "mc5.marshmallow.desc": "Stanford, 1970s: kids who waited 20 minutes for a second marshmallow had better jobs, more stable marriages, and more success 20 years later. Time preference is a powerful predictor of life success.",

    "mc5.interest.title": "Negative Interest Rates: An Absurdity",
    "mc5.interest.desc": "Time preference is always positive, so interest rates cannot be negative. The only reason they 'are' is because money is being printed. In a free market with sound money, the market naturally reduces interest rates without central planning.",

    // Quiz tab 2
    "mc5.quiz2.q": "Why is time preference always positive?",
    "mc5.quiz2.a": "Because all humans are mortal and time is their scarcest resource. Nobody wants to postpone satisfaction indefinitely. Even saving provides immediate satisfaction (the security of having future resources). An immortal being would have no incentive to act.",

    // FlashCards tab 2
    "mc5.fc.tp.front": "What is Time Preference?",
    "mc5.fc.tp.back": "The universal tendency to prefer satisfaction sooner rather than later. Always positive. It's why interest exists: a price of the future. High time preference = immediate gratification (fear). Low = delayed gratification (love, capital, civilization).",

    "mc5.fc.capital.front": "What is Capital According to Praxeology?",
    "mc5.fc.capital.back": "Stored time. The result of saving: postponing present consumption to invest in longer, more productive production processes. Robinson saves fish to build a net that multiplies future production.",

    "mc5.fc.marshmallow.front": "What Did the Marshmallow Experiment Show?",
    "mc5.fc.marshmallow.back": "Children able to delay gratification (low time preference) were significantly more successful 20 years later: better jobs, more stable marriages, better metrics overall. Time preference predicts life success.",

    // TimePreference Slider labels
    "mc5.tp.slider.title": "Time Preference Simulator",
    "mc5.tp.slider.high": "High Time Preference",
    "mc5.tp.slider.low": "Low Time Preference",
    "mc5.tp.slider.highDesc": "State of fear. Immediate gratification. Short production processes. No savings. Like being naked in the jungle.",
    "mc5.tp.slider.lowDesc": "State of love. Delayed gratification. Long, sophisticated production processes. High savings. Abundant capital.",
    "mc5.tp.slider.level": "Time Preference",
    "mc5.tp.slider.fear": "Fear",
    "mc5.tp.slider.love": "Love",
    "mc5.tp.slider.horizon": "Horizon",
    "mc5.tp.slider.horizonShort": "Short-term: survive today",
    "mc5.tp.slider.horizonLong": "Long-term: build for the future",
    "mc5.tp.slider.savings": "Savings",
    "mc5.tp.slider.savingsLow": "Low",
    "mc5.tp.slider.savingsHigh": "High",
    "mc5.tp.slider.production": "Production",
    "mc5.tp.slider.productionSimple": "Simple",
    "mc5.tp.slider.productionComplex": "Complex",

    // TaxGrowth Demo labels
    "mc5.tax.demo.title": "Simulator: Apple Trees & Taxation",
    "mc5.tax.demo.taxRate": "Tax Rate",
    "mc5.tax.demo.year": "Year",
    "mc5.tax.demo.trees": "Trees",
    "mc5.tax.demo.apples": "Apples",
    "mc5.tax.demo.freeMarket": "Free market",
    "mc5.tax.demo.withTax": "With taxes",
    "mc5.tax.demo.lostGrowth": "Lost growth",
    "mc5.tax.demo.explanation": "A farmer doubles apple trees each year. With taxes, part of their profit is confiscated, destroying exponential growth. At 50%, they never reach the second tree. This is 'the unseen': the progress that never existed.",
    "mc5.tax.demo.reset": "Reset",
    "mc5.tax.demo.noTax": "Free market",
    "mc5.tax.demo.lowTax": "Moderate tax",
    "mc5.tax.demo.highTax": "High tax",
    "mc5.tax.demo.confiscatory": "Confiscatory",

    // ── TAB 3: MONEY & CIVILIZATION ──

    "mc5.money.title": "Money & Human Action",
    "mc5.money.desc": "Money solves two problems: the double coincidence of wants in barter, and enabling economic calculation. It's unproductive itself — a dead stock. But it's a language to coordinate human beings.",

    "mc5.money.problems.title": "The Two Problems It Solves",
    "mc5.money.problems.coincidence": "Double coincidence of wants: without money, you need someone who wants exactly what you offer and offers exactly what you want.",
    "mc5.money.problems.calculation": "Economic calculation: allows planning, budgeting, and comparing tradeoffs.",

    "mc5.bitcoin.title": "Bitcoin: Money as Information",
    "mc5.bitcoin.desc": "Bitcoin showed that money only needs to be information. The information is configured so that cheating is more costly than following the rules. This makes 21 million possible, censorship resistance, and the end of double spending.",
    "mc5.bitcoin.abstract": "It's an agreement on fixed rules between humans. It's not mysterious. It's simply a purer way of talking to each other about value.",

    "mc5.properties.title": "Properties of Good Money",
    "mc5.properties.durability": "Durability",
    "mc5.properties.portability": "Portability",
    "mc5.properties.divisibility": "Divisibility",
    "mc5.properties.uniformity": "Uniformity",
    "mc5.properties.scarcity": "Scarcity",
    "mc5.properties.acceptance": "Acceptance",
    "mc5.properties.note": "Bitcoin has all except widespread acceptance. But acceptance is a derivative of the others — it'll come with time.",

    "mc5.prices.title": "Prices Signal, They Don't Measure",
    "mc5.prices.desc": "Prices are historical exchange ratios, not forecasts. A price tag is a guess of what someone will pay, based on the past. Everything can be haggled. Prices help us avoid malinvestment.",

    "mc5.socialism.title": "Why Socialism Doesn't Work",
    "mc5.socialism.desc": "It's not an incentive problem but a price signal problem. Mises explained it in 1922: the central planner can't know what to produce because there are no price signals. The free market discovers people's wants through what they're willing to pay.",

    "mc5.competition.title": "Biological vs. Catallactic Competition",
    "mc5.competition.biological": "Biological: tooth and claw. Winner takes all. Competition for scarce resources through force.",
    "mc5.competition.catallactic": "Catallactic: free market. The winner provides the best good at the lowest cost. Benefits everyone, especially the consumer.",

    "mc5.freedom.title": "Definition of Freedom",
    "mc5.freedom.desc": "The sphere in which an individual is in a position to choose between alternative modes of action. The more you can choose, the freer you are. Also: if you control your cravings, you're free internally.",

    "mc5.civilization.title": "Civilization = Voluntary Exchange",
    "mc5.civilization.desc": "Voluntary trade is civilization. Both parties believe they'll benefit. Involuntary interactions (force, coercion) are barbaric. Civilization begins when cooperation is chosen over domination.",

    "mc5.slavery.title": "The Degree of Slavery",
    "mc5.slavery.desc": "A slave is taxed at 100%. If you're taxed at 20%, you're 20% a slave. Coercion equals taxes plus inflation. The Laffer Curve suggests an 'optimal' rate for the state. Svanholm argues that rate is 0%.",

    "mc5.salvador.title": "Reflection on El Salvador",
    "mc5.salvador.desc": "El Salvador went from murder capital of the world to prosperity. Its Bitcoin policy is paving the way for a more peaceful society with lower time preference. The most beautiful architecture in the world was built under the gold standard.",

    // Quiz tab 3
    "mc5.quiz3.q": "Why does socialism fail according to praxeology?",
    "mc5.quiz3.a": "It's not an incentive problem but a price signal problem. Without a free market, the central planner can't know what to produce because there are no prices revealing people's true wants. The free market is the voluntary process that discovers what society needs.",

    // FlashCards tab 3
    "mc5.fc.money.front": "What is Money According to Praxeology?",
    "mc5.fc.money.back": "A language to express value between human beings. Unproductive itself (dead stock), but solves the double coincidence of wants and enables economic calculation. Bitcoin took it to its purest form: money as information.",

    "mc5.fc.civilization.front": "What is Civilization in Praxeological Terms?",
    "mc5.fc.civilization.back": "Voluntary exchange where both parties believe they'll benefit. The opposite: coercion (barbaric). Catallactic competition (market) vs. biological (force). Free trade is civilization. Taxes are a degree of slavery.",

    "mc5.fc.socialism.front": "Why Doesn't Socialism Work?",
    "mc5.fc.socialism.back": "Price signal problem, not incentives. Without a free market there's no way to know what people want. Mises showed this in 1922: the central planner produces malinvestment — things nobody wants at the cost of what people do want.",

    // Resources
    "mc5.resources.title": "Resources & Readings",
    "mc5.resources.desc": "Books and concepts mentioned in the lecture on time preference, praxeology, and Austrian economics.",
  },
};
