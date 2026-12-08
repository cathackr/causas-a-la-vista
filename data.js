/* Dirección del repositorio público (para el enlace "reportar un dato incorrecto"). Completala al publicar. */
const REPO_URL="https://github.com/cathackr/causas-a-la-vista";
/* Base de datos inicial (v1, corte 08/12/2026). Fuente principal: hoja "Condenados por corrupción – Argentina (v1)".
   v = nivel de verificación del dato: "cij" (Centro de Información Judicial, oficial), "prensa" (no oficial), "verificar" (no oficial y sin confirmar). */
const SRC={
 chq_vial:"https://chequeado.com/el-explicador/la-corte-fallo-contra-cristina-fernandez-de-kirchner-en-la-causa-vialidad-ira-presa-y-no-podra-ser-candidata/",
 ipro_vial:"https://www.iprofesional.com/politica/430417-cristina-kirchner-no-es-unica-quienes-son-los-otros-condenados-por-justicia",
 cij_vial:"https://www.csjn.gov.ar/archivo-cij/nota-34507-Causa-Vialidad--informe-sobre-el-juicio-oral.html",
 rn_bolsos:"https://www.rionegro.com.ar/justicia/la-corte-suprema-confirmo-la-condena-a-jose-lopez-por-la-causa-de-los-bolsos-con-millones-de-dolares-2944548/?amp=1",
 cij_bolsos:"https://www.csjn.gov.ar/archivo-cij/nota-34901-Condenaron-a-Jos--L-pez-a-6-a-os-de-prisi-n-en-un-juicio-oral-por-enriquecimiento-il-cito.html",
 chq_sk:"https://chequeado.com/nota/causa-skanska-condenaron-a-julio-de-vido-y-jose-lopez-a-5-anos-de-prision-por-coimas-y-administracion-fraudulenta",
 lg_once:"https://www.lagaceta.com.ar/nota/1112128/politica/corte-suprema-dejo-firme-condena-contra-julio-de-vido-tragedia-once.html",
 cij_once:"https://www.csjn.gov.ar/archivo-cij/nota-32089-Tragedia-de-Once--el-Tribunal-Oral-Federal-4-conden--al-ex-ministro-Julio-Miguel-De-Vido.html",
 ln_trenes:"https://www.lanacion.com.ar/politica/ricardo-jaime-fue-condenado-a-ocho-anos-de-prision-por-enriquecimiento-ilicito-y-por-la-compra-de-nid01042022/",
 ipro_gnl:"https://www.iprofesional.com/politica/438566-julio-de-vido-y-roberto-baratta-a-prision-por-fraude-estatal",
 per_ode:"https://www.perfil.com/internacional/cuarta-condena-por-corrupcion-para-julio-de-vido-tres-anos-de-prision-por-el-caso-odebrecht-apI503D01UlH",
 anc_jaime:"https://www.elancasti.com.ar/edicion-impresa/se-confirmo-la-condena-ricardo-jaime-n568107",
 lit_once:"https://www.ellitoral.com/nacionales/corte-suprema-confirmo-condenas-acusados-tragedia-once_0_FmEaSrmUPq.amp.html",
 chq_jaime:"https://chequeado.com/el-explicador/una-nueva-condena-a-jaime-y-media-docena-de-causas-pendientes/",
 chq_cic:"https://chequeado.com/el-explicador/causa-ciccone-la-corte-confirmo-la-sentencia-de-boudou-y-se-convirtio-en-el-primer-vicepresidente-condenado-por-corrupcion/",
 cro_cic:"https://www.cronista.com/economia-politica/una-por-una-las-condenas-del-caso-ciccone/",
 cij_cic:"https://www.csjn.gov.ar/archivo-cij/nota-27847-Caso-Ciccone--comienza-este-martes-el-juicio-oral-contra-Amado-Boudou-y-otros-cinco-imputados.html",
 mpf_cic:"https://www.mpf.gob.ar/pia/un-equipo-de-trabajo-de-la-procuraduria-de-investigaciones-administrativas-dirigido-por-el-fiscal-santiago-eyherabide-colaboro-con-el-fiscal-de-juicio-marcelo-colombo-en-el-juicio-seguido-entre-otros/",
 ipro_salta:"https://www.iprofesional.com/politica/463653-detuvieron-por-corrupcion-el-ex-numero-dos-de-ricardo-echegaray-en-afip-e-ira-a-prision",
 ipro_oil:"https://www.iprofesional.com/politica/456495-arca-echo-a-ricardo-echegaray-tras-su-condena-por-administracion-fraudulenta",
 ln_enarsa:"https://www.lanacion.com.ar/politica/condenan-a-cuatro-exfuncionarios-de-la-empresa-estatal-de-energia-enarsa-por-defraudacion-nid20102025/",
 dc_bento:"https://www.diariodecuyo.com.ar/policiales/condenaron-a-18-anos-de-carcel-al-exjuez-walter-bento-en-mendoza-por-liderar-una-banda-que-cobraba-coimas-1829913.html",
 lc_ant:"https://www.lacapital.com.ar/politica/caso-antonini-wilson-condenaron-uberti-y-absolvieron-vido-y-echegaray-n10091709.html/amp",
 dc_miceli:"https://diariodecuyo.com.ar/argentina/La-Corte-Suprema-confirmo-la-condena-contra-Felisa-Miceli-20150408-0012.html",
 p12_als:"https://www.pagina12.com.ar/diario/elpais/1-117236-2008-12-23.html",
 bae_vial:"https://www.baenegocios.com/politica/la-corte-suprema-ratifico-la-condena-a-6-anos-de-prision-contra-cristina-kirchner-20250610-0060.html",
 mpf_vial:"https://www.fiscales.gob.ar/wp-content/uploads/2022/12/Indice-del-alegato-fiscal-Causa-5048-Vialidad.pdf",
 lt_vial:"https://www.latercera.com/la-tercera-pm/noticia/diego-luciani-y-sergio-mola-los-fiscales-que-tienen-a-cristina-kirchner-contra-las-cuerdas/J5RVQH6XU5A5FBP4PE5HCQJXQM/",
 dc_bolsos:"https://diariodecuyo.com.ar/argentina/Piden-seis-anos-de-prision-para-Jose-Lopez-y-dos-anos-para-una-de-las-monjas-del-convento-20190510-0042.html",
 ipro_sk:"https://www.iprofesional.com/legales/459844-caso-skanska-condena-de-vido-lopez-5-anos-quedan-cerca-prision-efectiva",
 dc_once:"https://www.diariodecuyo.com.ar/noticias/tragedia-de-once-el-fiscal-pidio-9-anos-de-prision-para-de-vido-342425.html",
 ipro_once:"https://www.iprofesional.com/legales/443416-corte-suprema-rechazo-planteo-julio-de-vido-su-condena-quedo-firme",
 cij_once15:"https://www.csjn.gov.ar/archivo-cij/nota-19587-Tragedia-de-Once--condenaron-a-Jaime--Schiavi--Claudio-Cirigliano-y-otros-18-acusados.html",
 lit_trenes:"https://www.ellitoral.com/politica/condena-julio-vido-compra-chatararra-kirchnerismo-revision-pena_0_Ts1ZAxoPBS.html",
 bae_gnl:"https://www.baenegocios.com/politica/condenan-a-de-vido-a-cuatro-anos-por-pagos-indebidos-en-importacion-de-gas-20250930-0163.html",
 mpf_ode:"https://www.mpf.gob.ar/pia/causa-odebrecht-condenaron-a-3-anos-de-prision-a-de-vido-y-cameron-por-negociaciones-incompatibles-al-adjudicarle-a-la-firma-obras-de-ampliacion-de-dos-gasoductos/",
 ln_oil:"https://www.lanacion.com.ar/politica/por-que-la-justicia-condeno-a-echegaray-y-absolvio-a-cristobal-lopez-y-a-fabian-de-sousa-nid17122021",
 dc_cic:"https://www.diariodecuyo.com.ar/noticias/caso-ciccone-la-corte-confirmo-la-condena-de-boudou-y-quedo-cerca-de-volver-a-la-carcel-248008.html",
 cho_salta:"https://cholilaonline.ar/2026/08/rafael-resnick-brenner-condena-firme-corte-suprema-afip.html",
 ln_bento:"https://www.lanacion.com.ar/politica/el-juicio-contra-el-exjuez-walter-bento-entra-en-la-recta-final-nid02022026/",
 la_bento:"https://www.losandes.com.ar/politica/dante-vega-esta-despejado-el-camino-para-el-juicio-a-bento-y-los-demas-imputados/",
 c26_ant:"https://www.canal26.com/politica/2026/02/10/la-corte-dejo-firme-la-condena-a-cuatro-anos-y-medio-de-prision-efectiva-de-claudio-uberti/",
 cij_miceli:"https://www.csjn.gov.ar/archivo-cij/nota-10593-Condenaron-a-cuatro-a-os-de-prisi-n-a-la-ex-ministra-de-Economia-Felisa-Miceli.html",
 ta_sob:"https://www.tiempoar.com.ar/ta_article/la-corte-declara-prescripta-la-condena-contra-domingo-cavallo-por-los-sobresueldos/"
};
const CABA={ciudad:"Ciudad de Buenos Aires",prov:"CABA",dir:"Comodoro Py 2002"};
/* Imputado: n nombre, c cargo, nv nivel (Nacional/Provincial/Municipal/Judicial), d delito, p pena, e estado, f último paso */
const CAUSAS=[
{id:"vialidad",t:"Vialidad (obra pública en Santa Cruz)",nro:"CFP 5048/2016",nroSrc:SRC.mpf_vial,hechos:["Santa Cruz"],sede:CABA,trib:"Tribunal Oral Federal 2",
 ini:"2016",sent:"2022-12-06",firme:"2025-06-10",src:SRC.chq_vial,
 res:"51 obras viales adjudicadas entre 2003 y 2015. Decomiso solidario de unos $685 mil millones, firme (CSJN 02/07/2026).",
 imp:[
 {n:"Cristina Fernández de Kirchner",c:"Presidenta de la Nación (2007-2015)",nv:"Nacional",d:"Administración fraudulenta agravada",p:"6 años + inhabilitación especial perpetua",e:"Firme",f:"CSJN rechazó recursos 10/06/2025. Prisión domiciliaria."},
 {n:"José López",c:"Secretario de Obras Públicas",nv:"Nacional",d:"Administración fraudulenta agravada",p:"6 años + inhabilitación perpetua",e:"Firme",f:"CSJN rechazó recursos 10/06/2025"},
 {n:"Nelson Periotti",c:"Administrador de Vialidad Nacional",nv:"Nacional",d:"Administración fraudulenta agravada",p:"6 años + inhabilitación perpetua",e:"Firme",f:"CSJN rechazó recursos 10/06/2025"},
 {n:"Juan Carlos Villafañe",c:"Jefe de la AGVP Santa Cruz y del Distrito 23 de la DNV",nv:"Provincial",d:"Administración fraudulenta agravada",p:"5 años + inhabilitación perpetua",e:"Firme",f:"CSJN rechazó recursos 10/06/2025"},
 {n:"Raúl Pavesi",c:"Titular de la AGVP Santa Cruz",nv:"Provincial",d:"Administración fraudulenta agravada",p:"4 años y 6 meses + inhabilitación perpetua",e:"Firme",f:"CSJN rechazó recursos 10/06/2025"},
 {n:"Mauricio Collareda",c:"Jefe del Distrito 23 de la DNV",nv:"Nacional",d:"Administración fraudulenta agravada",p:"4 años + inhabilitación perpetua",e:"Firme",f:"CSJN rechazó recursos 10/06/2025"},
 {n:"José Raúl Santibáñez",c:"Presidente del directorio de la AGVP Santa Cruz",nv:"Provincial",d:"Administración fraudulenta agravada",p:"4 años + inhabilitación perpetua",e:"Firme",f:"CSJN rechazó recursos 10/06/2025"},
 {n:"Raúl Daruich",c:"Jefe del Distrito 23 de la DNV",nv:"Nacional",d:"Administración fraudulenta agravada",p:"3 años y 6 meses + inhabilitación",e:"Firme",f:"CSJN rechazó recursos 10/06/2025"}],
 mag:[
 {r:"Juez de juicio",n:"Jorge Gorini",o:"Tribunal Oral Federal 2",s:CABA,v:"cij",src:SRC.cij_vial},
 {r:"Juez de juicio",n:"Rodrigo Giménez Uriburu",o:"Tribunal Oral Federal 2",s:CABA,v:"cij",src:SRC.cij_vial},
 {r:"Juez de juicio",n:"Andrés Basso",o:"Tribunal Oral Federal 2",s:CABA,v:"cij",src:SRC.cij_vial},
 {r:"Fiscal de juicio",n:"Diego Luciani",o:"Fiscalía General ante los TOF",s:CABA,v:"cij",src:SRC.cij_vial},
 {r:"Fiscal de juicio",n:"Sergio Mola",o:"Fiscalía General ante los TOF",s:CABA,v:"prensa",src:SRC.lt_vial},
 {r:"Corte Suprema (confirmó)",n:"Horacio Rosatti, Carlos Rosenkrantz, Ricardo Lorenzetti",o:"Corte Suprema de Justicia de la Nación",s:{ciudad:"Ciudad de Buenos Aires",prov:"CABA",dir:"Talcahuano 550"},v:"prensa",src:SRC.bae_vial}]},
{id:"bolsos",t:"Bolsos del convento (US$ 9 M)",nro:"",hechos:["Buenos Aires"],sede:CABA,trib:"Tribunal Oral Federal 1",
 ini:"2016-06",sent:"2019-06-12",firme:"2023-06",src:SRC.rn_bolsos,res:"Detenido en flagrancia en junio de 2016. El dinero decomisado fue a los hospitales Garrahan y Gutiérrez.",
 imp:[{n:"José López",c:"Secretario de Obras Públicas",nv:"Nacional",d:"Enriquecimiento ilícito + tenencia ilegal de arma",p:"6 años (unificada en 7 años y 6 meses) + multa",e:"Firme",f:"CSJN confirmó (nota del 01/06/2023)"}],
 mag:[
 {r:"Juez de juicio",n:"Ricardo Basílico",o:"Tribunal Oral Federal 1",s:CABA,v:"cij",src:SRC.cij_bolsos},
 {r:"Juez de juicio",n:"Adrián Grünberg",o:"Tribunal Oral Federal 1",s:CABA,v:"cij",src:SRC.cij_bolsos},
 {r:"Juez de juicio",n:"José Antonio Michilini",o:"Tribunal Oral Federal 1",s:CABA,v:"cij",src:SRC.cij_bolsos},
 {r:"Fiscal de juicio",n:"Miguel Ángel Osorio",o:"Fiscalía General ante los TOF",s:CABA,v:"prensa",src:SRC.dc_bolsos}]},
{id:"skanska",t:"Skanska (gasoductos)",nro:"",hechos:["Nación"],sede:CABA,trib:"Tribunal Oral Federal 4",
 ini:"2005",sent:"2026-07-13",firme:"",src:SRC.chq_sk,res:"Coimas en la ampliación de gasoductos. Anulación de una grabación en 2008, sobreseimientos en 2011 y reapertura en 2016. Juicio desde abril de 2024.",
 imp:[
 {n:"Julio De Vido",c:"Ministro de Planificación Federal",nv:"Nacional",d:"Cohecho pasivo y administración fraudulenta",p:"5 años + inhabilitación perpetua",e:"No firme",f:"Fundamentos anunciados para el 22/09/2026"},
 {n:"José López",c:"Secretario de Obras Públicas",nv:"Nacional",d:"Cohecho pasivo y administración fraudulenta",p:"5 años + inhabilitación perpetua",e:"No firme",f:"Fundamentos anunciados para el 22/09/2026"},
 {n:"Néstor Ulloa",c:"Gerente general de Nación Fideicomisos",nv:"Nacional",d:"Cohecho pasivo y administración fraudulenta",p:"5 años + inhabilitación perpetua",e:"No firme",f:"Fundamentos anunciados para el 22/09/2026"}],
 mag:[
 {r:"Juez de juicio",n:"Jorge Gorini",o:"Tribunal Oral Federal 4",s:CABA,v:"prensa",src:SRC.chq_sk},
 {r:"Juez de juicio",n:"Néstor Guillermo Costabel",o:"Tribunal Oral Federal 4",s:CABA,v:"prensa",src:SRC.chq_sk},
 {r:"Jueza de juicio (disidencia parcial)",n:"María Gabriela López Iñiguez",o:"Tribunal Oral Federal 4",s:CABA,v:"prensa",src:SRC.chq_sk},
 {r:"Juez de instrucción (2017-2019)",n:"Sebastián Casanello",o:"Juzgado Criminal y Correccional Federal 7",s:CABA,v:"prensa",src:SRC.chq_sk},
 {r:"Fiscal de juicio",n:"Abel Córdoba",o:"Fiscalía General ante los TOF",s:CABA,v:"prensa",src:SRC.ipro_sk}]},
{id:"once-devido",t:"Tragedia de Once (juicio a De Vido)",nro:"",hechos:["CABA"],sede:CABA,trib:"Tribunal Oral Federal 4",
 ini:"2012-02",sent:"2018-10-10",firme:"2025-11-11",src:SRC.lg_once,res:"52 muertos en el tren Sarmiento el 22/02/2012. Pena reducida por Casación en 2025 de 5 años y 8 meses a 4 años.",
 imp:[{n:"Julio De Vido",c:"Ministro de Planificación Federal",nv:"Nacional",d:"Administración fraudulenta (partícipe necesario)",p:"4 años + inhabilitación especial perpetua",e:"Firme",f:"CSJN: recursos inadmisibles 11/11/2025; rechazó la reposición 04/12/2025. Domiciliaria desde mayo de 2026."}],
 mag:[
 {r:"Juez de juicio",n:"Pablo Bertuzzi",o:"Tribunal Oral Federal 4",s:CABA,v:"cij",src:SRC.cij_once},
 {r:"Juez de juicio",n:"Guillermo Costabel",o:"Tribunal Oral Federal 4",s:CABA,v:"cij",src:SRC.cij_once},
 {r:"Jueza de juicio",n:"Gabriela López Iñíguez",o:"Tribunal Oral Federal 4",s:CABA,v:"cij",src:SRC.cij_once},
 {r:"Fiscal de juicio",n:"Juan García Elorrio",o:"Fiscalía General ante los TOF",s:CABA,v:"prensa",src:SRC.dc_once}]},
{id:"once-2015",t:"Tragedia de Once (primer juicio)",nro:"",hechos:["CABA"],sede:CABA,trib:"Tribunal Oral Federal 2",
 ini:"2012-02",sent:"2015-12-29",firme:"2024-10",src:SRC.anc_jaime,res:"Firmeza de Schiavi en 2020 y de Jaime en octubre de 2024.",
 imp:[
 {n:"Ricardo Jaime",c:"Secretario de Transporte",nv:"Nacional",d:"Administración fraudulenta",p:"6 años",e:"Firme",f:"CSJN rechazó recurso del fiscal (oct 2024). Se entregó el 05/11/2024."},
 {n:"Juan Pablo Schiavi",c:"Secretario de Transporte",nv:"Nacional",d:"Administración fraudulenta (verificar si incluye estrago culposo)",p:"5 años y 6 meses (originalmente 8)",e:"Firme",f:"CSJN confirmó 24/09/2020"}],
 mag:[{r:"Juez de juicio",n:"Jorge Alberto Tassara",o:"Tribunal Oral Federal 2",s:CABA,v:"cij",src:SRC.cij_once15},{r:"Juez de juicio",n:"Jorge Luciano Gorini",o:"Tribunal Oral Federal 2",s:CABA,v:"cij",src:SRC.cij_once15},{r:"Juez de juicio",n:"Rodrigo Giménez Uriburu",o:"Tribunal Oral Federal 2",s:CABA,v:"cij",src:SRC.cij_once15}]},
{id:"trenes",t:"Trenes chatarra (España y Portugal)",nro:"",hechos:["Nación"],sede:CABA,trib:"Tribunal Oral Federal 6",
 ini:"",sent:"2022-04-01",firme:"",src:SRC.ln_trenes,res:"Compra de material ferroviario usado. A Jaime se le sumó enriquecimiento ilícito.",
 imp:[
 {n:"Julio De Vido",c:"Ministro de Planificación Federal",nv:"Nacional",d:"Administración fraudulenta",p:"4 años",e:"Verificar",f:"Casación (jun 2024) confirmó el delito y ordenó revisar el monto de la pena; Perfil (jun 2026) la describe como firme. Datos contradictorios."},
 {n:"Ricardo Jaime",c:"Secretario de Transporte",nv:"Nacional",d:"Enriquecimiento ilícito y administración fraudulenta",p:"8 años",e:"No firme",f:"Casación confirmó (jun 2024); sin dato de la Corte"}],
 mag:[{r:"Juez de juicio",n:"Fernando Canero",o:"Tribunal Oral Federal 6",s:CABA,v:"prensa",src:SRC.ln_trenes},{r:"Juez de juicio",n:"Julio Panelo",o:"Tribunal Oral Federal 6",s:CABA,v:"prensa",src:SRC.ln_trenes},{r:"Juez de juicio",n:"Ricardo Basílico",o:"Tribunal Oral Federal 6",s:CABA,v:"prensa",src:SRC.ln_trenes},{r:"Fiscal de juicio",n:"Gabriela Baigún",o:"Fiscalía General ante los TOF",s:CABA,v:"prensa",src:SRC.ln_trenes},{r:"Casación (ordenó revisar la pena de De Vido)",n:"Alejandro Slokar, Mariano Borinsky, Daniel Petrone",o:"Cámara Federal de Casación Penal",s:CABA,v:"prensa",src:SRC.lit_trenes}]},
{id:"gnl",t:"Importación de GNL",nro:"",hechos:["Nación"],sede:CABA,trib:"Tribunal Oral Federal 7",
 ini:"",sent:"2025-09-30",firme:"",src:SRC.ipro_gnl,res:"Fraude en la compra de gas natural licuado.",
 imp:[
 {n:"Julio De Vido",c:"Ministro de Planificación Federal",nv:"Nacional",d:"Administración fraudulenta",p:"4 años",e:"No firme",f:"Pendiente de revisión"},
 {n:"Roberto Baratta",c:"Subsecretario de Coordinación (Planificación)",nv:"Nacional",d:"Administración fraudulenta (verificar calificación)",p:"3 años y 6 meses",e:"No firme",f:"Sin dato de firmeza"}],
 mag:[{r:"Juez de juicio",n:"Enrique Méndez Signori",o:"Tribunal Oral Federal 7",s:CABA,v:"prensa",src:SRC.bae_gnl},{r:"Juez de juicio",n:"Germán Castelli",o:"Tribunal Oral Federal 7",s:CABA,v:"prensa",src:SRC.bae_gnl},{r:"Juez de juicio",n:"Fernando Canero",o:"Tribunal Oral Federal 7",s:CABA,v:"prensa",src:SRC.bae_gnl},{r:"Fiscal de juicio",n:"Fabiana León",o:"Fiscalía General ante los TOF",s:CABA,v:"prensa",src:SRC.bae_gnl}]},
{id:"odebrecht",t:"Odebrecht (gasoductos)",nro:"",hechos:["Nación"],sede:CABA,trib:"Tribunal Oral Federal 2",
 ini:"",sent:"2026-06-24",firme:"",src:SRC.mpf_ode,res:"Sentencia de primera instancia.",
 imp:[
 {n:"Julio De Vido",c:"Ministro de Planificación Federal",nv:"Nacional",d:"Negociaciones incompatibles",p:"3 años en suspenso + inhabilitación especial perpetua",e:"No firme",f:"Sentencia de primera instancia"},
 {n:"Daniel Cameron",c:"Secretario de Energía",nv:"Nacional",d:"Negociaciones incompatibles",p:"3 años en suspenso + inhabilitación especial perpetua",e:"No firme",f:"Sentencia de primera instancia"},
 {n:"Cristián Alberto Folgar",c:"Subsecretario de Combustibles",nv:"Nacional",d:"Negociaciones incompatibles",p:"2 años y 6 meses",e:"No firme",f:"Sentencia de primera instancia"}],
 mag:[{r:"Juez de juicio",n:"Néstor Guillermo Costabel",o:"Tribunal Oral Federal 2",s:CABA,v:"cij",src:SRC.mpf_ode},{r:"Juez de juicio",n:"Rodrigo Giménez Uriburu",o:"Tribunal Oral Federal 2",s:CABA,v:"cij",src:SRC.mpf_ode},{r:"Juez de juicio",n:"Jorge Gorini",o:"Tribunal Oral Federal 2",s:CABA,v:"cij",src:SRC.mpf_ode},{r:"Fiscal de juicio",n:"Diego Luciani",o:"Fiscalía General N.º 1 ante los TOF",s:CABA,v:"cij",src:SRC.mpf_ode}]},
{id:"dadivas",t:"Dádivas (vuelos privados)",nro:"",hechos:["Nación"],sede:CABA,trib:"Juzgado federal (juicio abreviado)",
 ini:"",sent:"2015-10",firme:"",src:SRC.chq_jaime,res:"La fuente da dos penas distintas: dato dudoso.",
 imp:[{n:"Ricardo Jaime",c:"Secretario de Transporte",nv:"Nacional",d:"Dádivas",p:"1 año y 6 meses de ejecución condicional (unificada)",e:"Verificar",f:"Sin dato de firmeza"}],
 mag:[{r:"Juez (juicio abreviado)",n:"Julián Ercolini",o:"Juzgado Criminal y Correccional Federal 10",s:CABA,v:"prensa",src:SRC.chq_jaime}]},
{id:"jaime-cba",t:"Ocultamiento de pruebas en allanamiento",nro:"",hechos:["Córdoba"],sede:{ciudad:"Córdoba",prov:"Córdoba",dir:""},trib:"Tribunal Oral Federal 2 de Córdoba",
 ini:"",sent:"2013-09",firme:"",src:SRC.chq_jaime,res:"Delito contra la administración de justicia, no de corrupción en sentido estricto.",
 imp:[{n:"Ricardo Jaime",c:"Secretario de Transporte",nv:"Nacional",d:"Sustracción de pruebas (calificación a verificar)",p:"6 meses en suspenso",e:"Firme",f:"Confirmada por Casación y CSJN, según Chequeado"}],
 mag:[{r:"Tribunal de juicio",n:"",o:"Tribunal Oral Federal 2 de Córdoba",s:{ciudad:"Córdoba",prov:"Córdoba",dir:""},v:"verificar",src:""}]},
{id:"ciccone",t:"Ciccone Calcográfica",nro:"",hechos:["Nación"],sede:CABA,trib:"Tribunal Oral Federal 4",
 ini:"2012",sent:"2018-08-07",firme:"2020-12-03",src:SRC.chq_cic,res:"Compra de la imprenta que luego imprimiría billetes para el Estado, a través de terceros.",
 imp:[
 {n:"Amado Boudou",c:"Vicepresidente (antes ministro de Economía)",nv:"Nacional",d:"Cohecho pasivo y negociaciones incompatibles",p:"5 años y 10 meses + inhabilitación perpetua",e:"Firme",f:"CSJN rechazó todos los recursos 03/12/2020"},
 {n:"Rafael Resnick Brenner",c:"Jefe de asesores de la AFIP",nv:"Nacional",d:"Negociaciones incompatibles (partícipe necesario)",p:"3 años en suspenso + inhabilitación perpetua",e:"Firme",f:"Firme según iProfesional (sep 2026)"},
 {n:"Guido Forcieri",c:"Jefe de Gabinete del Ministerio de Economía",nv:"Nacional",d:"Negociaciones incompatibles (partícipe necesario)",p:"2 años y 6 meses en suspenso + inhabilitación perpetua",e:"Firme",f:"CSJN rechazó todos los recursos del caso 03/12/2020"}],
 mag:[
 {r:"Juez de juicio",n:"Néstor Costabel",o:"Tribunal Oral Federal 4",s:CABA,v:"cij",src:SRC.cij_cic},
 {r:"Juez de juicio",n:"Pablo Bertuzzi",o:"Tribunal Oral Federal 4",s:CABA,v:"cij",src:SRC.cij_cic},
 {r:"Jueza de juicio",n:"María Gabriela López Iñiguez",o:"Tribunal Oral Federal 4",s:CABA,v:"cij",src:SRC.cij_cic},
 {r:"Fiscal de juicio",n:"Marcelo Colombo",o:"Fiscalía General ante los TOF",s:CABA,v:"cij",src:SRC.mpf_cic}]},
{id:"afip-salta",t:"Coimas a contribuyentes (AFIP Salta)",nro:"",hechos:["Salta"],sede:{ciudad:"Salta",prov:"Salta",dir:""},trib:"Tribunal Oral Federal 2 de Salta",
 ini:"",sent:"2023-08",firme:"2026-08",src:SRC.cho_salta,res:"Detenido en septiembre de 2026. Hay un segundo juicio habilitado, sin condena.",
 imp:[{n:"Rafael Resnick Brenner",c:"Jefe de la Regional Salta de la AFIP",nv:"Nacional",d:"Concusión",p:"4 años (unificada en 5 años y 6 meses)",e:"Firme",f:"CSJN (Rosatti, Rosenkrantz, Lorenzetti) la dejó firme, ago 2026"}],
 mag:[{r:"Tribunal de juicio",n:"",o:"Tribunal Oral Federal 2 de Salta",s:{ciudad:"Salta",prov:"Salta",dir:""},v:"verificar",src:""}]},
{id:"oil",t:"Oil Combustibles",nro:"",hechos:["Nación"],sede:CABA,trib:"Tribunal Oral Federal 3",
 ini:"",sent:"2021-12-16",firme:"",src:SRC.ipro_oil,res:"Deuda por impuesto a los combustibles no reclamada. Casación confirmó; queja ante la CSJN pendiente.",
 imp:[{n:"Ricardo Echegaray",c:"Administrador federal de la AFIP",nv:"Nacional",d:"Administración fraudulenta agravada",p:"4 años y 8 meses + inhabilitación especial perpetua",e:"No firme",f:"Queja ante la CSJN pendiente (jun 2026)"}],
 mag:[{r:"Juez de juicio",n:"Fernando Machado Pelloni",o:"Tribunal Oral Federal 3",s:CABA,v:"prensa",src:SRC.ln_oil},{r:"Juez de juicio",n:"Javier Ríos",o:"Tribunal Oral Federal 3",s:CABA,v:"prensa",src:SRC.ln_oil},{r:"Juez de juicio",n:"Andrés Basso",o:"Tribunal Oral Federal 3",s:CABA,v:"prensa",src:SRC.ln_oil}]},
{id:"enarsa",t:"ENARSA – adjudicación a P&D Control Group",nro:"",hechos:["Nación"],sede:CABA,trib:"Tribunal Oral Federal 2 (juicio abreviado)",
 ini:"",sent:"2025-10-20",firme:"",src:SRC.ln_enarsa,res:"La esposa de uno de los condenados era socia de la empresa adjudicataria.",
 imp:[
 {n:"Claudio Miguel Fernández",c:"Ex funcionario de ENARSA (cargo a verificar)",nv:"Nacional",d:"Administración fraudulenta",p:"2 años y 6 meses en suspenso",e:"Verificar",f:"Sin dato de firmeza"},
 {n:"Juan Carlos Teso",c:"Ex funcionario de ENARSA (cargo a verificar)",nv:"Nacional",d:"Administración fraudulenta",p:"2 años en suspenso",e:"Verificar",f:"Sin dato de firmeza"},
 {n:"Alejandra Marcela Tagle",c:"Ex funcionaria de ENARSA (cargo a verificar)",nv:"Nacional",d:"Administración fraudulenta",p:"2 años en suspenso",e:"Verificar",f:"Sin dato de firmeza"},
 {n:"Rodrigo Maximiliano Palacios",c:"Ex funcionario de ENARSA (cargo a verificar)",nv:"Nacional",d:"Administración fraudulenta",p:"2 años en suspenso",e:"Verificar",f:"Casación rechazó su recurso"}],
 mag:[{r:"Juez (homologó el abreviado)",n:"Néstor Guillermo Costabel",o:"Tribunal Oral Federal 2",s:CABA,v:"prensa",src:SRC.ln_enarsa},{r:"Fiscal de juicio",n:"Diego Luciani",o:"Fiscalía General ante los TOF",s:CABA,v:"prensa",src:SRC.ln_enarsa}]},
{id:"bento",t:"Red de coimas a detenidos (Mendoza)",nro:"",hechos:["Mendoza"],sede:{ciudad:"Mendoza",prov:"Mendoza",dir:""},trib:"Tribunal Oral Federal de Mendoza (n.º 1 o 2: las fuentes difieren)",
 ini:"2023-07-26",sent:"2026-02-06",firme:"",src:SRC.dc_bento,res:"Juicio desde el 26/07/2023. Detenido desde fines de 2023. La fecha de inicio es la del juicio oral, no la de la investigación.",
 imp:[{n:"Walter Bento",c:"Juez federal de Mendoza",nv:"Judicial",d:"Asociación ilícita, cohecho, lavado y enriquecimiento ilícito, entre otros",p:"18 años + multa de $540 millones",e:"No firme",f:"La defensa anunció apelación"}],
 mag:[
 {r:"Jueza de juicio",n:"Gretel Diamante",o:"Tribunal Oral Federal de Mendoza",s:{ciudad:"Mendoza",prov:"Mendoza",dir:""},v:"prensa",src:SRC.ln_bento},
 {r:"Jueza de juicio",n:"Eliana Rattá",o:"Tribunal Oral Federal de Mendoza",s:{ciudad:"Mendoza",prov:"Mendoza",dir:""},v:"prensa",src:SRC.ln_bento},
 {r:"Jueza de juicio",n:"María Carolina Pereira",o:"Tribunal Oral Federal de Mendoza",s:{ciudad:"Mendoza",prov:"Mendoza",dir:""},v:"prensa",src:SRC.ln_bento},
 {r:"Fiscal (investigó y acusó)",n:"Dante Vega",o:"Fiscalía federal de Mendoza",s:{ciudad:"Mendoza",prov:"Mendoza",dir:""},v:"prensa",src:SRC.la_bento},{r:"Fiscal (alegato)",n:"Diego Velasco",o:"Procelac (MPF)",s:{ciudad:"Mendoza",prov:"Mendoza",dir:""},v:"prensa",src:SRC.ln_bento}]},
{id:"antonini",t:"Valija de Antonini Wilson",nro:"",hechos:["Buenos Aires"],sede:CABA,trib:"Tribunal Oral en lo Penal Económico 1",
 ini:"2007-08",sent:"2023-09-27",firme:"2026-02",src:SRC.c26_ant,res:"Contrabando: no es delito contra la administración pública; se incluye por su conexión con la función.",
 imp:[{n:"Claudio Uberti",c:"Titular del OCCOVI",nv:"Nacional",d:"Tentativa de contrabando de divisas",p:"4 años y 6 meses",e:"Firme",f:"Casación Sala II confirmó (nov 2024); la CSJN rechazó el recurso (feb 2026)"}],
 mag:[{r:"Juez de juicio",n:"Ignacio Fornari",o:"Tribunal Oral en lo Penal Económico 1",s:CABA,v:"prensa",src:SRC.lc_ant},{r:"Juez de juicio",n:"Diego García Berro",o:"Tribunal Oral en lo Penal Económico 1",s:CABA,v:"prensa",src:SRC.lc_ant},{r:"Juez de juicio",n:"Luis Losada",o:"Tribunal Oral en lo Penal Económico 1",s:CABA,v:"prensa",src:SRC.lc_ant},{r:"Fiscal general",n:"Marcelo Agüero",o:"Fiscalía ante los tribunales en lo Penal Económico",s:CABA,v:"prensa",src:SRC.lc_ant}]},
{id:"miceli",t:"Bolsa con dinero en el baño del ministerio",nro:"",hechos:["CABA"],sede:CABA,trib:"Tribunal Oral Federal 2",
 ini:"2007-06",sent:"2012-12-27",firme:"2015-04-08",src:SRC.dc_miceli,res:"Condenada a 4 años el 27/12/2012; luego 3 de ejecución condicional. La hoja original decía TOF 1; el CIJ nombra a los jueces del TOF 2.",
 imp:[{n:"Felisa Miceli",c:"Ministra de Economía",nv:"Nacional",d:"Encubrimiento agravado y sustracción de documento público",p:"3 años de ejecución condicional",e:"Firme",f:"CSJN declaró inadmisible la queja 08/04/2015"}],
 mag:[{r:"Juez de juicio",n:"Jorge Luciano Gorini",o:"Tribunal Oral Federal 2",s:CABA,v:"cij",src:SRC.cij_miceli},{r:"Juez de juicio",n:"Rodrigo Giménez Uriburu",o:"Tribunal Oral Federal 2",s:CABA,v:"cij",src:SRC.cij_miceli},{r:"Juez de juicio",n:"Jorge Alberto Tassara",o:"Tribunal Oral Federal 2",s:CABA,v:"cij",src:SRC.cij_miceli}]},
{id:"alsogaray",t:"Enriquecimiento ilícito (Alsogaray)",nro:"",hechos:["Nación"],sede:CABA,trib:"Tribunal Oral Federal 4",
 ini:"",sent:"2004",firme:"2008-12-22",src:SRC.p12_als,res:"Decomiso de US$ 500.000 y $622.000.",
 imp:[{n:"María Julia Alsogaray",c:"Secretaria de Recursos Naturales",nv:"Nacional",d:"Enriquecimiento ilícito",p:"3 años + decomiso",e:"Firme",f:"CSJN confirmó ~22/12/2008"}],
 mag:[{r:"Tribunal de juicio",n:"",o:"Tribunal Oral Federal 4",s:CABA,v:"verificar",src:""}]},
/* Archivo: condenas extinguidas o revocadas */
{id:"sobresueldos",arch:true,t:"Sobresueldos (fondos SIDE)",nro:"",hechos:["Nación"],sede:CABA,trib:"Tribunal Oral Federal 4",
 ini:"",sent:"2015",firme:"",src:SRC.ta_sob,res:"Condenas de 2015 que nunca se cumplieron: extinción por muerte, prescripción por plazo irrazonable y absolución en Casación.",
 imp:[
 {n:"Carlos Menem",c:"Presidente de la Nación (1989-1999)",nv:"Nacional",d:"Peculado",p:"4 años y 6 meses",e:"Extinguida",f:"CSJN declaró extinguida la acción por su muerte (21/11/2024)"},
 {n:"Domingo Cavallo",c:"Ministro de Economía",nv:"Nacional",d:"Peculado",p:"3 años y 6 meses",e:"Extinguida",f:"CSJN declaró prescripta la acción por plazo irrazonable (21/11/2024)"},
 {n:"Raúl Granillo Ocampo",c:"Ministro de Justicia",nv:"Nacional",d:"Peculado",p:"Revocada",e:"Extinguida",f:"Absuelto por Casación"}],
 mag:[{r:"Tribunal de juicio",n:"",o:"Tribunal Oral Federal 4 (verificar)",s:CABA,v:"verificar",src:""}]}
];
/* Comparativo: estimaciones razonadas del documento del proyecto (no predicciones) */
const COMP={
 vialidad:{ar:"6 años (máximo de la escala)",rows:[["China","Perpetua, o muerte con suspensión","Zhou Yongkang: perpetua (2015)"],["EE.UU.","20 a 30 años","Householder: 20 años por USD 61 M"],["Alemania","6 a 10 años","Sin precedente comparable"],["Japón","5 a 12 años","Tanaka: 4 años (1983)"]]},
 ciccone:{ar:"5 años y 10 meses",rows:[["China","10 años a perpetua","Zhou Yongkang: perpetua"],["EE.UU.","10 a 15 años","Menendez: 11 años (2025)"],["Japón","4 a 8 años","Akimoto: 4 años"],["Alemania","3 a 6 años","Escala grave: 1 a 10 años"]]},
 "once-devido":{ar:"4 años",rows:[["China","3 a 7 años; perpetua con sobornos","Liu Zhijun: muerte con suspensión"],["EE.UU.","0 a 10 años","Sin delito federal sin soborno"],["Alemania","2 a 5 años","Eschede: cerrada con pago"],["Japón","0 a 5 años","JR West: absueltos (2017)"]]},
 bolsos:{ar:"6 años (unificada en 7 y medio)",rows:[["China","Perpetua o muerte con suspensión","Lai Xiaomin: ejecutado (2021)"],["EE.UU.","10 a 15 años, o solo decomiso","Menendez: 11 años"],["Alemania","2 a 5 años","Decomiso autónomo desde 2017"],["Japón","2 a 8 años, o solo fiscal","Sin enriquecimiento ilícito"]]}
};
const MARCO=[["Argentina","6 años por hecho","Requiere condena firme"],["China","Perpetua o muerte","Confiscación total con la condena"],["EE.UU.","11 a 20 años en casos recientes","Decomiso civil sin condena"],["Alemania","Hasta 15 años en total","Decomiso sin condena desde 2017"],["Japón","Hasta 20 años (30 con concurso)","Confiscación del soborno"]];
const VEL=[["Zhou Yongkang (China)",0.9],["Menendez (EE.UU.)",1.3],["Lai Xiaomin (China)",2.75],["Householder (EE.UU.)",3],["Akimoto (Japón)",5]];
/* Parámetros para actualizar montos (estimación). Fuentes en PARAM.src */
const PARAM={fecha:"08/12/2026",dolar:1645,dolarSrc:"https://www.cronista.com/finanzas-mercados/dolar-oficial-hoy-a-cuanto-cotiza-en-los-bancos-de-la-city-este-sabado-5-de-diciembre/",
 cpiHoy:337.511,cpiSrc:"https://www.bls.gov/news.release/archives/cpi_11102026.htm",
 cpi:{2004:188.9,2007:207.342,2016:240.007},
 fxHist:{2004:2.94,2007:3.12},eurusd2016:1.11,
 cbt:1690000,cbtSrc:"https://www.rankia.com.ar/noticias/bolsa/7550282-canasta-basica-octubre-2026-familia-tipo-necesito-1-690-000-para-no-ser-pobre",
 jub:453929.95,jubSrc:"https://www.iprofesional.com/economia/469381-jubilacion-minima-y-maxima-anses-cuanto-se-cobra-en-diciembre-2026"};
