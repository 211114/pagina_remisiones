'use strict';

const PRODUCTS = [{"id":1,"sourceRow":3,"unit":"LITRO","description":"ACEITE DE OLIVA","brand":"OLÍ","price":289.0,"iva":0.0},{"id":2,"sourceRow":4,"unit":"LITRO","description":"ACEITE VEGETAL COMESTIBLE, CONTIENE EXTRACTO DE: SOYA Y CANOLA","brand":"GRAN TRADICIÓN","price":73.0,"iva":0.0},{"id":3,"sourceRow":5,"unit":"PIEZA","description":"ACELGA MANOJO DE 200 GRS","brand":"NO APLICA","price":19.5,"iva":0.0},{"id":4,"sourceRow":6,"unit":"KILOGRAMO","description":"ACHIOTE","brand":"NO APLICA","price":289.0,"iva":0.0},{"id":5,"sourceRow":7,"unit":"LITROS","description":"AGUA EMBOTELLADA, ENVASE DE PET 20 LITROS","brand":"NO APLICA","price":45.0,"iva":0.0},{"id":6,"sourceRow":8,"unit":"KILOGRAMO","description":"AGUACATE HASS EMPAQUETADO","brand":"NO APLICA","price":120.0,"iva":0.0},{"id":7,"sourceRow":9,"unit":"KILOGRAMO","description":"AJO EMPAQUETADO","brand":"NO APLICA","price":275.0,"iva":0.0},{"id":8,"sourceRow":10,"unit":"KILOGRAMO","description":"ALMENDRAS EMPAQUETADAS","brand":"NO APLICA","price":479.0,"iva":0.0},{"id":9,"sourceRow":11,"unit":"KILOGRAMO","description":"ARROZ","brand":"VERDE VALLE","price":44.5,"iva":0.0},{"id":10,"sourceRow":12,"unit":"LATA","description":"ATÚN EN AGUA LATA DE 140 GRS","brand":"TUNY","price":28.0,"iva":0.0},{"id":11,"sourceRow":13,"unit":"BOLSA","description":"AVENA EN HOJUELAS BOLSA CON 380 GRS","brand":"QUAKER","price":47.0,"iva":0.0},{"id":12,"sourceRow":14,"unit":"BOLSA","description":"AVENA EN POLVO SABOR CANELA BOLSA DE 400 GRS","brand":"QUAKER","price":40.0,"iva":0.0},{"id":13,"sourceRow":15,"unit":"KILOGRAMO","description":"AZUCAR ESTANDAR","brand":"ZULCA","price":43.0,"iva":0.0},{"id":14,"sourceRow":16,"unit":"KILOGRAMO","description":"BETABEL EMPAQUETADO","brand":"NO APLICA","price":65.0,"iva":0.0},{"id":15,"sourceRow":17,"unit":"PIEZA","description":"BOLILLOS","brand":"NO APLICA","price":3.5,"iva":0.0},{"id":16,"sourceRow":18,"unit":"BOLSA","description":"BOLSA DE DULCES PIÑATERA 1.38 KG","brand":"RICOFIESTA","price":396.9972,"iva":0.16},{"id":17,"sourceRow":19,"unit":"KILOGRAMO","description":"BRÓCOLI EMPAQUETADO","brand":"NO APLICA","price":64.0,"iva":0.0},{"id":18,"sourceRow":20,"unit":"KILOGRAMO","description":"CACAHUATES EMPAQUETADOS","brand":"NO APLICA","price":145.0,"iva":0.0},{"id":19,"sourceRow":21,"unit":"KILOGRAMO","description":"CACAO","brand":"NO APLICA","price":380.0,"iva":0.0},{"id":20,"sourceRow":22,"unit":"KILOGRAMO","description":"CAFÉ SOLUBLE","brand":"NESCAFÉ","price":480.0,"iva":0.0},{"id":21,"sourceRow":23,"unit":"FRASCO","description":"CAJETA FRASCO CON 333 GRS","brand":"CORONADO","price":94.0032,"iva":0.16},{"id":22,"sourceRow":24,"unit":"PIEZA","description":"CALABAZA DE CASTILLA EMPAQUETADO","brand":"NO APLICA","price":69.0,"iva":0.0},{"id":23,"sourceRow":25,"unit":"KILOGRAMO","description":"CALABAZA ITALIANA EMPAQUETADO","brand":"NO APLICA","price":56.0,"iva":0.0},{"id":24,"sourceRow":26,"unit":"KILOGRAMO","description":"CANELA EN RAJAS","brand":"NO APLICA","price":399.0,"iva":0.0},{"id":25,"sourceRow":27,"unit":"KILOGRAMO","description":"CARNE DE RES BISTEC EMPAQUETADA","brand":"NO APLICA","price":327.0,"iva":0.0},{"id":26,"sourceRow":28,"unit":"KILOGRAMO","description":"CARNE MOLIDA DE RES EMPAQUETADA","brand":"NO APLICA","price":285.0,"iva":0.0},{"id":27,"sourceRow":29,"unit":"KILOGRAMO","description":"CEBOLLA BLANCA EMPAQUETADA","brand":"NO APLICA","price":46.0,"iva":0.0},{"id":28,"sourceRow":30,"unit":"CAJA","description":"CEREAL HOJUELAS DE MAIZ, CAJA CON 860 GRAMOS.","brand":"KELLOGG´S","price":185.0,"iva":0.0},{"id":29,"sourceRow":31,"unit":"LATA","description":"CHAMPIÑONES REBANADOS, LATA DE 186 GRAMOS.","brand":"HERDEZ","price":49.0,"iva":0.0},{"id":30,"sourceRow":32,"unit":"KILOGRAMO","description":"CHAYOTE VERDE SIN ESPINAS EMPAQUETADO","brand":"NO APLICA","price":38.0,"iva":0.0},{"id":31,"sourceRow":33,"unit":"KILOGRAMO","description":"CHILE ANCHO EMPAQUETADO","brand":"NO APLICA","price":380.0,"iva":0.0},{"id":32,"sourceRow":34,"unit":"LATA","description":"CHILE CHIPOTLE LATA DE 220 GRS","brand":"LA COSTEÑA","price":69.0,"iva":0.0},{"id":33,"sourceRow":35,"unit":"LATA","description":"CHILE DE RAJAS LATA DE 220 GRS","brand":"LA COSTEÑA","price":39.0,"iva":0.0},{"id":34,"sourceRow":36,"unit":"BOTE","description":"CHILE EN POLVO BOTE DE 255 GRS","brand":"TAJÍN","price":87.0,"iva":0.0},{"id":35,"sourceRow":37,"unit":"KILOGRAMO","description":"CHILE GUAJILLO EMPAQUETADO","brand":"NO APLICA","price":280.0,"iva":0.0},{"id":36,"sourceRow":38,"unit":"KILOGRAMO","description":"CHILE HABANERO EMPAQUETADO","brand":"NO APLICA","price":120.0,"iva":0.0},{"id":37,"sourceRow":39,"unit":"KILOGRAMO","description":"CHILE PASILLA EMPAQUETADO","brand":"NO APLICA","price":399.0,"iva":0.0},{"id":38,"sourceRow":40,"unit":"KILOGRAMO","description":"CHILE SERRANO EMPAQUETADO","brand":"NO APLICA","price":399.0,"iva":0.0},{"id":39,"sourceRow":41,"unit":"MANOJO","description":"CHIPILIN MANOJO DE 150 GRS EMPAQUETADO","brand":"NO APLICA","price":24.5,"iva":0.0},{"id":40,"sourceRow":42,"unit":"PAQUETE","description":"CHOCOLATE EN PAQUETE DE 6 TABLETAS CON 90 GRS.","brand":"ABUELITA","price":167.00039999999998,"iva":0.16},{"id":41,"sourceRow":43,"unit":"KILOGRAMO","description":"CHORIZO MEXICANO DE PUERCO EMPAQUETADO","brand":"NO APLICA","price":190.0,"iva":0.0},{"id":42,"sourceRow":44,"unit":"KILOGRAMO","description":"CHULETA DE RES EMPAQUETADA","brand":"NO APLICA","price":216.0,"iva":0.0},{"id":43,"sourceRow":45,"unit":"MANOJO","description":"CILANTRO MANOJO DE 150 GR. EMPAQUETADO","brand":"NO APLICA","price":20.0,"iva":0.0},{"id":44,"sourceRow":46,"unit":"KILOGRAMO","description":"CIRUELA PASAS EMPAQUETADO","brand":"NO APLICA","price":320.0,"iva":0.0},{"id":45,"sourceRow":47,"unit":"KILOGRAMO","description":"COL BLANCA EMPAQUETADO","brand":"NO APLICA","price":30.0,"iva":0.0},{"id":46,"sourceRow":48,"unit":"KILOGRAMO","description":"COLIFLOR EMPAQUETADO","brand":"NO APLICA","price":65.0,"iva":0.0},{"id":47,"sourceRow":49,"unit":"FRASCO","description":"CONSOME DE POLLO FRASCO DE 100 GRS.","brand":"KNORR","price":60.5,"iva":0.16},{"id":48,"sourceRow":50,"unit":"KILOGRAMO","description":"COSTILLA DE CERDO EMPAQUETADO","brand":"NO APLICA","price":275.0,"iva":0.0},{"id":49,"sourceRow":51,"unit":"KILOGRAMO","description":"COSTILLA DE RES EMPAQUETADO","brand":"NO APLICA","price":189.0,"iva":0.0},{"id":50,"sourceRow":52,"unit":"KILOGRAMO","description":"CREMA NATURAL","brand":"NO APLICA","price":109.0,"iva":0.0},{"id":51,"sourceRow":53,"unit":"KILOGRAMO","description":"EJOTES EMPAQUETADOS","brand":"NO APLICA","price":40.0,"iva":0.0},{"id":52,"sourceRow":54,"unit":"KILOGRAMO","description":"ELOTE EMPAQUETADOS","brand":"NO APLICA","price":63.0,"iva":0.0},{"id":53,"sourceRow":55,"unit":"MANOJO","description":"EPAZOTE MANOJO DE 200 GRS EMPAQUETADO","brand":"NO APLICA","price":23.0,"iva":0.0},{"id":54,"sourceRow":56,"unit":"MANOJO","description":"ESPINACA MANOJO DE 200 GRS","brand":"NO APLICA","price":28.0,"iva":0.0},{"id":55,"sourceRow":57,"unit":"KILOGRAMO","description":"FAJITAS DE RES EMPAQUETADO","brand":"NO APLICA","price":327.0,"iva":0.0},{"id":56,"sourceRow":58,"unit":"KILOGRAMO","description":"FILETE DE PESCADO DE MOJARRA EMPAQUETADO","brand":"NO APLICA","price":345.0,"iva":0.0},{"id":57,"sourceRow":59,"unit":"KILOGRAMO","description":"FILETE DE POLLO EMPAQUETADO","brand":"NO APLICA","price":220.0,"iva":0.0},{"id":58,"sourceRow":60,"unit":"KILOGRAMO","description":"FRESAS EMPAQUETADAS","brand":"NO APLICA","price":196.0,"iva":0.0},{"id":59,"sourceRow":61,"unit":"KILOGRAMO","description":"FRIJOL NEGRO","brand":"VERDE VALLE","price":67.0,"iva":0.0},{"id":60,"sourceRow":62,"unit":"PAQUETE","description":"GALLETAS TIPO MARÍAS CON 5 ROLLOS DE 170 GRS/CU","brand":"MARIAS","price":129.99960000000002,"iva":0.0},{"id":61,"sourceRow":63,"unit":"KILOGRAMO","description":"GERMEN DE SOYA EMPAQUETADAS","brand":"NO APLICA","price":145.0,"iva":0.0},{"id":62,"sourceRow":64,"unit":"KILOGRAMO","description":"GRANOLA NATURAL EMPAQUETADA","brand":"GRANVITA","price":180.0,"iva":0.0},{"id":63,"sourceRow":65,"unit":"SOBRE","description":"GRENETINA SOBRE DE 28 GRS","brand":"D´GARI","price":32.0,"iva":0.0},{"id":64,"sourceRow":66,"unit":"SOBRE","description":"HARINA  DE MAIZ PARA ATOLE SOBRE DE 47 GRS","brand":"MAIZENA","price":19.5,"iva":0.0},{"id":65,"sourceRow":67,"unit":"KILOGRAMO","description":"HARINA DE MAIZ.","brand":"MASECA","price":38.0,"iva":0.0},{"id":66,"sourceRow":68,"unit":"KILOGRAMO","description":"HARINA DE TRIGO.","brand":"LA MODERNA","price":38.0,"iva":0.0},{"id":67,"sourceRow":69,"unit":"KILOGRAMO","description":"HARINA PARA HOT CAKES, BOLSA DE 1 KG.","brand":"TRES ESTRELLAS","price":57.758399999999995,"iva":0.16},{"id":68,"sourceRow":70,"unit":"BOTE","description":"HELADO NAPOLATINO BOTE DE 1 LITRO","brand":"HOLANDA","price":129.99960000000002,"iva":0.16},{"id":69,"sourceRow":71,"unit":"BOTE","description":"HORCHATA BOTE DE 1 LITRO","brand":"FLOR DE MARÍA","price":88.0,"iva":0.16},{"id":70,"sourceRow":72,"unit":"CONO","description":"HUEVO BLANCO CONO CON 30 PIEZAS.","brand":"SAN JUAN","price":128.5,"iva":0.0},{"id":71,"sourceRow":73,"unit":"KILOGRAMO","description":"JAMAICA.","brand":"NO APLICA","price":225.0,"iva":0.0},{"id":72,"sourceRow":74,"unit":"KILOGRAMO","description":"JAMON DE PAVO EN REBANADAS.","brand":"FUD","price":223.88,"iva":0.0},{"id":73,"sourceRow":75,"unit":"KILOGRAMO","description":"JICAMA EMPAQUETADA","brand":"NO APLICA","price":46.0,"iva":0.0},{"id":74,"sourceRow":76,"unit":"KILOGRAMO","description":"JITOMATE ROJO SALADET EMPAQUETADO","brand":"NO APLICA","price":56.0,"iva":0.0},{"id":75,"sourceRow":77,"unit":"KILOGRAMO","description":"KIWI EMPAQUETADA","brand":"NO APLICA","price":210.0,"iva":0.0},{"id":76,"sourceRow":78,"unit":"ENVASE","description":"LECHE DESLACTOSADA PRESENTANCIO DE 1 LITRO","brand":"PRADEL","price":58.3,"iva":0.0},{"id":77,"sourceRow":79,"unit":"ENVASE","description":"LECHE ENTERA PRESENTACION DE 1 LITRO","brand":"PRADEL","price":52.0,"iva":0.0},{"id":78,"sourceRow":80,"unit":"LATA","description":"LECHE EVAPORADA LATA DE 360 GRS","brand":"CARNATION","price":49.0,"iva":0.0},{"id":79,"sourceRow":81,"unit":"LATA","description":"LECHE CONDENSADA LATA DE 375 GRS","brand":"LA LECHERA","price":39.5,"iva":0.0},{"id":80,"sourceRow":82,"unit":"PIEZA","description":"LECHUGA ROMANA 340 GRS EMPAQUETADA","brand":"NO APLICA","price":46.0,"iva":0.0},{"id":81,"sourceRow":83,"unit":"KILOGRAMO","description":"LENTEJA","brand":"VERDE VALLE","price":50.0,"iva":0.0},{"id":82,"sourceRow":84,"unit":"CAJA","description":"LEVADURA CAJA DE 55 GRS","brand":"TRADI PAN","price":48.0,"iva":0.0},{"id":83,"sourceRow":85,"unit":"KILOGRAMO","description":"LIMON AGRIO EMPAQUETADA","brand":"NO APLICA","price":44.5,"iva":0.0},{"id":84,"sourceRow":86,"unit":"KILOGRAMO","description":"LOMO DE CERDO EN REBANADAS EMPAQUETADO","brand":"NO APLICA","price":275.0,"iva":0.0},{"id":85,"sourceRow":87,"unit":"KILOGRAMO","description":"MANDARINA EMPAQUETADA","brand":"NO APLICA","price":60.0,"iva":0.0},{"id":86,"sourceRow":88,"unit":"KILOGRAMO","description":"MANGO ATAULFO EMPAQUETADO","brand":"NO APLICA","price":71.0,"iva":0.0},{"id":87,"sourceRow":89,"unit":"KILOGRAMO","description":"MANTECA DE CERDO","brand":"NO APLICA","price":125.0,"iva":0.0},{"id":88,"sourceRow":90,"unit":"KILOGRAMO","description":"MANTEQUILLA","brand":"GREAT VALUE","price":248.0,"iva":0.0},{"id":89,"sourceRow":91,"unit":"KILOGRAMO","description":"MANZANA AMARILLA GOLDEN EMPAQUETADA","brand":"NO APLICA","price":95.0,"iva":0.0},{"id":90,"sourceRow":92,"unit":"KILOGRAMO","description":"MANZANA VERDE EMPAQUETADA","brand":"NO APLICA","price":130.0,"iva":0.0},{"id":91,"sourceRow":93,"unit":"KILOGRAMO","description":"MASA NATURAL DE MAIZ","brand":"NO APLICA","price":60.0,"iva":0.0},{"id":92,"sourceRow":94,"unit":"FRASCO","description":"MAYONESA FRASCO DE 725 GRS","brand":"MCCORMICK","price":160.0,"iva":0.0},{"id":93,"sourceRow":95,"unit":"CAJA","description":"MEDIA CREMA 250 ML","brand":"LALA","price":37.12,"iva":0.0},{"id":94,"sourceRow":96,"unit":"KILOGRAMO","description":"MELON CHINO EMPAQUETADA","brand":"NO APLICA","price":63.0,"iva":0.0},{"id":95,"sourceRow":97,"unit":"FRASCO","description":"MERMELADA DE 980 GRS","brand":"MCCORMICK","price":76.7232,"iva":0.16},{"id":96,"sourceRow":98,"unit":"LITRO","description":"MIEL","brand":"NO APLICA","price":149.0,"iva":0.0},{"id":97,"sourceRow":99,"unit":"FRASCO","description":"MOSTAZA FRASCO DE 430 GRS","brand":"MCCORMICK","price":56.0,"iva":0.16},{"id":98,"sourceRow":100,"unit":"KILOGRAMO","description":"NARANJA EMPAQUETADA","brand":"NO APLICA","price":60.0,"iva":0.0},{"id":99,"sourceRow":101,"unit":"KILOGRAMO","description":"NUEZ DE CASTILLA EMPAQUETADA","brand":"NO APLICA","price":295.0,"iva":0.0},{"id":100,"sourceRow":102,"unit":"PAQUETE","description":"PAN BLANCO PRESENTACION PAQUETE DE 620 GRAMOS CON 20 REBANADAS","brand":"BIMBO","price":78.88,"iva":0.0},{"id":101,"sourceRow":103,"unit":"BOLSA","description":"PAN MOLIDO DE 210 GRS","brand":"BIMBO","price":56.0,"iva":0.0},{"id":102,"sourceRow":104,"unit":"PAQUETE","description":"PAN TOSTADO PRESENTACION PAQUETE DE 210 GRAMOS CON 14 REBANADAS","brand":"BIMBO","price":68.44,"iva":0.0},{"id":103,"sourceRow":105,"unit":"PAQUETE","description":"PANELA","brand":"NO APLICA","price":75.0,"iva":0.0},{"id":104,"sourceRow":106,"unit":"KILOGRAMO","description":"PAPA BLANCA EMPAQUETADA","brand":"NO APLICA","price":48.0,"iva":0.0},{"id":105,"sourceRow":107,"unit":"KILOGRAMO","description":"PAPAYA MARADOL EMPAQUETADA","brand":"NO APLICA","price":65.0,"iva":0.0},{"id":106,"sourceRow":108,"unit":"KILOGRAMO","description":"PASAS EMPAQUETADAS","brand":"NO APLICA","price":125.0,"iva":0.0},{"id":107,"sourceRow":109,"unit":"FRASCO","description":"PASTA DE MOLE LATA DE 430 GRS","brand":"DOÑA MARÍA","price":103.45,"iva":0.16},{"id":108,"sourceRow":110,"unit":"BOLSA","description":"PASTA ESPAGUETTI DE 800 GRS","brand":"ITALPASTA","price":57.0,"iva":0.0},{"id":109,"sourceRow":111,"unit":"BOLSA","description":"PASTA PARA SOPA DE FIDEO, BOLSA DE 200 GRAMOS.","brand":"ITALPASTA","price":15.0,"iva":0.0},{"id":110,"sourceRow":112,"unit":"KILOGRAMO","description":"PASTEL","brand":"NO APLICA","price":250.0,"iva":0.0},{"id":111,"sourceRow":113,"unit":"KILOGRAMO","description":"PECHUGA FILETEADA EMPAQUETADA","brand":"NO APLICA","price":259.0,"iva":0.0},{"id":112,"sourceRow":114,"unit":"KILOGRAMO","description":"PEPINO VERDE EMPAQUETADO","brand":"NO APLICA","price":36.0,"iva":0.0},{"id":113,"sourceRow":115,"unit":"KILOGRAMO","description":"PERA MANTEQUILLA EMPAQUETADA","brand":"NO APLICA","price":105.0,"iva":0.0},{"id":114,"sourceRow":116,"unit":"KILOGRAMO","description":"PESCADO MOJARRA TILAPIA EMPAQUETADA","brand":"NO APLICA","price":345.0,"iva":0.0},{"id":115,"sourceRow":117,"unit":"KILOGRAMO","description":"PIERNA Y MUSLO DE POLLO EMPAQUETADA","brand":"NO APLICA","price":160.0,"iva":0.0},{"id":116,"sourceRow":118,"unit":"KILOGRAMO","description":"PIMIENTA NEGRA EMPAQUETADA","brand":"NO APLICA","price":298.0,"iva":0.0},{"id":117,"sourceRow":119,"unit":"KILOGRAMO","description":"PIMIENTO ROJO EMPAQUETADA","brand":"NO APLICA","price":125.0,"iva":0.0},{"id":118,"sourceRow":120,"unit":"KILOGRAMO","description":"PIÑA EMPAQUETADA","brand":"NO APLICA","price":70.0,"iva":0.0},{"id":119,"sourceRow":121,"unit":"KILOGRAMO","description":"PLATANO MACHO EMPAQUETADO","brand":"NO APLICA","price":47.0,"iva":0.0},{"id":120,"sourceRow":122,"unit":"KILOGRAMO","description":"PLATANO TABASCO EMPAQUETADO","brand":"NO APLICA","price":43.0,"iva":0.0},{"id":121,"sourceRow":123,"unit":"KILOGRAMO","description":"POLLO ENTERO EMPAQUETADO","brand":"NO APLICA","price":150.0,"iva":0.0},{"id":122,"sourceRow":124,"unit":"SOBRE","description":"POLVO PARA PREPARAR FLAN SOBRE DE 136 GRS.","brand":"PRONTO","price":30.1752,"iva":0.16},{"id":123,"sourceRow":125,"unit":"SOBRE","description":"POLVO PARA PREPARAR GELATINA SOBRE 84 GRS.","brand":"PRONTO","price":34.4844,"iva":0.16},{"id":124,"sourceRow":126,"unit":"KILOGRAMO","description":"POZOL EN MASA DE CACAO Y BLANCO","brand":"NO APLICA","price":60.0,"iva":0.0},{"id":125,"sourceRow":127,"unit":"LATA","description":"PURÉ DE TOMATE LATA DE 350 GRS.","brand":"LA COSTEÑA","price":74.0,"iva":0.0},{"id":126,"sourceRow":128,"unit":"BOLSA","description":"QUESILLO CASERO, BOLSA DE 1 KILOGRAMO.","brand":"NO APLICA","price":230.0,"iva":0.0},{"id":127,"sourceRow":129,"unit":"KILOGRAMO","description":"QUESO CREMA NATURAL.","brand":"NO APLICA","price":199.0,"iva":0.0},{"id":128,"sourceRow":130,"unit":"KILOGRAMO","description":"QUESO MANCHEGO REBANADO","brand":"NO APLICA","price":389.0,"iva":0.0},{"id":129,"sourceRow":131,"unit":"KILOGRAMO","description":"QUESO PANELA","brand":"NO APLICA","price":379.0,"iva":0.0},{"id":130,"sourceRow":132,"unit":"KILOGRAMO","description":"REPOLLO EMPAQUETADO","brand":"NO APLICA","price":55.0,"iva":0.0},{"id":131,"sourceRow":133,"unit":"KILOGRAMO","description":"SAL","brand":"LA FINA","price":35.0,"iva":0.0},{"id":132,"sourceRow":134,"unit":"PAQUETE","description":"SALCHICHA DE PAVO, PAQUETE DE 500 GRAMOS.","brand":"FUD","price":69.6,"iva":0.0},{"id":133,"sourceRow":135,"unit":"BOTE","description":"SALSA  DE SOYA 145 ML","brand":"MAGGI","price":45.0,"iva":0.16},{"id":134,"sourceRow":136,"unit":"BOTE","description":"SALSA PICANTE PRESENTACIÓN BOTE DE 775 ML","brand":"LA BOTANERA","price":48.0,"iva":0.16},{"id":135,"sourceRow":137,"unit":"BOTE","description":"SALSA DE TOMATE DULCE DE 1 KILOGRAMO","brand":"EMBASA","price":51.72,"iva":0.16},{"id":136,"sourceRow":138,"unit":"BOTE","description":"SALSA INGLESA 145 ML","brand":"CROSSE & BLACKWELL","price":54.31,"iva":0.16},{"id":137,"sourceRow":139,"unit":"KILOGRAMO","description":"SANDIA EMPAQUETADA","brand":"NO APLICA","price":39.0,"iva":0.0},{"id":138,"sourceRow":140,"unit":"LATA","description":"SARDINA LATA DE 425 GRS","brand":"GUAYMEX","price":54.0,"iva":0.0},{"id":139,"sourceRow":141,"unit":"KILOGRAMO","description":"TASCALATE EN POLVO","brand":"NO APLICA","price":90.0,"iva":0.0},{"id":140,"sourceRow":142,"unit":"CAJA","description":"TÉ DE MANZANILLA CAJA CON 25 SOBRES","brand":"MCCORMICK","price":44.83,"iva":0.16},{"id":141,"sourceRow":143,"unit":"CAJA","description":"TÉ SURTIDO SABOR (CANELA, HIERBABUENA, MANZANILLA, JAMAICA Y LIMON) CAJA CON DE 25 SOBRES","brand":"MCCORMICK","price":47.41,"iva":0.16},{"id":142,"sourceRow":144,"unit":"KILOGRAMO","description":"TOCINETA EMPAQUETADA","brand":"NO APLICA","price":295.0,"iva":0.0},{"id":143,"sourceRow":145,"unit":"KILOGRAMO","description":"TOMATE VERDE  EMPAQUETADO","brand":"NO APLICA","price":70.0,"iva":0.0},{"id":144,"sourceRow":146,"unit":"MANOJO","description":"TOMILLO EMPAQUETADO","brand":"NO APLICA","price":20.0,"iva":0.0},{"id":145,"sourceRow":147,"unit":"KILOGRAMO","description":"TORTILLA DE MAIZ EMPAQUETADA","brand":"NO APLICA","price":36.5,"iva":0.0},{"id":146,"sourceRow":148,"unit":"BOLSA","description":"TORTILLAS DE HARINA CON 10 PIEZAS","brand":"TIA ROSA","price":31.5,"iva":0.0},{"id":147,"sourceRow":149,"unit":"BOLSA","description":"TOSTADAS DE MAIZ HORNEADAS BOLSA DE 216 GRS","brand":"SANISSIMO","price":75.0,"iva":0.0},{"id":148,"sourceRow":150,"unit":"KILOGRAMO","description":"UVA BLANCA SIN SEMILLA EMPAQUETADA","brand":"NO APLICA","price":120.0,"iva":0.0},{"id":149,"sourceRow":151,"unit":"BOTE","description":"VAINILLA BOTE DE 120 ML","brand":"MOLINA","price":30.0,"iva":0.16},{"id":150,"sourceRow":152,"unit":"LITRO","description":"VINAGRE BLANCO DE ALCOHOL DE CAÑA","brand":"LA COSTEÑA","price":21.55,"iva":0.16},{"id":151,"sourceRow":153,"unit":"BOTE","description":"YOGURT SABOR FRESA BOTE DE  1 LITRO","brand":"YOPLAIT","price":66.38,"iva":0.16},{"id":152,"sourceRow":154,"unit":"BOTE","description":"YOGURT SABOR NATURAL BOTE DE 1 LITRO","brand":"YOPLAIT","price":75.0,"iva":0.16},{"id":153,"sourceRow":155,"unit":"KILOGRAMO","description":"ZANAHORIA EMPAQUETADA","brand":"NO APLICA","price":30.0,"iva":0.0}];
const TEMPLATE_XLSX_BASE64 = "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";

