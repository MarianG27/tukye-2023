/* =========================================================================
   TURKEY 2023 — When the Earth Shook
   data.js — tot conținutul editabil: fotografii, narațiune, evenimente, surse.
   Modifică textele aici fără să atingi logica din celelalte fișiere.
   ========================================================================= */

window.TQ = (function () {
  'use strict';

  /* ---------------------------------------------------------------------
     FOTOGRAFII REALE — Wikimedia Commons (licențe verificate)
     Imaginile sunt încărcate direct de pe serverele Wikimedia.
     Pentru a le folosi local: rulează assets/images/download-images.ps1
     și setează USE_LOCAL_IMAGES = true.
     --------------------------------------------------------------------- */
  const USE_LOCAL_IMAGES = false;
  const T = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/';
  const U = 'https://upload.wikimedia.org/wikipedia/commons/';

  const photos = {
    hero: {
      remote: T + '2/27/Hatay_i_Tyrkiet_efter_jordsk%C3%A6lvet_2023.jpg/1920px-Hatay_i_Tyrkiet_efter_jordsk%C3%A6lvet_2023.jpg',
      local: 'assets/images/hero-hatay-aerial.jpg',
      caption: 'Vedere aeriană asupra provinciei Hatay, 19 februarie 2023.',
      author: 'U.S. Department of State', license: 'Domeniu public',
      page: 'https://commons.wikimedia.org/wiki/File:Hatay_i_Tyrkiet_efter_jordsk%C3%A6lvet_2023.jpg'
    },
    motivation: {
      remote: T + 'c/cc/Hatay_in_the_2023_Gaziantep-Kahramanmara%C5%9F_earthquakes_01.jpg/1920px-Hatay_in_the_2023_Gaziantep-Kahramanmara%C5%9F_earthquakes_01.jpg',
      local: 'assets/images/hatay-street-feb7.jpg',
      caption: 'Hatay, dimineața zilei de 7 februarie 2023 — la o zi după cutremur.',
      author: 'Hilmi Hacaloğlu (VOA)', license: 'Domeniu public',
      page: 'https://commons.wikimedia.org/wiki/File:Hatay_in_the_2023_Gaziantep-Kahramanmara%C5%9F_earthquakes_01.jpg'
    },
    insar: {
      remote: T + '1/1b/Earthquake_in_East_Anatolian_Fault_Zone.jpg/1920px-Earthquake_in_East_Anatolian_Fault_Zone.jpg',
      local: 'assets/images/copernicus-insar.jpg',
      caption: 'Interferogramă radar Sentinel-1: fiecare ciclu de culori arată deformarea terenului produsă de cutremure.',
      author: 'European Union, Copernicus Sentinel-1 imagery', license: 'Atribuire (Copernicus)',
      page: 'https://commons.wikimedia.org/wiki/File:Earthquake_in_East_Anatolian_Fault_Zone.jpg'
    },
    islahiye: {
      remote: T + '6/63/Aerial_View_of_Islahiye_after_the_7.8_magnitude_earthquake_in_Turkey.jpg/1920px-Aerial_View_of_Islahiye_after_the_7.8_magnitude_earthquake_in_Turkey.jpg',
      local: 'assets/images/islahiye-aerial.jpg',
      caption: 'İslahiye (Gaziantep), vedere aeriană după cutremurul de magnitudine 7,8.',
      author: 'Orhan Erkılıç (VOA)', license: 'Domeniu public',
      page: 'https://commons.wikimedia.org/wiki/File:Aerial_View_of_Islahiye_after_the_7.8_magnitude_earthquake_in_Turkey.jpg'
    },
    isar: {
      remote: U + '9/92/Hatay%2C_Turkey%2C_8_February_2023._Members_of_the_UK%27s_International_Search_%26_Rescue_Team_prepare_their_kit_on_arrival_in_Hatay_ahead_of_commencing_search_%26_rescue_operations_following_the_6_February_earthquakes_01.jpg',
      local: 'assets/images/uk-isar-hatay.jpg',
      caption: 'Echipa internațională de căutare-salvare a Regatului Unit se pregătește în Hatay, 8 februarie 2023.',
      author: 'Foreign, Commonwealth & Development Office', license: 'CC BY 2.0',
      page: 'https://commons.wikimedia.org/wiki/File:Hatay,_Turkey,_8_February_2023._Members_of_the_UK%27s_International_Search_%26_Rescue_Team_prepare_their_kit_on_arrival_in_Hatay_ahead_of_commencing_search_%26_rescue_operations_following_the_6_February_earthquakes_01.jpg'
    },
    antakya: {
      remote: T + '8/84/A_damaged_building_in_Antakya.jpg/1920px-A_damaged_building_in_Antakya.jpg',
      local: 'assets/images/antakya-building.jpg',
      caption: 'Clădire avariată în Antakya (Hatay), 13 februarie 2023.',
      author: 'Yıldız Yazıcıoğlu (VOA)', license: 'Domeniu public',
      page: 'https://commons.wikimedia.org/wiki/File:A_damaged_building_in_Antakya.jpg'
    },
    dogs: {
      remote: U + '7/7d/Gaziantep%2C_Turkey%2C_7_Feb_2023._UK_ISAR_search_and_rescue_dog_team_arrive_in_Turkey_as_part_of_the_UK%27s_response_to_the_earthquakes.jpg',
      local: 'assets/images/rescue-dogs-gaziantep.jpg',
      caption: 'Echipa canină de salvare sosește în Gaziantep, 7 februarie 2023.',
      author: 'Foreign, Commonwealth & Development Office', license: 'CC BY 2.0',
      page: 'https://commons.wikimedia.org/wiki/File:Gaziantep,_Turkey,_7_Feb_2023._UK_ISAR_search_and_rescue_dog_team_arrive_in_Turkey_as_part_of_the_UK%27s_response_to_the_earthquakes.jpg'
    },
    shelter: {
      remote: T + '6/6c/2023_Gaziantep_Earthquake_Shelter.jpg/1920px-2023_Gaziantep_Earthquake_Shelter.jpg',
      local: 'assets/images/gaziantep-shelter.jpg',
      caption: 'Adăpost temporar într-o hală din Gaziantep, 8 februarie 2023.',
      author: 'Orhan Erkılıç (VOA)', license: 'Domeniu public',
      page: 'https://commons.wikimedia.org/wiki/File:2023_Gaziantep_Earthquake_Shelter.jpg'
    },
    collapsed: {
      remote: T + '3/39/Hatay_in_the_2023_Gaziantep-Kahramanmara%C5%9F_earthquakes_04.jpg/1920px-Hatay_in_the_2023_Gaziantep-Kahramanmara%C5%9F_earthquakes_04.jpg',
      local: 'assets/images/hatay-collapsed.jpg',
      caption: 'Bloc de locuințe prăbușit parțial în Hatay, 7 februarie 2023.',
      author: 'Hilmi Hacaloğlu (VOA)', license: 'Domeniu public',
      page: 'https://commons.wikimedia.org/wiki/File:Hatay_in_the_2023_Gaziantep-Kahramanmara%C5%9F_earthquakes_04.jpg'
    },
    aid: {
      remote: T + '2/27/USAID_humanitarian_assistance_and_disaster_relief_efforts_for_7.8_magnitude_earthquake_in_Turkiye_1.jpg/1920px-USAID_humanitarian_assistance_and_disaster_relief_efforts_for_7.8_magnitude_earthquake_in_Turkiye_1.jpg',
      local: 'assets/images/humanitarian-aid.jpg',
      caption: 'Descărcarea ajutoarelor umanitare pentru zonele afectate, 11 februarie 2023.',
      author: 'U.S. Naval Forces Europe-Africa / U.S. 6th Fleet', license: 'Domeniu public',
      page: 'https://commons.wikimedia.org/wiki/File:USAID_humanitarian_assistance_and_disaster_relief_efforts_for_7.8_magnitude_earthquake_in_Turkiye_1.jpg'
    },
    lights: {
      remote: T + '2/24/Antakyarecover_bmhd_2023120_lrg.jpg/1920px-Antakyarecover_bmhd_2023120_lrg.jpg',
      local: 'assets/images/nasa-antakya-lights.jpg',
      caption: 'Luminile nocturne din Antakya înainte și după cutremur (NASA Black Marble): întreruperi masive de curent.',
      author: 'NASA Earth Observatory / Lauren Dauphin', license: 'Domeniu public',
      page: 'https://commons.wikimedia.org/wiki/File:Antakyarecover_bmhd_2023120_lrg.jpg'
    },
    izmit: {
      remote: U + '1/12/August_17%2C_1999_Izmit_earthquake_Kocaeli.jpg',
      local: 'assets/images/izmit-1999.jpg',
      caption: 'Kocaeli după cutremurul din İzmit, august 1999.',
      author: 'NOAA National Geophysical Data Center', license: 'Domeniu public',
      page: 'https://commons.wikimedia.org/wiki/File:August_17,_1999_Izmit_earthquake_Kocaeli.jpg'
    },
    elazig: {
      remote: U + 'c/c6/Elaz%C4%B1%C4%9F_Depremi_kurtarma_%C3%A7al%C4%B1%C5%9Fmalar%C4%B1.jpg',
      local: 'assets/images/elazig-2020.jpg',
      caption: 'Operațiuni de salvare după cutremurul din Elazığ, 24 ianuarie 2020.',
      author: 'Voice of America', license: 'Domeniu public',
      page: 'https://commons.wikimedia.org/wiki/File:Elaz%C4%B1%C4%9F_Depremi_kurtarma_%C3%A7al%C4%B1%C5%9Fmalar%C4%B1.jpg'
    },
    hatay2024: {
      remote: T + '0/0f/Street_with_collapsed_buildings_and_mountains%2C_Hatay%2C_Turkey%2C_2024.jpg/1920px-Street_with_collapsed_buildings_and_mountains%2C_Hatay%2C_Turkey%2C_2024.jpg',
      local: 'assets/images/hatay-2024.jpg',
      caption: 'Hatay, mai 2024: la mai mult de un an după cutremur, reconstrucția este încă în desfășurare.',
      author: 'Middle East Minorities', license: 'CC BY 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Street_with_collapsed_buildings_and_mountains,_Hatay,_Turkey,_2024.jpg'
    },
    ending: {
      remote: T + '2/21/Path_through_rubble_towards_a_hillside_town%2C_Hatay%2C_Turkey%2C_2024.jpg/1920px-Path_through_rubble_towards_a_hillside_town%2C_Hatay%2C_Turkey%2C_2024.jpg',
      local: 'assets/images/hatay-path-2024.jpg',
      caption: 'O potecă printre ruine spre un oraș de pe deal, Hatay, mai 2024.',
      author: 'Middle East Minorities', license: 'CC BY 4.0',
      page: 'https://commons.wikimedia.org/wiki/File:Path_through_rubble_towards_a_hillside_town,_Hatay,_Turkey,_2024.jpg'
    }
  };

  Object.values(photos).forEach(p => { p.src = USE_LOCAL_IMAGES ? p.local : p.remote; });

  /* ---------------------------------------------------------------------
     NARAȚIUNE — câte un text pentru fiecare pagină (citit de Web Speech API)
     --------------------------------------------------------------------- */
  const narration = [
    // 01 — Introducere
    'Bine ați venit. Pe 6 februarie 2023, la ora patru și șaptesprezece minute dimineața, cei mai mulți oameni din sudul Turciei și din nordul Siriei dormeau. În doar câteva zeci de secunde, pământul a început să se miște cu o forță pe care regiunea nu o mai simțise de aproape un secol. În această prezentare vom încerca să înțelegem ce s-a întâmplat: de ce se produc cutremurele, de ce Turcia este atât de expusă, ce a însemnat acea zi pentru milioane de oameni și, mai ales, ce putem învăța din ea.',

    // 02 — Motivație
    'Am ales această temă pentru că, atunci când am văzut primele imagini din februarie 2023, mi-a fost greu să înțeleg cum un singur eveniment poate schimba viețile a milioane de oameni într-o singură dimineață. Peste cincizeci de mii de oameni și-au pierdut viața doar în Turcia, iar orașe întregi trebuie reconstruite. Dar subiectul nu este important doar prin tragedia lui. El ne ajută să înțelegem cum funcționează planeta noastră, ne arată cât de mult contează felul în care construim clădirile și ne amintește că și România este o țară cu risc seismic. Și, nu în ultimul rând, am văzut cum echipe de salvare din zeci de țări, inclusiv din România, au venit să ajute. Solidaritatea a fost, poate, partea luminoasă a acestei povești.',

    // 03 — Ce este un cutremur
    'Ca să înțelegem ce s-a întâmplat în Turcia, trebuie mai întâi să știm ce este un cutremur. Stratul exterior al Pământului, numit litosferă, nu este dintr-o singură bucată. Este împărțit în plăci tectonice uriașe, care se mișcă foarte încet, cu câțiva centimetri pe an, cam cât cresc unghiile noastre. Acolo unde rocile se rup și blocurile se deplasează unul față de altul apar falii. De-a lungul unei falii, rocile se blochează, iar tensiunea se acumulează timp de zeci sau chiar sute de ani. Când tensiunea devine prea mare, roca cedează brusc, iar energia este eliberată sub formă de unde seismice. Punctul din adâncime în care începe ruptura se numește hipocentru, sau focar. Punctul de la suprafață aflat exact deasupra lui se numește epicentru. Undele P ajung primele, apoi undele S, iar undele de suprafață, cele mai lente, produc de obicei cele mai mari distrugeri. Apăsați pe etichetele din desen pentru a afla mai multe.',

    // 04 — De ce Turcia
    'Turcia se află într-una dintre cele mai active zone seismice din lume. Cea mai mare parte a țării stă pe o placă tectonică mai mică, numită Placa Anatoliană. Dinspre sud, Placa Arabiei împinge spre nord cu aproximativ doi centimetri pe an, iar Placa Africană se deplasează și ea spre nord, pe sub Marea Mediterană. Prinsă între aceste plăci și Placa Eurasiatică, Anatolia este împinsă spre vest, ca un sâmbure strâns între degete. Această mișcare se face de-a lungul a două mari falii: Falia Nord-Anatoliană și Falia Est-Anatoliană. Falia Est-Anatoliană este o falie de decroșare: cele două blocuri de rocă alunecă orizontal, unul pe lângă celălalt. Pe 6 februarie 2023, tocmai această falie s-a rupt pe o lungime de sute de kilometri. Apăsați pe punctele de pe hartă pentru a vedea detalii despre fiecare cutremur.',

    // 05 — Ziua dezastrului
    'Luni, 6 februarie 2023, ora patru și șaptesprezece minute, ora locală. Un cutremur cu magnitudinea 7,8 se produce lângă Pazarcık, în provincia Kahramanmaraș, la o adâncime de doar aproximativ zece kilometri. Ruptura se propagă de-a lungul Faliei Est-Anatoliene pe aproximativ trei sute cincizeci de kilometri, iar mișcarea puternică a solului durează mai mult de un minut. Doar unsprezece minute mai târziu, un cutremur de magnitudine 6,7 lovește din nou zona. Apoi, la ora treisprezece și douăzeci și patru, în timp ce echipele căutau supraviețuitori, se produce al doilea cutremur major, de magnitudine 7,5, lângă Elbistan, la aproximativ nouăzeci de kilometri mai la nord, pe o altă falie. Kahramanmaraș, Gaziantep, Hatay și Adıyaman au fost printre cele mai afectate provincii. Adâncimea mică, ruptura foarte lungă, ora la care oamenii dormeau, frigul iernii și clădirile vulnerabile au transformat acest eveniment într-una dintre cele mai grave catastrofe naturale ale secolului.',

    // 06 — Efecte
    'Efectele au fost uriașe. Conform autorității turce pentru situații de urgență, AFAD, peste cincizeci de mii de oameni au murit în Turcia, iar peste o sută de mii au fost răniți. În Siria au fost raportate alte mii de victime. Peste un milion două sute de mii de oameni au rămas temporar fără locuință și au fost nevoiți să trăiască în corturi, containere sau adăposturi temporare, în plină iarnă. Accesul la apă potabilă, hrană și îngrijire medicală a devenit o problemă, pentru că spitale, drumuri și conducte au fost avariate. Și mediul a fost puternic afectat: au apărut alunecări de teren, solul s-a deplasat pe orizontală cu câțiva metri, iar rețelele de electricitate, apă și gaze au fost întrerupte. Banca Mondială a estimat pagubele fizice directe la peste treizeci și patru de miliarde de dolari. Dar în spatele fiecărei cifre se află o familie și o comunitate care încearcă să își reconstruiască viața.',

    // 07 — Istorie și prevenție
    'Cutremurul din 2023 nu a fost primul de acest fel în Turcia. În decembrie 1939, cutremurul din Erzincan, cu o magnitudine de aproximativ 7,8, a ucis peste treizeci și două de mii de oameni. În august 1999, cutremurul din İzmit, de magnitudine 7,4 după unele institute și 7,6 după altele, a lovit o zonă industrială dens populată și a provocat peste șaptesprezece mii de victime. După acest dezastru, Turcia și-a înăsprit normele de construcție. În ianuarie 2020, un cutremur de magnitudine 6,7 a lovit provincia Elazığ, chiar pe Falia Est-Anatoliană. Istoria se repetă, dar pregătirea face diferența. Cele mai importante măsuri sunt respectarea normelor antiseismice, consolidarea clădirilor vechi, educația populației, un kit de urgență pregătit din timp, un plan stabilit în familie și cunoașterea regulii simple: la pământ, acoperă-te și ține-te bine.',

    // 08 — Concluzii
    'Ce rămâne după ce pământul se oprește din tremurat? Rămân orașe care trebuie reconstruite, oameni care și-au pierdut familiile și amintiri care nu se vor șterge. Dar rămân și lecții. Cutremurele nu pot fi prezise cu exactitate și nu pot fi oprite. Ceea ce putem controla este felul în care ne pregătim: cum construim, cât de bine ne informăm și cât de repede știm să reacționăm. Lucrând la acest proiect, am înțeles că siguranța nu înseamnă doar tehnologie, ci și responsabilitate: a inginerilor, a autorităților și a fiecăruia dintre noi. Natura nu poate fi controlată. Pregătirea poate salva vieți. Vă mulțumesc pentru atenție.'
  ];

  /* ---------------------------------------------------------------------
     EVENIMENTELE DIN 6 FEBRUARIE 2023
     Coordonate și magnitudini: USGS (valori revizuite). AFAD în paranteză.
     --------------------------------------------------------------------- */
  const events = [
    {
      id: 'eq1', time: '04:17', utc: '01:17 UTC', mag: '7,8', magAfad: '7,7',
      lat: 37.226, lng: 37.014, depth: '≈ 10 km (USGS) · 8,6 km (AFAD)',
      place: 'Pazarcık, Kahramanmaraș',
      title: 'Primul cutremur major',
      text: 'Ruptura a început lângă Pazarcık și s-a propagat în ambele direcții de-a lungul Faliei Est-Anatoliene, pe aproximativ 350 km. Mișcarea puternică a solului a durat peste un minut. Este cel mai puternic cutremur înregistrat în Turcia din 1939.',
      usgs: 'https://earthquake.usgs.gov/earthquakes/eventpage/us6000jllz/executive'
    },
    {
      id: 'eq2', time: '04:28', utc: '01:28 UTC', mag: '6,7', magAfad: '6,6',
      lat: 37.15, lng: 36.95, depth: '≈ 10 km',
      place: 'Nurdağı, Gaziantep',
      title: 'Cutremur ulterior, după 11 minute',
      text: 'La doar 11 minute după primul șoc, un cutremur puternic a lovit din nou zona epicentrală. Clădirile deja slăbite au fost supuse unei noi solicitări, iar oamenii abia ieșiți în stradă au trăit un nou moment de panică.',
      usgs: null
    },
    {
      id: 'eq3', time: '13:24', utc: '10:24 UTC', mag: '7,5', magAfad: '7,6',
      lat: 38.024, lng: 37.203, depth: '≈ 7–10 km',
      place: 'Elbistan, Kahramanmaraș',
      title: 'Al doilea cutremur major',
      text: 'La aproximativ nouă ore după primul, un al doilea cutremur major s-a produs pe o falie diferită (segmentul Çardak–Sürgü), la circa 90 km nord. Nu a fost o simplă replică: este considerat un cutremur separat, declanșat probabil de modificarea tensiunilor din scoarță după primul șoc.',
      usgs: 'https://earthquake.usgs.gov/earthquakes/eventpage/us6000jlqa/executive'
    }
  ];

  /* Localități puternic afectate */
  const cities = [
    { name: 'Kahramanmaraș', lat: 37.585, lng: 36.937, note: 'Provincia în care s-au aflat epicentrele ambelor cutremure majore.' },
    { name: 'Gaziantep', lat: 37.066, lng: 37.383, note: 'Mare centru urban (peste 2 milioane de locuitori). Castelul istoric din Gaziantep a fost avariat.' },
    { name: 'Hatay (Antakya)', lat: 36.202, lng: 36.160, note: 'Una dintre cele mai distruse provincii. Centrul istoric al orașului Antakya a fost grav afectat.' },
    { name: 'Adıyaman', lat: 37.764, lng: 38.276, note: 'Oraș puternic avariat, aflat aproape de segmentul nordic al rupturii.' },
    { name: 'Malatya', lat: 38.355, lng: 38.309, note: 'Afectată mai ales de al doilea cutremur major.' },
    { name: 'Osmaniye', lat: 37.074, lng: 36.247, note: 'Provincie aflată în vecinătatea epicentrului principal.' }
  ];

  /* ---------------------------------------------------------------------
     FALII ȘI LIMITE DE PLĂCI — trasee SCHEMATICE (aproximative)
     [lat, lng]. Scop educativ, nu cartografic.
     --------------------------------------------------------------------- */
  const faults = {
    eaf: {
      name: 'Falia Est-Anatoliană', color: '#D68A54',
      desc: 'Falie de decroșare senestră (blocurile alunecă orizontal). Lungime de circa 500–700 km, de la Karlıova până spre Hatay. Aici s-a produs cutremurul de 7,8.',
      coords: [[39.30, 41.05], [38.92, 40.50], [38.70, 39.90], [38.50, 39.30], [38.25, 38.85], [38.03, 38.24], [37.78, 37.64], [37.48, 37.25], [37.10, 36.70], [36.65, 36.45], [36.20, 36.15], [35.95, 35.90]]
    },
    naf: {
      name: 'Falia Nord-Anatoliană', color: '#c9b8a0',
      desc: 'Falie de decroșare dextră, lungă de aproximativ 1.200 km. Pe ea s-au produs cutremurele din Erzincan (1939) și İzmit (1999).',
      coords: [[39.30, 41.05], [39.75, 39.50], [40.20, 38.20], [40.60, 37.00], [41.00, 34.00], [40.80, 32.20], [40.84, 31.16], [40.76, 29.90], [40.80, 28.50], [40.60, 27.00], [40.50, 26.20]]
    },
    dsf: {
      name: 'Falia Mării Moarte', color: '#8a96a3',
      desc: 'Limita dintre Placa Arabiei și Placa Africană (Sinai). Se continuă spre nord până în zona Hatay.',
      coords: [[36.20, 36.15], [35.50, 36.05], [34.50, 36.30], [33.50, 35.70], [32.50, 35.58], [31.50, 35.50]]
    },
    bz: {
      name: 'Zona de coliziune Bitlis–Zagros', color: '#8a96a3',
      desc: 'Locul unde Placa Arabiei se ciocnește direct de Placa Eurasiatică, formând munți.',
      coords: [[38.90, 41.20], [38.40, 42.40], [37.80, 43.80], [37.30, 44.80]]
    },
    cyprus: {
      name: 'Arcul Ciprului', color: '#8a96a3',
      desc: 'Zonă în care Placa Africană coboară (subducție) sub Placa Anatoliană.',
      coords: [[35.95, 35.90], [34.40, 34.80], [34.10, 33.00], [34.40, 31.50], [35.20, 29.80], [35.40, 28.20]]
    }
  };

  /* Rupturile aproximative din 6 februarie 2023 (schematic) */
  const ruptures = {
    eq1: [[36.20, 36.15], [36.65, 36.45], [37.10, 36.70], [37.48, 37.25], [37.78, 37.64], [38.03, 38.24]],
    eq3: [[37.98, 36.50], [38.04, 36.95], [38.06, 37.40], [38.12, 37.90], [38.20, 38.20]]
  };

  const plates = [
    { name: 'Placa Eurasiatică', lat: 42.9, lng: 34.5, arrow: null },
    { name: 'Placa Anatoliană', lat: 39.4, lng: 31.0, arrow: '← spre vest' },
    { name: 'Placa Arabiei', lat: 34.8, lng: 40.2, arrow: '↑  N  ~2 cm/an' },
    { name: 'Placa Africană', lat: 32.6, lng: 30.5, arrow: '↑  N  ~1 cm/an' }
  ];

  /* ---------------------------------------------------------------------
     CUTREMURE ISTORICE
     --------------------------------------------------------------------- */
  const history = [
    {
      year: '1939', date: '26 decembrie 1939', name: 'Erzincan', mag: '≈ 7,8', deaths: 32968, deathsLabel: '≈ 33.000',
      fault: 'Falia Nord-Anatoliană',
      text: 'Cel mai puternic cutremur din Turcia secolului XX. S-a produs noaptea, în plină iarnă, iar ruptura s-a întins pe aproximativ 300–360 km. Orașul Erzincan a fost aproape complet distrus și apoi reconstruit pe un alt amplasament.',
      photo: null
    },
    {
      year: '1999', date: '17 august 1999', name: 'İzmit (Kocaeli)', mag: '7,4 – 7,6', deaths: 17480, deathsLabel: '≈ 17.500',
      fault: 'Falia Nord-Anatoliană',
      text: 'A lovit regiunea industrială din jurul Mării Marmara, la 3 dimineața. Kandilli a raportat 7,4, iar USGS 7,6. Dezastrul a dus la adoptarea unui nou cod de proiectare antiseismică (2007) și la asigurarea obligatorie împotriva cutremurelor (DASK).',
      photo: 'izmit'
    },
    {
      year: '2020', date: '24 ianuarie 2020', name: 'Elazığ (Sivrice)', mag: '6,7', deaths: 41, deathsLabel: '41',
      fault: 'Falia Est-Anatoliană',
      text: 'S-a produs pe același sistem de falii care avea să se rupă în 2023. Seismologii au avertizat atunci că segmentele vecine ale Faliei Est-Anatoliene acumulau tensiune.',
      photo: 'elazig'
    },
    {
      year: '2023', date: '6 februarie 2023', name: 'Kahramanmaraș', mag: '7,8 și 7,5', deaths: 50783, deathsLabel: '> 50.000',
      fault: 'Falia Est-Anatoliană și falia Çardak',
      text: 'Cel mai mortal dezastru natural din istoria modernă a Turciei. Două cutremure majore în aceeași zi, 11 provincii afectate și aproximativ 14 milioane de oameni — circa 16% din populația țării — trăind în zona afectată.',
      photo: 'islahiye'
    }
  ];

  /* ---------------------------------------------------------------------
     STATISTICI (cu sursă și dată)
     --------------------------------------------------------------------- */
  const stats = {
    human: [
      { value: 50000, prefix: '> ', suffix: '', label: 'persoane decedate în Turcia', source: 'AFAD, bilanț oficial (2023)' },
      { value: 107000, prefix: '> ', suffix: '', label: 'persoane rănite în Turcia', source: 'AFAD, 2023' },
      { value: 1.25, prefix: '≈ ', suffix: ' mil.', decimals: 2, label: 'oameni rămași temporar fără locuință', source: 'Banca Mondială, raport GRADE, 27 feb. 2023' },
      { value: 14, prefix: '≈ ', suffix: ' mil.', label: 'locuitori în cele 11 provincii afectate', source: 'UNDP / Guvernul Turciei, 2023' }
    ],
    env: [
      { value: 34.2, prefix: '', suffix: ' mld. $', decimals: 1, label: 'pagube fizice directe (≈ 4% din PIB-ul Turciei din 2021)', source: 'Banca Mondială, raport GRADE, 27 feb. 2023' },
      { value: 350, prefix: '≈ ', suffix: ' km', label: 'lungimea rupturii primului cutremur', source: 'USGS, 2023' },
      { value: 30000, prefix: '> ', suffix: '', label: 'replici înregistrate în lunile următoare', source: 'AFAD, 2023' },
      { value: 11, prefix: '', suffix: '', label: 'provincii declarate zonă de dezastru', source: 'AFAD, 2023' }
    ],
    damage: {
      labels: ['Clădiri rezidențiale', 'Clădiri nerezidențiale', 'Infrastructură'],
      values: [18.0, 9.7, 6.4],
      source: 'Banca Mondială — Global Rapid Post-Disaster Damage Estimation (GRADE), 27 februarie 2023'
    }
  };

  /* ---------------------------------------------------------------------
     SURSE
     --------------------------------------------------------------------- */
  const sources = [
    { org: 'USGS', title: 'M 7.8 – Pazarcık earthquake, Kahramanmaraș, Türkiye (pagina evenimentului)', url: 'https://earthquake.usgs.gov/earthquakes/eventpage/us6000jllz/executive' },
    { org: 'USGS', title: 'M 7.5 – Elbistan earthquake, Kahramanmaraș, Türkiye (pagina evenimentului)', url: 'https://earthquake.usgs.gov/earthquakes/eventpage/us6000jlqa/executive' },
    { org: 'USGS', title: 'Earthquake Hazards Program — noțiuni despre cutremure și unde seismice', url: 'https://www.usgs.gov/programs/earthquake-hazards' },
    { org: 'World Bank', title: 'Earthquake Damage in Türkiye Estimated to Exceed $34 Billion (27 feb. 2023)', url: 'https://www.worldbank.org/en/news/press-release/2023/02/27/earthquake-damage-in-turkiye-estimated-to-exceed-34-billion-world-bank-disaster-assessment-report' },
    { org: 'AFAD', title: 'Disaster and Emergency Management Authority — Republica Turcia', url: 'https://www.afad.gov.tr/' },
    { org: 'UNDP', title: 'UNDP Türkiye — răspunsul la cutremure și reconstrucție', url: 'https://www.undp.org/turkiye' },
    { org: 'Copernicus EMS', title: 'EMSR648 — Earthquake in Türkiye (hărți rapide de evaluare a pagubelor)', url: 'https://mapping.emergency.copernicus.eu/activations/EMSR648/' },
    { org: 'NASA', title: 'NASA Earth Observatory — imagini satelitare ale zonei afectate', url: 'https://earthobservatory.nasa.gov/' },
    { org: 'IGSU / Fii pregătit', title: 'Ghid oficial românesc de pregătire pentru cutremur', url: 'https://fiipregatit.ro/' },
    { org: 'Wikimedia Commons', title: 'Categoria „2023 Kahramanmaraș earthquakes” — sursa fotografiilor', url: 'https://commons.wikimedia.org/wiki/Category:2023_Kahramanmara%C5%9F_earthquakes' }
  ];

  return { photos, narration, events, cities, faults, ruptures, plates, history, stats, sources };
})();
