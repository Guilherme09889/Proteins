(function () {
  "use strict";

  var STORAGE_KEY = "proteins-lang";
  var DEFAULT_LANG = "pt";
  var HTML_LANG = { pt: "pt-BR", es: "es", en: "en" };

  var DICT = {
    pt: {
      page_title: "Proteins — Proteína sustentável de BSF",

      brand_aria: "Proteins — ir para o início",
      menu_aria: "Abrir menu",
      nav_home: "Início",
      nav_mission: "Missão",
      nav_products: "Produtos",
      nav_contact: "Contato",
      lang_label: "Idioma",

      prod_farinha: "Farinha de larva",
      prod_oleo: "Óleo de inseto",
      prod_vivas: "Larvas vivas",
      prod_secas: "Larvas secas",
      prod_frass: "Frass",

      hero_lead: "Seja bem-vindo.",
      hero_p1: "Acreditamos que alimentar o mundo não precisa custar o planeta — e foi por isso que olhamos para onde quase ninguém olhava: uma pequena larva, capaz de transformar o que seria desperdício em proteína de verdade.",
      hero_p2: "Dela nasce uma nutrição de alta digestibilidade para aves, suínos, peixes e pets, com uma fração da pegada ambiental dos métodos tradicionais. Cada ciclo que fechamos é menos terra explorada, menos água consumida, menos desperdício deixado para trás.",
      hero_p3: "Porque cada escolha importa. E, ao lado dos nossos clientes, escolhemos um futuro em que crescer e cuidar caminham lado a lado — pelas pessoas, pelos animais e pela terra que herdamos.",
      hero_p4: "Essa é a nossa razão de existir. Esse é o futuro que construímos, juntos.",

      mission_kicker: "Economia circular",
      mission_statement: "Na Proteins, enxergamos valor onde o mundo enxerga descarte.",
      mission_p1: "Usando a tecnologia da Mosca-Soldado-Negra (BSF), praticamos a economia circular em sua forma mais pura: coletamos resíduos orgânicos que seriam jogados fora e os entregamos às nossas larvas. Em poucos dias, elas devoram o que era “lixo” e o transformam em biomassa nobre, de altíssima qualidade.",
      mission_intro: "Desse ciclo nascem cinco soluções que alimentam a vida:",
      mission_li1: "<strong>Farinha de Larva</strong> — rica em proteína e aminoácidos, substitui a soja e a farinha de peixe nas rações.",
      mission_li2: "<strong>Óleo de Inseto</strong> — fonte de energia saudável e rico em ácido láurico, nutre os animais com mais eficiência.",
      mission_li3: "<strong>Larvas Vivas</strong> — alimentam peixes, aves, répteis e servem à criação.",
      mission_li4: "<strong>Larvas Secas</strong> — práticas e duráveis, abastecem o mercado de pet food.",
      mission_li5: "<strong>Frass</strong> — nosso fertilizante orgânico, devolve à terra a força para fazer crescer.",
      mission_p2: "É um equilíbrio perfeito: de um lado, limpamos o meio ambiente consumindo o que seria desperdício. Do outro, entregamos nutrição de alta performance para animais e plantações.",
      mission_p3: "Tudo volta ao seu lugar. Nada se perde. Esse é o ciclo que a Proteins escolheu fechar — pela terra, pelos animais e por um futuro onde nada é desperdiçado.",
      mission_photo_alt: "Larvas da Mosca-Soldado-Negra usadas no processo da Proteins",

      aviso: "Todos os produtos são comercializados <strong>sob consulta</strong>. Fale com nosso time para negociar volumes, condições e preços.",

      sub_about: "Sobre o produto",
      sub_benefits: "Benefícios",
      sub_main_benefits: "Principais benefícios",
      sub_main_apps: "Principais aplicações",

      p1_kicker: "Proteína",
      p1_name: "Farinha de larva",
      p1_about: "A farinha de BSF é uma fonte sustentável de proteína de alta qualidade, produzida a partir de larvas criadas em um sistema de economia circular. Rica em aminoácidos essenciais, lipídios, minerais e compostos bioativos, é uma excelente alternativa para formulações destinadas à aquicultura, avicultura, suinocultura, pet food e outras aplicações em nutrição animal.",
      p1_b1: "Alto teor proteico.",
      p1_b2: "Excelente digestibilidade.",
      p1_b3: "Fonte natural de nutrientes essenciais.",
      p1_b4: "Produção sustentável com baixa pegada ambiental.",
      p1_b5: "Contribuição para a redução da dependência de ingredientes convencionais.",

      p2_kicker: "Energia &amp; lipídios",
      p2_name: "Óleo de inseto",
      p2_about: "O óleo de BSF é um ingrediente funcional obtido a partir das larvas da Mosca-Soldado-Negra, caracterizado pela presença de ácidos graxos de interesse nutricional, especialmente o ácido láurico. Pode ser utilizado em formulações para nutrição animal, contribuindo como fonte energética e ingrediente funcional.",
      p2_b1: "Fonte concentrada de energia.",
      p2_b2: "Rico em ácido láurico.",
      p2_b3: "Excelente estabilidade oxidativa.",
      p2_b4: "Alternativa sustentável a óleos convencionais.",
      p2_b5: "Aplicação em rações para diferentes espécies animais.",

      p3_kicker: "In natura",
      p3_name: "Larvas vivas de Mosca-Soldado-Negra (BSF)",
      p3_about1: "As larvas vivas de Mosca-Soldado-Negra produzidas pela PROTEINS são criadas sob rigorosos padrões de qualidade e manejo, garantindo elevado desempenho nutricional e excelente vigor biológico. São destinadas principalmente à alimentação animal, reprodução, pesquisa, compostagem biológica e projetos de produção de insetos.",
      p3_about2: "As larvas vivas representam uma alternativa natural e sustentável para suplementação alimentar de aves, peixes, répteis e outras espécies, fornecendo proteínas, lipídios e micronutrientes essenciais.",
      p3_a1: "Alimentação de aves ornamentais e de produção.",
      p3_a2: "Aquicultura e piscicultura.",
      p3_a3: "Alimentação de répteis e animais exóticos.",
      p3_a4: "Produção de matrizes e reprodução de BSF.",
      p3_a5: "Compostagem e bioconversão de resíduos orgânicos.",
      p3_a6: "Pesquisa e desenvolvimento.",
      p3_b1: "Elevado valor nutricional.",
      p3_b2: "Alta palatabilidade.",
      p3_b3: "Produto natural e sustentável.",
      p3_b4: "Excelente desempenho zootécnico.",
      p3_b5: "Produção alinhada aos princípios da economia circular.",

      p4_kicker: "Desidratado",
      p4_name: "Larvas secas de Mosca-Soldado-Negra (BSF)",
      p4_about1: "As larvas secas de BSF são obtidas por meio de um processo controlado de desidratação, preservando suas características nutricionais e proporcionando maior estabilidade, facilidade de armazenamento e praticidade de uso.",
      p4_about2: "Ricas em proteínas, lipídios e minerais, são uma excelente opção para utilização direta na alimentação animal ou como ingrediente para formulações nutricionais.",
      p4_a1: "Alimentação de aves.",
      p4_a2: "Aquicultura e piscicultura.",
      p4_a3: "Pet food.",
      p4_a4: "Alimentação de répteis e animais exóticos.",
      p4_a5: "Formulações para nutrição animal.",
      p4_a6: "Pesquisa e desenvolvimento de novos produtos.",
      p4_b1: "Alto teor de proteína e energia.",
      p4_b2: "Longa vida útil.",
      p4_b3: "Fácil armazenamento e transporte.",
      p4_b4: "Produto natural e sustentável.",
      p4_b5: "Excelente aceitação pelos animais.",
      p4_b6: "Redução de perdas associadas ao armazenamento de produtos frescos.",

      p5_kicker: "Fertilizante",
      p5_name: "Frass",
      p5_about: "O frass é um fertilizante orgânico natural proveniente do processo de criação das larvas. Rico em matéria orgânica e nutrientes, auxilia na melhoria da fertilidade do solo, no desenvolvimento das plantas e na promoção da atividade microbiológica.",
      p5_b1: "Melhora a estrutura do solo.",
      p5_b2: "Favorece a retenção de água.",
      p5_b3: "Fonte natural de nutrientes.",
      p5_b4: "Contribui para a agricultura sustentável.",
      p5_b5: "Pode ser utilizado em diversas culturas agrícolas.",

      cta_kicker: "Biopark · Toledo (PR)",
      cta_title: "Onde a ciência encontra a sustentabilidade",
      cta_lead: "Instalada no ecossistema de inovação do Biopark, em Toledo (PR), a PROTEINS opera na interseção entre ciência, tecnologia e sustentabilidade. A empresa desenvolve soluções que exploram o potencial das proteínas de origem entomológica para gerar ingredientes de alto valor nutricional, com foco em eficiência produtiva, qualidade e responsabilidade ambiental. A presença dentro do Biopark conecta a operação a uma rede de pesquisa, infraestrutura tecnológica e parcerias acadêmicas que ampliam sua capacidade de inovação.",

      contact_kicker: "Contato",
      contact_title: "Fale com a gente",
      contact_lead: "Quer conhecer nossos produtos ou conversar sobre uma parceria? Escolha o canal que preferir.",
      contact_email_label: "E-mail",
      contact_copy: "© 2026 Proteins · Biopark, Toledo (PR)",

      contato_label: "Valores sob consulta",
      contato_btn: "Fale conosco",
      contato_aria: "Fale conosco sobre {prod} pelo WhatsApp",
      contato_float_aria: "Fale com a Proteins pelo WhatsApp",
      contato_msg: "Olá! Tenho interesse no produto “{prod}”. Poderia me passar mais informações e valores?"
    },

    es: {
      page_title: "Proteins — Proteína sostenible de BSF",

      brand_aria: "Proteins — ir al inicio",
      menu_aria: "Abrir menú",
      nav_home: "Inicio",
      nav_mission: "Misión",
      nav_products: "Productos",
      nav_contact: "Contacto",
      lang_label: "Idioma",

      prod_farinha: "Harina de larva",
      prod_oleo: "Aceite de insecto",
      prod_vivas: "Larvas vivas",
      prod_secas: "Larvas secas",
      prod_frass: "Frass",

      hero_lead: "Te damos la bienvenida.",
      hero_p1: "Creemos que alimentar al mundo no tiene por qué costarle al planeta — y por eso miramos donde casi nadie miraba: una pequeña larva, capaz de transformar lo que sería desperdicio en proteína de verdad.",
      hero_p2: "De ella nace una nutrición de alta digestibilidad para aves, cerdos, peces y mascotas, con una fracción de la huella ambiental de los métodos tradicionales. Cada ciclo que cerramos es menos tierra explotada, menos agua consumida, menos desperdicio dejado atrás.",
      hero_p3: "Porque cada elección importa. Y, junto a nuestros clientes, elegimos un futuro en el que crecer y cuidar caminan lado a lado — por las personas, por los animales y por la tierra que heredamos.",
      hero_p4: "Esa es nuestra razón de existir. Ese es el futuro que construimos, juntos.",

      mission_kicker: "Economía circular",
      mission_statement: "En Proteins, vemos valor donde el mundo ve descarte.",
      mission_p1: "Usando la tecnología de la Mosca Soldado Negra (BSF), practicamos la economía circular en su forma más pura: recolectamos residuos orgánicos que serían desechados y se los entregamos a nuestras larvas. En pocos días, devoran lo que era “basura” y lo transforman en biomasa noble, de altísima calidad.",
      mission_intro: "De este ciclo nacen cinco soluciones que alimentan la vida:",
      mission_li1: "<strong>Harina de Larva</strong> — rica en proteína y aminoácidos, sustituye la soja y la harina de pescado en los piensos.",
      mission_li2: "<strong>Aceite de Insecto</strong> — fuente de energía saludable y rico en ácido láurico, nutre a los animales con más eficiencia.",
      mission_li3: "<strong>Larvas Vivas</strong> — alimentan peces, aves, reptiles y sirven para la cría.",
      mission_li4: "<strong>Larvas Secas</strong> — prácticas y duraderas, abastecen el mercado de pet food.",
      mission_li5: "<strong>Frass</strong> — nuestro fertilizante orgánico, devuelve a la tierra la fuerza para hacer crecer.",
      mission_p2: "Es un equilibrio perfecto: por un lado, limpiamos el medio ambiente consumiendo lo que sería desperdicio. Por el otro, entregamos nutrición de alto rendimiento para animales y cultivos.",
      mission_p3: "Todo vuelve a su lugar. Nada se pierde. Ese es el ciclo que Proteins eligió cerrar — por la tierra, por los animales y por un futuro donde nada se desperdicia.",
      mission_photo_alt: "Larvas de la Mosca Soldado Negra usadas en el proceso de Proteins",

      aviso: "Todos los productos se comercializan <strong>bajo consulta</strong>. Habla con nuestro equipo para negociar volúmenes, condiciones y precios.",

      sub_about: "Sobre el producto",
      sub_benefits: "Beneficios",
      sub_main_benefits: "Principales beneficios",
      sub_main_apps: "Principales aplicaciones",

      p1_kicker: "Proteína",
      p1_name: "Harina de larva",
      p1_about: "La harina de BSF es una fuente sostenible de proteína de alta calidad, producida a partir de larvas criadas en un sistema de economía circular. Rica en aminoácidos esenciales, lípidos, minerales y compuestos bioactivos, es una excelente alternativa para formulaciones destinadas a la acuicultura, avicultura, porcicultura, pet food y otras aplicaciones en nutrición animal.",
      p1_b1: "Alto contenido proteico.",
      p1_b2: "Excelente digestibilidad.",
      p1_b3: "Fuente natural de nutrientes esenciales.",
      p1_b4: "Producción sostenible con baja huella ambiental.",
      p1_b5: "Contribución a la reducción de la dependencia de ingredientes convencionales.",

      p2_kicker: "Energía &amp; lípidos",
      p2_name: "Aceite de insecto",
      p2_about: "El aceite de BSF es un ingrediente funcional obtenido a partir de las larvas de la Mosca Soldado Negra, caracterizado por la presencia de ácidos grasos de interés nutricional, especialmente el ácido láurico. Puede utilizarse en formulaciones para nutrición animal, contribuyendo como fuente energética e ingrediente funcional.",
      p2_b1: "Fuente concentrada de energía.",
      p2_b2: "Rico en ácido láurico.",
      p2_b3: "Excelente estabilidad oxidativa.",
      p2_b4: "Alternativa sostenible a los aceites convencionales.",
      p2_b5: "Aplicación en piensos para diferentes especies animales.",

      p3_kicker: "In natura",
      p3_name: "Larvas vivas de Mosca Soldado Negra (BSF)",
      p3_about1: "Las larvas vivas de Mosca Soldado Negra producidas por PROTEINS se crían bajo rigurosos estándares de calidad y manejo, garantizando un elevado desempeño nutricional y un excelente vigor biológico. Están destinadas principalmente a la alimentación animal, la reproducción, la investigación, el compostaje biológico y proyectos de producción de insectos.",
      p3_about2: "Las larvas vivas representan una alternativa natural y sostenible para la suplementación alimentaria de aves, peces, reptiles y otras especies, aportando proteínas, lípidos y micronutrientes esenciales.",
      p3_a1: "Alimentación de aves ornamentales y de producción.",
      p3_a2: "Acuicultura y piscicultura.",
      p3_a3: "Alimentación de reptiles y animales exóticos.",
      p3_a4: "Producción de matrices y reproducción de BSF.",
      p3_a5: "Compostaje y bioconversión de residuos orgánicos.",
      p3_a6: "Investigación y desarrollo.",
      p3_b1: "Elevado valor nutricional.",
      p3_b2: "Alta palatabilidad.",
      p3_b3: "Producto natural y sostenible.",
      p3_b4: "Excelente desempeño zootécnico.",
      p3_b5: "Producción alineada con los principios de la economía circular.",

      p4_kicker: "Deshidratado",
      p4_name: "Larvas secas de Mosca Soldado Negra (BSF)",
      p4_about1: "Las larvas secas de BSF se obtienen mediante un proceso controlado de deshidratación, preservando sus características nutricionales y proporcionando mayor estabilidad, facilidad de almacenamiento y practicidad de uso.",
      p4_about2: "Ricas en proteínas, lípidos y minerales, son una excelente opción para su uso directo en la alimentación animal o como ingrediente para formulaciones nutricionales.",
      p4_a1: "Alimentación de aves.",
      p4_a2: "Acuicultura y piscicultura.",
      p4_a3: "Pet food.",
      p4_a4: "Alimentación de reptiles y animales exóticos.",
      p4_a5: "Formulaciones para nutrición animal.",
      p4_a6: "Investigación y desarrollo de nuevos productos.",
      p4_b1: "Alto contenido de proteína y energía.",
      p4_b2: "Larga vida útil.",
      p4_b3: "Fácil almacenamiento y transporte.",
      p4_b4: "Producto natural y sostenible.",
      p4_b5: "Excelente aceptación por parte de los animales.",
      p4_b6: "Reducción de pérdidas asociadas al almacenamiento de productos frescos.",

      p5_kicker: "Fertilizante",
      p5_name: "Frass",
      p5_about: "El frass es un fertilizante orgánico natural proveniente del proceso de cría de las larvas. Rico en materia orgánica y nutrientes, ayuda a mejorar la fertilidad del suelo, el desarrollo de las plantas y la promoción de la actividad microbiológica.",
      p5_b1: "Mejora la estructura del suelo.",
      p5_b2: "Favorece la retención de agua.",
      p5_b3: "Fuente natural de nutrientes.",
      p5_b4: "Contribuye a la agricultura sostenible.",
      p5_b5: "Puede utilizarse en diversos cultivos agrícolas.",

      cta_kicker: "Biopark · Toledo (PR)",
      cta_title: "Donde la ciencia se encuentra con la sostenibilidad",
      cta_lead: "Instalada en el ecosistema de innovación del Biopark, en Toledo (PR), PROTEINS opera en la intersección entre ciencia, tecnología y sostenibilidad. La empresa desarrolla soluciones que exploran el potencial de las proteínas de origen entomológico para generar ingredientes de alto valor nutricional, con foco en la eficiencia productiva, la calidad y la responsabilidad ambiental. La presencia dentro del Biopark conecta la operación a una red de investigación, infraestructura tecnológica y alianzas académicas que amplían su capacidad de innovación.",

      contact_kicker: "Contacto",
      contact_title: "Habla con nosotros",
      contact_lead: "¿Quieres conocer nuestros productos o conversar sobre una alianza? Elige el canal que prefieras.",
      contact_email_label: "Correo",
      contact_copy: "© 2026 Proteins · Biopark, Toledo (PR)",

      contato_label: "Precios bajo consulta",
      contato_btn: "Habla con nosotros",
      contato_aria: "Habla con nosotros sobre {prod} por WhatsApp",
      contato_float_aria: "Habla con Proteins por WhatsApp",
      contato_msg: "¡Hola! Me interesa el producto “{prod}”. ¿Podrían darme más información y precios?"
    },

    en: {
      page_title: "Proteins — Sustainable BSF protein",

      brand_aria: "Proteins — go to the top",
      menu_aria: "Open menu",
      nav_home: "Home",
      nav_mission: "Mission",
      nav_products: "Products",
      nav_contact: "Contact",
      lang_label: "Language",

      prod_farinha: "Larvae meal",
      prod_oleo: "Insect oil",
      prod_vivas: "Live larvae",
      prod_secas: "Dried larvae",
      prod_frass: "Frass",

      hero_lead: "Welcome.",
      hero_p1: "We believe that feeding the world shouldn't cost the planet — that's why we looked where almost no one was looking: a tiny larva, capable of turning what would be waste into real protein.",
      hero_p2: "From it comes highly digestible nutrition for poultry, pigs, fish and pets, with a fraction of the environmental footprint of traditional methods. Every cycle we close means less land exploited, less water consumed, less waste left behind.",
      hero_p3: "Because every choice matters. And, alongside our clients, we choose a future where growing and caring go hand in hand — for people, for animals and for the land we inherit.",
      hero_p4: "This is our reason to exist. This is the future we build, together.",

      mission_kicker: "Circular economy",
      mission_statement: "At Proteins, we see value where the world sees waste.",
      mission_p1: "Using Black Soldier Fly (BSF) technology, we practice the circular economy in its purest form: we collect organic waste that would be thrown away and feed it to our larvae. In just a few days, they devour what was “trash” and turn it into premium, top-quality biomass.",
      mission_intro: "From this cycle come five solutions that feed life:",
      mission_li1: "<strong>Larvae Meal</strong> — rich in protein and amino acids, it replaces soy and fish meal in animal feed.",
      mission_li2: "<strong>Insect Oil</strong> — a healthy energy source rich in lauric acid, it nourishes animals more efficiently.",
      mission_li3: "<strong>Live Larvae</strong> — feed for fish, poultry and reptiles, and useful for breeding.",
      mission_li4: "<strong>Dried Larvae</strong> — practical and durable, they supply the pet food market.",
      mission_li5: "<strong>Frass</strong> — our organic fertilizer, it returns to the soil the strength to grow.",
      mission_p2: "It's a perfect balance: on one side, we clean up the environment by consuming what would be waste. On the other, we deliver high-performance nutrition for animals and crops.",
      mission_p3: "Everything returns to its place. Nothing is lost. This is the cycle Proteins chose to close — for the land, for the animals and for a future where nothing is wasted.",
      mission_photo_alt: "Black Soldier Fly larvae used in the Proteins process",

      aviso: "All products are sold <strong>on request</strong>. Talk to our team to negotiate volumes, terms and prices.",

      sub_about: "About the product",
      sub_benefits: "Benefits",
      sub_main_benefits: "Key benefits",
      sub_main_apps: "Key applications",

      p1_kicker: "Protein",
      p1_name: "Larvae meal",
      p1_about: "BSF meal is a sustainable source of high-quality protein, produced from larvae raised in a circular economy system. Rich in essential amino acids, lipids, minerals and bioactive compounds, it is an excellent alternative for formulations aimed at aquaculture, poultry farming, pig farming, pet food and other animal nutrition applications.",
      p1_b1: "High protein content.",
      p1_b2: "Excellent digestibility.",
      p1_b3: "Natural source of essential nutrients.",
      p1_b4: "Sustainable production with a low environmental footprint.",
      p1_b5: "Helps reduce dependence on conventional ingredients.",

      p2_kicker: "Energy &amp; lipids",
      p2_name: "Insect oil",
      p2_about: "BSF oil is a functional ingredient obtained from Black Soldier Fly larvae, characterized by the presence of nutritionally valuable fatty acids, especially lauric acid. It can be used in animal nutrition formulations, serving as an energy source and functional ingredient.",
      p2_b1: "Concentrated energy source.",
      p2_b2: "Rich in lauric acid.",
      p2_b3: "Excellent oxidative stability.",
      p2_b4: "Sustainable alternative to conventional oils.",
      p2_b5: "Use in feed for different animal species.",

      p3_kicker: "Fresh",
      p3_name: "Live Black Soldier Fly (BSF) larvae",
      p3_about1: "The live Black Soldier Fly larvae produced by PROTEINS are raised under strict quality and management standards, ensuring high nutritional performance and excellent biological vigor. They are intended mainly for animal feed, breeding, research, biological composting and insect production projects.",
      p3_about2: "Live larvae are a natural and sustainable alternative for the dietary supplementation of poultry, fish, reptiles and other species, providing essential proteins, lipids and micronutrients.",
      p3_a1: "Feed for ornamental and production poultry.",
      p3_a2: "Aquaculture and fish farming.",
      p3_a3: "Feed for reptiles and exotic animals.",
      p3_a4: "Breeding stock and BSF reproduction.",
      p3_a5: "Composting and bioconversion of organic waste.",
      p3_a6: "Research and development.",
      p3_b1: "High nutritional value.",
      p3_b2: "High palatability.",
      p3_b3: "Natural and sustainable product.",
      p3_b4: "Excellent zootechnical performance.",
      p3_b5: "Production aligned with circular economy principles.",

      p4_kicker: "Dehydrated",
      p4_name: "Dried Black Soldier Fly (BSF) larvae",
      p4_about1: "Dried BSF larvae are obtained through a controlled dehydration process, preserving their nutritional characteristics and providing greater stability, ease of storage and convenience of use.",
      p4_about2: "Rich in proteins, lipids and minerals, they are an excellent option for direct use in animal feed or as an ingredient for nutritional formulations.",
      p4_a1: "Poultry feed.",
      p4_a2: "Aquaculture and fish farming.",
      p4_a3: "Pet food.",
      p4_a4: "Feed for reptiles and exotic animals.",
      p4_a5: "Animal nutrition formulations.",
      p4_a6: "Research and development of new products.",
      p4_b1: "High protein and energy content.",
      p4_b2: "Long shelf life.",
      p4_b3: "Easy storage and transport.",
      p4_b4: "Natural and sustainable product.",
      p4_b5: "Excellent acceptance by animals.",
      p4_b6: "Reduced losses associated with storing fresh products.",

      p5_kicker: "Fertilizer",
      p5_name: "Frass",
      p5_about: "Frass is a natural organic fertilizer derived from the larvae rearing process. Rich in organic matter and nutrients, it helps improve soil fertility, plant development and microbiological activity.",
      p5_b1: "Improves soil structure.",
      p5_b2: "Promotes water retention.",
      p5_b3: "Natural source of nutrients.",
      p5_b4: "Contributes to sustainable agriculture.",
      p5_b5: "Can be used on a wide range of crops.",

      cta_kicker: "Biopark · Toledo (PR)",
      cta_title: "Where science meets sustainability",
      cta_lead: "Located within the Biopark innovation ecosystem in Toledo (PR), PROTEINS operates at the intersection of science, technology and sustainability. The company develops solutions that explore the potential of insect-derived proteins to generate ingredients of high nutritional value, focusing on production efficiency, quality and environmental responsibility. Its presence inside Biopark connects the operation to a network of research, technological infrastructure and academic partnerships that expand its capacity for innovation.",

      contact_kicker: "Contact",
      contact_title: "Get in touch",
      contact_lead: "Want to learn about our products or talk about a partnership? Choose the channel you prefer.",
      contact_email_label: "E-mail",
      contact_copy: "© 2026 Proteins · Biopark, Toledo (PR)",

      contato_label: "Pricing on request",
      contato_btn: "Contact us",
      contato_aria: "Contact us about {prod} on WhatsApp",
      contato_float_aria: "Contact Proteins on WhatsApp",
      contato_msg: "Hello! I'm interested in the product “{prod}”. Could you send me more information and pricing?"
    }
  };

  function isSupported(lang) { return DICT.hasOwnProperty(lang); }

  function detectInitial() {
    var saved;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    if (saved && isSupported(saved)) return saved;
    var nav = (navigator.language || navigator.userLanguage || "").toLowerCase();
    if (nav.indexOf("es") === 0) return "es";
    if (nav.indexOf("en") === 0) return "en";
    return DEFAULT_LANG;
  }

  var current = detectInitial();

  function t(key, vars) {
    var dict = DICT[current] || DICT[DEFAULT_LANG];
    var val = dict[key];
    if (val == null) { var d = DICT[DEFAULT_LANG]; val = d[key]; }
    if (val == null) return "";
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        val = val.replace("{" + k + "}", vars[k]);
      });
    }
    return val;
  }

  function applyDom() {
    var dict = DICT[current] || DICT[DEFAULT_LANG];

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] != null) el.innerHTML = dict[key];
    });

    ["aria-label", "alt", "title"].forEach(function (attr) {
      document.querySelectorAll("[data-i18n-" + attr + "]").forEach(function (el) {
        var key = el.getAttribute("data-i18n-" + attr);
        if (dict[key] != null) el.setAttribute(attr, dict[key]);
      });
    });

    document.documentElement.lang = HTML_LANG[current] || "pt-BR";
    document.title = dict.page_title || document.title;

    document.querySelectorAll(".lang-switch__btn").forEach(function (btn) {
      var on = btn.getAttribute("data-lang") === current;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function setLang(lang) {
    if (!isSupported(lang)) return;
    current = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    applyDom();

    document.dispatchEvent(new CustomEvent("proteins:languagechange", { detail: { lang: lang } }));
  }

  function wireSwitcher() {
    document.querySelectorAll(".lang-switch__btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLang(btn.getAttribute("data-lang"));
      });
    });
  }

  window.ProteinsI18n = {
    t: t,
    setLang: setLang,
    getLang: function () { return current; },
    languages: Object.keys(DICT)
  };

  function init() {
    wireSwitcher();
    applyDom();
  }

  if (document.body) {
    init();
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
})();