/* Montos por causa. t: tipo; usd/eur/ars nominales; y: año de referencia; arsHoy: el monto en pesos ya está actualizado (se convierte al dólar de hoy) */
const MONTOS={
 vialidad:{t:"Decomiso solidario",ars:684990e6,arsHoy:true,y:2026,nota:"Monto original $84.835 millones, actualizado por inflación por el tribunal.",src:"https://www.lavozdesanjusto.com.ar/vialidad-la-corte-dejo-firme-el-decomiso-de-685-mil-millones-contra-cristina-kirchner-y-otros-condenados"},
 bolsos:{t:"Dinero hallado y decomisado",usd:8982047,eur:153610,y:2016,nota:"Además de relojes. El dinero fue a los hospitales Garrahan y Gutiérrez.",src:SRC.rn_bolsos},
 gnl:{t:"Monto a devolver",usd:5523345,y:2025,recent:true,nota:"US$ 4.791.600 en forma solidaria más US$ 731.744 cada uno, más intereses.",src:"https://eleconomista.com.ar/energia/condena-millonaria-gnl-exfuncionarios-k-deberan-devolver-mas-us-5-millones-n89106"},
 bento:{t:"Multa",ars:540e6,arsHoy:true,y:2026,nota:"Multa impuesta en febrero de 2026.",src:SRC.dc_bento},
 antonini:{t:"Dinero en la valija",usd:790550,y:2007,nota:"Valija ingresada desde Venezuela en agosto de 2007.",src:SRC.lc_ant},
 miceli:{t:"Dinero en la bolsa",usd:31670,ars:100000,y:2007,nota:"Pesos convertidos al dólar promedio de 2007 (aprox.).",src:SRC.dc_miceli},
 alsogaray:{t:"Decomiso",usd:500000,ars:622000,y:2004,nota:"Pesos convertidos al dólar promedio de 2004 (aprox.).",src:SRC.p12_als}
};
/* Comparativo numérico: [país, mín, máx, etiqueta]. 31 = perpetua */
const COMPN={
 vialidad:[["China",31,31,"Perpetua o muerte"],["EE.UU.",20,30],["Alemania",6,10],["Japón",5,12]],
 ciccone:[["China",10,31,"10 años a perpetua"],["EE.UU.",10,15],["Japón",4,8],["Alemania",3,6]],
 "once-devido":[["China",3,7],["EE.UU.",0,10],["Alemania",2,5],["Japón",0,5]],
 bolsos:[["China",31,31,"Perpetua o muerte"],["EE.UU.",10,15],["Alemania",2,5],["Japón",2,8]]
};
const MAXN=[["China",31,31,"Perpetua o muerte"],["EE.UU.",11,20,"11 a 20 en casos recientes"],["Japón",0,20,"Hasta 20"],["Alemania",0,15,"Hasta 15"]];