const state = new Map(PRODUCTS.map((product) => [product.id, { selected: false, quantity: 1 }]));
const productById = new Map(PRODUCTS.map((product) => [product.id, product]));
const collator = new Intl.Collator('es', { sensitivity: 'base', numeric: true });
const sortedProducts = [...PRODUCTS].sort((a, b) => collator.compare(a.description, b.description));
const selectedOrder = [];

const moneyFormatter = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  minimumFractionDigits: 2
});

const elements = {
  catalogCount: document.getElementById('catalogCount'),
  selectedCount: document.getElementById('selectedCount'),
  estimatedTotal: document.getElementById('estimatedTotal'),
  visibleCount: document.getElementById('visibleCount'),
  searchInput: document.getElementById('searchInput'),
  selectVisibleBtn: document.getElementById('selectVisibleBtn'),
  clearBtn: document.getElementById('clearBtn'),
  productList: document.getElementById('productList'),
  catalogEmpty: document.getElementById('catalogEmpty'),
  selectedList: document.getElementById('selectedList'),
  selectedEmpty: document.getElementById('selectedEmpty'),
  exportBar: document.getElementById('exportBar'),
  exportSummary: document.getElementById('exportSummary'),
  exportBtn: document.getElementById('exportBtn'),
  loadingOverlay: document.getElementById('loadingOverlay'),
  toast: document.getElementById('toast')
};

let visibleProducts = sortedProducts;
let toastTimer = null;
let draggedProductId = null;

function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es')
    .trim();
}

function quantityValue(value) {
  const parsed = Number.parseFloat(value);
  if (!Number.isFinite(parsed) || parsed <= 0) return 1;
  return Math.round(parsed * 1000) / 1000;
}

function lotLabel(product) {
  return String(product.lot ?? product.id);
}

function createElement(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function selectedProducts() {
  return selectedOrder.map((id) => productById.get(id)).filter(Boolean);
}

function addProduct(productId) {
  const productState = state.get(productId);
  if (!productState || productState.selected) return;
  productState.selected = true;
  selectedOrder.push(productId);
  renderAll();
}

function removeProduct(productId) {
  const productState = state.get(productId);
  if (!productState?.selected) return;
  productState.selected = false;
  productState.quantity = 1;
  const index = selectedOrder.indexOf(productId);
  if (index >= 0) selectedOrder.splice(index, 1);
  renderAll();
}

function moveProduct(productId, direction) {
  const index = selectedOrder.indexOf(productId);
  const nextIndex = index + direction;
  if (index < 0 || nextIndex < 0 || nextIndex >= selectedOrder.length) return;
  [selectedOrder[index], selectedOrder[nextIndex]] = [selectedOrder[nextIndex], selectedOrder[index]];
  renderSelected();
  updateSummary();
}

function moveProductTo(productId, targetId, insertAfter) {
  if (productId === targetId) return;
  const fromIndex = selectedOrder.indexOf(productId);
  if (fromIndex < 0) return;
  selectedOrder.splice(fromIndex, 1);
  let targetIndex = selectedOrder.indexOf(targetId);
  if (targetIndex < 0) targetIndex = selectedOrder.length;
  if (insertAfter) targetIndex += 1;
  selectedOrder.splice(targetIndex, 0, productId);
  renderSelected();
  updateSummary();
}

function changeQuantity(productId, nextValue) {
  const productState = state.get(productId);
  if (!productState?.selected) return;
  productState.quantity = quantityValue(nextValue);
  renderSelected();
  updateSummary();
}

function productTotal(product) {
  const productState = state.get(product.id);
  return productState.quantity * product.price * (1 + product.iva);
}

function estimatedTotal() {
  return selectedProducts().reduce((sum, product) => sum + productTotal(product), 0);
}

function buildCatalogRow(product) {
  const productState = state.get(product.id);
  const row = createElement('article', `catalog-row${productState.selected ? ' is-selected' : ''}`);
  row.dataset.productId = String(product.id);

  const text = createElement('div');
  text.appendChild(createElement('p', 'catalog-row__title', product.description));
  const meta = createElement('div', 'catalog-row__meta');
  meta.append(
    createElement('span', 'sku-chip', `LOTE/SKU ${lotLabel(product)}`),
    createElement('span', '', product.unit),
    createElement('span', '', product.brand || 'SIN MARCA'),
    createElement('span', '', moneyFormatter.format(product.price))
  );
  text.appendChild(meta);

  const button = createElement('button', 'add-button', productState.selected ? 'Agregado ✓' : '+ Agregar');
  button.type = 'button';
  button.disabled = productState.selected;
  button.dataset.action = 'add';
  button.dataset.productId = String(product.id);
  button.setAttribute('aria-label', `Agregar ${product.description}`);

  row.append(text, button);
  return row;
}

function renderCatalog() {
  const query = normalizeText(elements.searchInput.value);
  visibleProducts = sortedProducts.filter((product) => {
    if (!query) return true;
    const searchable = `${product.description} ${product.brand} ${product.unit} ${lotLabel(product)}`;
    return normalizeText(searchable).includes(query);
  });

  const fragment = document.createDocumentFragment();
  visibleProducts.forEach((product) => fragment.appendChild(buildCatalogRow(product)));
  elements.productList.replaceChildren(fragment);
  elements.catalogEmpty.hidden = visibleProducts.length > 0;
  elements.productList.hidden = visibleProducts.length === 0;
}

function buildQuantityControl(product) {
  const productState = state.get(product.id);
  const wrap = createElement('div', 'quantity');

  const minus = createElement('button', 'quantity-button', '−');
  minus.type = 'button';
  minus.dataset.action = 'decrease';
  minus.dataset.productId = String(product.id);
  minus.setAttribute('aria-label', `Disminuir cantidad de ${product.description}`);

  const input = document.createElement('input');
  input.type = 'number';
  input.className = 'quantity-input';
  input.min = '0.5';
  input.step = '0.5';
  input.value = String(productState.quantity);
  input.dataset.productId = String(product.id);
  input.setAttribute('aria-label', `Cantidad de ${product.description}`);

  const plus = createElement('button', 'quantity-button', '+');
  plus.type = 'button';
  plus.dataset.action = 'increase';
  plus.dataset.productId = String(product.id);
  plus.setAttribute('aria-label', `Aumentar cantidad de ${product.description}`);

  wrap.append(minus, input, plus);
  return wrap;
}

function buildSelectedRow(product, index, totalSelected) {
  const row = createElement('article', 'selected-row');
  row.dataset.productId = String(product.id);
  row.draggable = true;
  row.tabIndex = 0;
  row.setAttribute('aria-label', `NP ${index + 1}, ${product.description}, lote ${lotLabel(product)}`);

  row.appendChild(createElement('span', 'np-box', String(index + 1)));

  const productInfo = createElement('div', 'selected-row__product');
  const title = createElement('p', 'selected-row__title');
  title.append(
    createElement('span', 'drag-hint', '⠿'),
    document.createTextNode(product.description)
  );
  const meta = createElement('div', 'selected-row__meta');
  meta.append(
    createElement('span', 'locked-sku', `🔒 LOTE/SKU ${lotLabel(product)}`),
    createElement('span', '', product.unit),
    createElement('span', '', product.brand || 'SIN MARCA')
  );
  productInfo.append(title, meta);
  row.appendChild(productInfo);

  row.appendChild(buildQuantityControl(product));

  const total = createElement('div', 'row-total', moneyFormatter.format(productTotal(product)));
  total.appendChild(createElement('small', '', `${moneyFormatter.format(product.price)} c/u`));
  row.appendChild(total);

  const actions = createElement('div', 'row-actions');
  const up = createElement('button', 'icon-button', '↑');
  up.type = 'button';
  up.dataset.action = 'up';
  up.dataset.productId = String(product.id);
  up.disabled = index === 0;
  up.title = 'Mover arriba';
  up.setAttribute('aria-label', `Mover arriba ${product.description}`);

  const down = createElement('button', 'icon-button', '↓');
  down.type = 'button';
  down.dataset.action = 'down';
  down.dataset.productId = String(product.id);
  down.disabled = index === totalSelected - 1;
  down.title = 'Mover abajo';
  down.setAttribute('aria-label', `Mover abajo ${product.description}`);

  const remove = createElement('button', 'icon-button icon-button--delete', '×');
  remove.type = 'button';
  remove.dataset.action = 'remove';
  remove.dataset.productId = String(product.id);
  remove.title = 'Eliminar';
  remove.setAttribute('aria-label', `Eliminar ${product.description}`);

  actions.append(up, down, remove);
  row.appendChild(actions);
  return row;
}

function renderSelected() {
  const selected = selectedProducts();
  const fragment = document.createDocumentFragment();
  selected.forEach((product, index) => {
    fragment.appendChild(buildSelectedRow(product, index, selected.length));
  });
  elements.selectedList.replaceChildren(fragment);
  elements.selectedList.hidden = selected.length === 0;
  elements.selectedEmpty.hidden = selected.length > 0;
}

function updateSummary() {
  const selected = selectedProducts();
  elements.catalogCount.textContent = String(PRODUCTS.length);
  elements.visibleCount.textContent = String(visibleProducts.length);
  elements.selectedCount.textContent = String(selected.length);
  elements.estimatedTotal.textContent = moneyFormatter.format(estimatedTotal());
  elements.clearBtn.disabled = selected.length === 0;
  elements.exportBar.hidden = selected.length === 0;
  elements.exportSummary.textContent = `${selected.length} ${selected.length === 1 ? 'producto seleccionado' : 'productos seleccionados'}`;
}

function renderAll() {
  renderCatalog();
  renderSelected();
  updateSummary();
}

function showToast(message, isError = false) {
  clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.toggle('is-error', isError);
  elements.toast.hidden = false;
  toastTimer = window.setTimeout(() => {
    elements.toast.hidden = true;
  }, 4300);
}

function setLoading(isLoading) {
  elements.loadingOverlay.hidden = !isLoading;
  elements.exportBtn.disabled = isLoading;
  document.body.style.overflow = isLoading ? 'hidden' : '';
}

elements.searchInput.addEventListener('input', () => {
  renderCatalog();
  updateSummary();
});

elements.productList.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action="add"]');
  if (!button) return;
  addProduct(Number(button.dataset.productId));
});

elements.selectedList.addEventListener('change', (event) => {
  const input = event.target.closest('.quantity-input');
  if (!input) return;
  changeQuantity(Number(input.dataset.productId), input.value);
});

elements.selectedList.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const productId = Number(button.dataset.productId);
  const action = button.dataset.action;
  if (action === 'increase' || action === 'decrease') {
    const current = state.get(productId)?.quantity ?? 1;
    changeQuantity(productId, Math.max(0.5, current + (action === 'increase' ? 0.5 : -0.5)));
  } else if (action === 'up') {
    moveProduct(productId, -1);
  } else if (action === 'down') {
    moveProduct(productId, 1);
  } else if (action === 'remove') {
    removeProduct(productId);
  }
});

elements.selectedList.addEventListener('dragstart', (event) => {
  const row = event.target.closest('.selected-row');
  if (!row) return;
  draggedProductId = Number(row.dataset.productId);
  row.classList.add('is-dragging');
  event.dataTransfer.effectAllowed = 'move';
  event.dataTransfer.setData('text/plain', String(draggedProductId));
});

elements.selectedList.addEventListener('dragover', (event) => {
  const row = event.target.closest('.selected-row');
  if (!row || draggedProductId === null) return;
  event.preventDefault();
  elements.selectedList.querySelectorAll('.is-drop-target').forEach((node) => node.classList.remove('is-drop-target'));
  row.classList.add('is-drop-target');
  event.dataTransfer.dropEffect = 'move';
});

elements.selectedList.addEventListener('drop', (event) => {
  const row = event.target.closest('.selected-row');
  if (!row || draggedProductId === null) return;
  event.preventDefault();
  const rect = row.getBoundingClientRect();
  const insertAfter = event.clientY > rect.top + rect.height / 2;
  moveProductTo(draggedProductId, Number(row.dataset.productId), insertAfter);
});

elements.selectedList.addEventListener('dragend', () => {
  draggedProductId = null;
  elements.selectedList.querySelectorAll('.is-dragging, .is-drop-target').forEach((node) => {
    node.classList.remove('is-dragging', 'is-drop-target');
  });
});

elements.selectVisibleBtn.addEventListener('click', () => {
  visibleProducts.forEach((product) => {
    const productState = state.get(product.id);
    if (!productState.selected) {
      productState.selected = true;
      selectedOrder.push(product.id);
    }
  });
  renderAll();
});

elements.clearBtn.addEventListener('click', () => {
  selectedOrder.splice(0, selectedOrder.length);
  state.forEach((productState) => {
    productState.selected = false;
    productState.quantity = 1;
  });
  renderAll();
});

function base64ToUint8Array(base64) {
  const binary = window.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function roundResult(value) {
  return Math.round((value + Number.EPSILON) * 1e10) / 1e10;
}

const XLSX_NS = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
const PACKAGE_REL_NS = 'http://schemas.openxmlformats.org/package/2006/relationships';
const CONTENT_TYPES_NS = 'http://schemas.openxmlformats.org/package/2006/content-types';

function parseXml(xml, filename) {
  const documentXml = new DOMParser().parseFromString(xml, 'application/xml');
  const parserError = documentXml.getElementsByTagName('parsererror')[0];
  if (parserError) throw new Error(`La plantilla contiene XML inválido en ${filename}.`);
  return documentXml;
}

function serializeXml(documentXml) {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n${new XMLSerializer().serializeToString(documentXml.documentElement)}`;
}

function childElements(parent, localName) {
  return Array.from(parent.children).filter((child) => child.localName === localName);
}

function firstChild(parent, localName) {
  return childElements(parent, localName)[0] || null;
}

function createXmlElement(documentXml, localName, namespace = XLSX_NS) {
  return documentXml.createElementNS(namespace, localName);
}

function columnName(number) {
  let result = '';
  let value = number;
  while (value > 0) {
    value -= 1;
    result = String.fromCharCode(65 + (value % 26)) + result;
    value = Math.floor(value / 26);
  }
  return result;
}

function cloneCellForPosition(documentXml, sourceCell, column, row) {
  const cell = sourceCell.cloneNode(true);
  cell.setAttribute('r', `${columnName(column)}${row}`);
  return documentXml.importNode(cell, true);
}

function setNumericCell(documentXml, cell, value, styleIndex) {
  cell.removeAttribute('t');
  if (styleIndex !== undefined && styleIndex !== null) cell.setAttribute('s', String(styleIndex));
  while (cell.firstChild) cell.removeChild(cell.firstChild);
  const numericValue = createXmlElement(documentXml, 'v');
  numericValue.textContent = String(value);
  cell.appendChild(numericValue);
}

function setFormulaCell(documentXml, cell, formula, result) {
  cell.removeAttribute('t');
  while (cell.firstChild) cell.removeChild(cell.firstChild);
  const formulaNode = createXmlElement(documentXml, 'f');
  formulaNode.textContent = formula;
  const resultNode = createXmlElement(documentXml, 'v');
  resultNode.textContent = String(result);
  cell.append(formulaNode, resultNode);
}

function createInlineStringCell(documentXml, reference, text, styleIndex) {
  const cell = createXmlElement(documentXml, 'c');
  cell.setAttribute('r', reference);
  cell.setAttribute('t', 'inlineStr');
  if (styleIndex !== undefined && styleIndex !== null) cell.setAttribute('s', String(styleIndex));
  const inlineString = createXmlElement(documentXml, 'is');
  const textNode = createXmlElement(documentXml, 't');
  textNode.textContent = text;
  inlineString.appendChild(textNode);
  cell.appendChild(inlineString);
  return cell;
}

function createNumericCell(documentXml, reference, value, styleIndex) {
  const cell = createXmlElement(documentXml, 'c');
  cell.setAttribute('r', reference);
  if (styleIndex !== undefined && styleIndex !== null) cell.setAttribute('s', String(styleIndex));
  const numericValue = createXmlElement(documentXml, 'v');
  numericValue.textContent = String(value);
  cell.appendChild(numericValue);
  return cell;
}

function legacyPasswordHash(password) {
  let hash = 0;
  for (let index = 0; index < password.length; index += 1) {
    const character = password.charCodeAt(index);
    const shifted = ((character << (index + 1)) | (character >> (15 - index))) & 0x7fff;
    hash ^= shifted;
  }
  hash ^= password.length;
  hash ^= 0xce4b;
  return hash.toString(16).toUpperCase().padStart(4, '0');
}

function addUnlockedQuantityStyle(stylesDocument) {
  const cellXfs = stylesDocument.getElementsByTagNameNS(XLSX_NS, 'cellXfs')[0];
  if (!cellXfs) throw new Error('No se encontraron los estilos de las celdas en la plantilla.');
  const styles = childElements(cellXfs, 'xf');
  const sourceStyle = styles[9];
  if (!sourceStyle) throw new Error('No se encontró el estilo original de CANTIDAD.');

  const unlockedStyle = sourceStyle.cloneNode(true);
  childElements(unlockedStyle, 'protection').forEach((node) => node.remove());
  const protection = createXmlElement(stylesDocument, 'protection');
  protection.setAttribute('locked', '0');
  unlockedStyle.appendChild(protection);
  unlockedStyle.setAttribute('applyProtection', '1');
  cellXfs.appendChild(unlockedStyle);
  cellXfs.setAttribute('count', String(styles.length + 1));
  return styles.length;
}

function rebuildColumns(sheetDocument) {
  const columns = sheetDocument.getElementsByTagNameNS(XLSX_NS, 'cols')[0];
  if (!columns) return;
  const originals = childElements(columns, 'col').map((column) => column.cloneNode(true));
  while (columns.firstChild) columns.removeChild(columns.firstChild);

  const originalFirst = originals.find((column) => Number(column.getAttribute('min')) === 1);
  const npColumn = originalFirst ? originalFirst.cloneNode(true) : createXmlElement(sheetDocument, 'col');
  npColumn.setAttribute('min', '1');
  npColumn.setAttribute('max', '1');
  npColumn.setAttribute('width', '5.2');
  npColumn.setAttribute('customWidth', '1');
  npColumn.removeAttribute('bestFit');
  columns.appendChild(npColumn);

  originals.forEach((column) => {
    const min = Number(column.getAttribute('min'));
    const max = Number(column.getAttribute('max'));
    if (!Number.isFinite(min) || !Number.isFinite(max)) return;
    column.setAttribute('min', String(min + 1));
    column.setAttribute('max', String(Math.min(max + 1, 16384)));
    columns.appendChild(column);
  });
}

function rebuildSheetXml(sheetXml, products, unlockedStyleIndex) {
  const documentXml = parseXml(sheetXml, 'xl/worksheets/sheet1.xml');
  const worksheet = documentXml.documentElement;
  const sheetData = documentXml.getElementsByTagNameNS(XLSX_NS, 'sheetData')[0];
  if (!sheetData) throw new Error('No se encontró la tabla principal de la plantilla.');

  const sourceRows = new Map(
    childElements(sheetData, 'row').map((row) => [Number(row.getAttribute('r')), row.cloneNode(true)])
  );
  const titleSource = sourceRows.get(1);
  const headerSource = sourceRows.get(2);
  if (!titleSource || !headerSource) throw new Error('La plantilla no contiene el encabezado esperado.');

  while (sheetData.firstChild) sheetData.removeChild(sheetData.firstChild);

  const titleRow = documentXml.importNode(titleSource, true);
  titleRow.setAttribute('spans', '1:11');
  const titleCells = childElements(titleRow, 'c');
  const titleStyle = titleCells[0]?.getAttribute('s') || '36';
  for (let column = titleCells.length + 1; column <= 11; column += 1) {
    const emptyTitleCell = createXmlElement(documentXml, 'c');
    emptyTitleCell.setAttribute('r', `${columnName(column)}1`);
    emptyTitleCell.setAttribute('s', titleStyle);
    titleRow.appendChild(emptyTitleCell);
  }
  sheetData.appendChild(titleRow);

  const headerRow = documentXml.importNode(headerSource, true);
  headerRow.setAttribute('spans', '1:11');
  const originalHeaderCells = childElements(headerRow, 'c').map((cell) => cell.cloneNode(true));
  while (headerRow.firstChild) headerRow.removeChild(headerRow.firstChild);
  const headerStyle = originalHeaderCells[0]?.getAttribute('s') || '2';
  headerRow.appendChild(createInlineStringCell(documentXml, 'A2', 'NP', headerStyle));
  originalHeaderCells.forEach((sourceCell, index) => {
    headerRow.appendChild(cloneCellForPosition(documentXml, sourceCell, index + 2, 2));
  });
  sheetData.appendChild(headerRow);

  products.forEach((product, index) => {
    const sourceRow = sourceRows.get(product.sourceRow);
    if (!sourceRow) throw new Error(`No se encontró la fila original del producto ${product.description}.`);
    const rowNumber = index + 3;
    const row = documentXml.importNode(sourceRow, true);
    row.setAttribute('r', String(rowNumber));
    row.setAttribute('spans', '1:11');
    const originalCells = childElements(row, 'c').map((cell) => cell.cloneNode(true));
    if (originalCells.length < 10) throw new Error(`La fila de ${product.description} está incompleta.`);
    while (row.firstChild) row.removeChild(row.firstChild);

    const productState = state.get(product.id);
    const quantity = quantityValue(productState?.quantity);
    const taxAmount = roundResult(product.price * product.iva);
    const subtotal = roundResult(product.price + taxAmount);
    const total = roundResult(quantity * subtotal);

    const lotStyle = originalCells[0].getAttribute('s') || '8';
    row.appendChild(createNumericCell(documentXml, `A${rowNumber}`, index + 1, lotStyle));
    row.appendChild(cloneCellForPosition(documentXml, originalCells[0], 2, rowNumber));

    const quantityCell = cloneCellForPosition(documentXml, originalCells[1], 3, rowNumber);
    setNumericCell(documentXml, quantityCell, quantity, unlockedStyleIndex);
    row.appendChild(quantityCell);

    for (let sourceIndex = 2; sourceIndex <= 6; sourceIndex += 1) {
      row.appendChild(cloneCellForPosition(documentXml, originalCells[sourceIndex], sourceIndex + 2, rowNumber));
    }

    const taxCell = cloneCellForPosition(documentXml, originalCells[7], 9, rowNumber);
    setFormulaCell(documentXml, taxCell, `G${rowNumber}*H${rowNumber}`, taxAmount);
    row.appendChild(taxCell);

    const subtotalCell = cloneCellForPosition(documentXml, originalCells[8], 10, rowNumber);
    setFormulaCell(documentXml, subtotalCell, `G${rowNumber}+I${rowNumber}`, subtotal);
    row.appendChild(subtotalCell);

    const totalCell = cloneCellForPosition(documentXml, originalCells[9], 11, rowNumber);
    setFormulaCell(documentXml, totalCell, `C${rowNumber}*J${rowNumber}`, total);
    row.appendChild(totalCell);

    sheetData.appendChild(row);
  });

  const lastRow = products.length + 2;
  const dimension = documentXml.getElementsByTagNameNS(XLSX_NS, 'dimension')[0];
  if (dimension) dimension.setAttribute('ref', `A1:K${lastRow}`);

  rebuildColumns(documentXml);

  const sheetView = documentXml.getElementsByTagNameNS(XLSX_NS, 'sheetView')[0];
  if (sheetView) {
    sheetView.setAttribute('topLeftCell', 'A1');
    childElements(sheetView, 'selection').forEach((selection) => {
      selection.setAttribute('activeCell', 'A1');
      selection.setAttribute('sqref', 'A1');
    });
  }

  const mergeCells = documentXml.getElementsByTagNameNS(XLSX_NS, 'mergeCells')[0];
  if (mergeCells) {
    const mergeCell = childElements(mergeCells, 'mergeCell')[0];
    if (mergeCell) mergeCell.setAttribute('ref', 'A1:K1');
    mergeCells.setAttribute('count', '1');
  }

  const previousProtection = documentXml.getElementsByTagNameNS(XLSX_NS, 'sheetProtection')[0];
  if (previousProtection) previousProtection.remove();
  const protection = createXmlElement(documentXml, 'sheetProtection');
  protection.setAttribute('sheet', '1');
  protection.setAttribute('objects', '1');
  protection.setAttribute('scenarios', '1');
  protection.setAttribute('selectLockedCells', '0');
  protection.setAttribute('selectUnlockedCells', '0');
  protection.setAttribute('password', legacyPasswordHash('NIMBU_LOTE_PROTEGIDO'));
  sheetData.after(protection);

  let autoFilter = documentXml.getElementsByTagNameNS(XLSX_NS, 'autoFilter')[0];
  if (!autoFilter) {
    autoFilter = createXmlElement(documentXml, 'autoFilter');
    const mergeContainer = documentXml.getElementsByTagNameNS(XLSX_NS, 'mergeCells')[0];
    if (mergeContainer) worksheet.insertBefore(autoFilter, mergeContainer);
    else worksheet.appendChild(autoFilter);
  }
  autoFilter.setAttribute('ref', `A2:K${lastRow}`);

  const margins = documentXml.getElementsByTagNameNS(XLSX_NS, 'pageMargins')[0];
  if (margins) {
    margins.setAttribute('left', '0.2');
    margins.setAttribute('right', '0.2');
    margins.setAttribute('top', '0.3');
    margins.setAttribute('bottom', '0.3');
    margins.setAttribute('header', '0.1');
    margins.setAttribute('footer', '0.1');
  }

  return serializeXml(documentXml);
}

function updateWorkbookXml(workbookXml, lastRow) {
  const documentXml = parseXml(workbookXml, 'xl/workbook.xml');
  const definedNames = documentXml.getElementsByTagNameNS(XLSX_NS, 'definedNames')[0];
  if (definedNames) {
    const filterName = childElements(definedNames, 'definedName').find(
      (name) => name.getAttribute('name') === '_xlnm._FilterDatabase'
    );
    if (filterName) filterName.textContent = `NIMBU!$A$2:$K$${lastRow}`;
  }
  const calcPr = documentXml.getElementsByTagNameNS(XLSX_NS, 'calcPr')[0];
  if (calcPr) {
    calcPr.setAttribute('calcMode', 'auto');
    calcPr.setAttribute('fullCalcOnLoad', '1');
    calcPr.setAttribute('forceFullCalc', '1');
  }
  return serializeXml(documentXml);
}

function removeCalcChainReferences(relationshipsXml, contentTypesXml) {
  const relationshipsDocument = parseXml(relationshipsXml, 'xl/_rels/workbook.xml.rels');
  Array.from(relationshipsDocument.getElementsByTagNameNS(PACKAGE_REL_NS, 'Relationship'))
    .filter((relationship) => relationship.getAttribute('Type')?.endsWith('/calcChain'))
    .forEach((relationship) => relationship.remove());

  const contentTypesDocument = parseXml(contentTypesXml, '[Content_Types].xml');
  Array.from(contentTypesDocument.getElementsByTagNameNS(CONTENT_TYPES_NS, 'Override'))
    .filter((override) => override.getAttribute('PartName') === '/xl/calcChain.xml')
    .forEach((override) => override.remove());

  return {
    relationshipsXml: serializeXml(relationshipsDocument),
    contentTypesXml: serializeXml(contentTypesDocument)
  };
}

async function buildExcelBlob(products) {
  const zip = await JSZip.loadAsync(base64ToUint8Array(TEMPLATE_XLSX_BASE64));
  const requiredFiles = [
    'xl/worksheets/sheet1.xml',
    'xl/styles.xml',
    'xl/workbook.xml',
    'xl/_rels/workbook.xml.rels',
    '[Content_Types].xml'
  ];
  requiredFiles.forEach((filename) => {
    if (!zip.file(filename)) throw new Error(`Falta ${filename} en la plantilla original.`);
  });

  const [sheetXml, stylesXml, workbookXml, relationshipsXml, contentTypesXml] = await Promise.all(
    requiredFiles.map((filename) => zip.file(filename).async('string'))
  );

  const stylesDocument = parseXml(stylesXml, 'xl/styles.xml');
  const unlockedStyleIndex = addUnlockedQuantityStyle(stylesDocument);
  const lastRow = products.length + 2;
  const cleanedReferences = removeCalcChainReferences(relationshipsXml, contentTypesXml);

  zip.file('xl/styles.xml', serializeXml(stylesDocument));
  zip.file('xl/worksheets/sheet1.xml', rebuildSheetXml(sheetXml, products, unlockedStyleIndex));
  zip.file('xl/workbook.xml', updateWorkbookXml(workbookXml, lastRow));
  zip.file('xl/_rels/workbook.xml.rels', cleanedReferences.relationshipsXml);
  zip.file('[Content_Types].xml', cleanedReferences.contentTypesXml);
  zip.remove('xl/calcChain.xml');

  return zip.generateAsync({
    type: 'blob',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  });
}

async function generateExcel() {
  const chosen = selectedProducts();
  if (chosen.length === 0) {
    showToast('Selecciona al menos un producto.', true);
    return;
  }
  if (!window.JSZip) {
    showToast('No se encontró el componente local para generar el Excel. Verifica que jszip.min.js esté junto a index.html.', true);
    return;
  }

  setLoading(true);
  try {
    const output = await buildExcelBlob(chosen);
    const date = new Date().toISOString().slice(0, 10);
    triggerDownload(output, `COTIZACION_NIMBU_${date}.xlsx`);
    showToast('Excel generado correctamente: solo seleccionados, NP progresivo y lote protegido.');
  } catch (error) {
    console.error(error);
    showToast(`No fue posible generar el Excel: ${error.message}`, true);
  } finally {
    setLoading(false);
  }
}

elements.exportBtn.addEventListener('click', generateExcel);
renderAll();
