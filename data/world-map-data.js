window.WORLD_MAP_DATA = {
  continents: [
    { id: 'cont-eu', name: 'Europe', lat: 50, lon: 15, info: 'Continent eurasiatique occidental, ~10,18 M km².' },
    { id: 'cont-as', name: 'Asie', lat: 34, lon: 95, info: 'Plus vaste continent, ~44,6 M km².' },
    { id: 'cont-af', name: 'Afrique', lat: 4, lon: 21, info: 'Deuxième continent par superficie, ~30,3 M km².' },
    { id: 'cont-na', name: 'Amérique du Nord', lat: 45, lon: -100, info: 'Du Canada et États-Unis au Mexique et Caraïbes.' },
    { id: 'cont-sa', name: 'Amérique du Sud', lat: -15, lon: -60, info: 'De la Colombie et Venezuela au Cône Sud.' },
    { id: 'cont-oc', name: 'Océanie', lat: -25, lon: 135, info: 'Australie, Nouvelle-Zélande et archipels du Pacifique.' },
    { id: 'cont-an', name: 'Antarctique', lat: -80, lon: 0, info: 'Continent polaire austral, ~14 M km².' }
  ],
  oceans: [
    { id: 'oc-pac', name: 'Océan Pacifique', lat: 0, lon: -150, info: 'Plus vaste et plus profond bassin océanique.' },
    { id: 'oc-atl', name: 'Océan Atlantique', lat: 5, lon: -32, info: 'Sépare les Amériques de l’Europe et de l’Afrique.' },
    { id: 'oc-ind', name: 'Océan Indien', lat: -18, lon: 80, info: 'Bordé par l’Afrique, l’Asie du Sud et l’Australie.' },
    { id: 'oc-arc', name: 'Océan Arctique', lat: 82, lon: 0, info: 'Bassin polaire nord, largement englacé.' },
    { id: 'oc-aus', name: 'Océan Austral', lat: -63, lon: 90, info: 'Ceinture océanique entourant l’Antarctique.' }
  ],
  rivers: [
    { id: 'riv-nil', name: 'Nil', metric: '≈ 6 650 km', coords: [[31.2, 30.0], [32.5, 15.6], [31.6, 4.8], [33.0, -2.5]], info: 'Bassin nord-africain vers la Méditerranée.' },
    { id: 'riv-ama', name: 'Amazone', metric: '≈ 6 400–6 992 km', coords: [[-50.0, -0.2], [-60.0, -3.1], [-70.0, -4.2], [-76.0, -6.0]], info: 'Plus grand débit au monde, bassin amazonien.' },
    { id: 'riv-yts', name: 'Yangtsé', metric: '≈ 6 300 km', coords: [[121.5, 31.2], [114.3, 30.6], [106.5, 29.5], [95.0, 33.0]], info: 'Plus long fleuve d’Asie, vers la mer de Chine orientale.' },
    { id: 'riv-mis', name: 'Mississippi–Missouri', metric: '≈ 6 275 km', coords: [[-89.3, 29.1], [-90.2, 38.6], [-95.8, 41.2], [-110.5, 47.0]], info: 'Axe fluvial majeur d’Amérique du Nord.' },
    { id: 'riv-con', name: 'Congo', metric: '≈ 4 700 km', coords: [[12.4, -6.0], [15.3, -4.3], [20.0, 0.5], [27.0, -10.5]], info: 'Deuxième débit mondial, Afrique centrale.' },
    { id: 'riv-dan', name: 'Danube', metric: '≈ 2 850 km', coords: [[29.6, 45.2], [19.0, 47.5], [16.4, 48.2], [8.8, 48.0]], info: 'Traverse l’Europe centrale jusqu’à la mer Noire.' },
    { id: 'riv-rhi', name: 'Rhin', metric: '≈ 1 233 km', coords: [[4.1, 51.9], [6.9, 50.9], [7.6, 48.0], [9.6, 47.5]], info: 'Axe rhénan d’Europe occidentale.' }
  ],
  lakes: [
    { id: 'lk-cas', name: 'Mer Caspienne', lat: 42.0, lon: 50.5, metric: '≈ 371 000 km²', info: 'Plus grande étendue lacustre endoréique du globe.' },
    { id: 'lk-sup', name: 'Lac Supérieur', lat: 47.7, lon: -87.5, metric: '≈ 82 100 km²', info: 'Plus grand des Grands Lacs d’Amérique du Nord.' },
    { id: 'lk-vic', name: 'Lac Victoria', lat: -1.0, lon: 33.0, metric: '≈ 68 800 km²', info: 'Plus grand lac d’Afrique.' },
    { id: 'lk-bai', name: 'Lac Baïkal', lat: 53.5, lon: 108.0, metric: '≈ 1 642 m prof.', info: 'Lac le plus profond et plus volumineux en eau douce.' },
    { id: 'lk-tan', name: 'Lac Tanganyika', lat: -6.5, lon: 29.5, metric: '≈ 1 470 m prof.', info: 'Fossé est-africain, très profond.' },
    { id: 'lk-tit', name: 'Lac Titicaca', lat: -15.8, lon: -69.3, metric: '≈ 3 812 m alt.', info: 'Plus haut lac navigable d’Amérique du Sud (Pérou/Bolivie).' }
  ],
  peaks: [
    { id: 'pk-eve', name: 'Everest', lat: 27.988, lon: 86.925, metric: '8 849 m', info: 'Himalaya (Népal / Chine), point culminant terrestre.' },
    { id: 'pk-k2', name: 'K2', lat: 35.882, lon: 76.513, metric: '8 611 m', info: 'Karakoram (Pakistan / Chine).' },
    { id: 'pk-acon', name: 'Aconcagua', lat: -32.653, lon: -70.011, metric: '6 961 m', info: 'Andes (Argentine), plus haut sommet des Amériques.' },
    { id: 'pk-den', name: 'Denali', lat: 63.069, lon: -151.006, metric: '6 190 m', info: 'Alaska (États-Unis), sommet d’Amérique du Nord.' },
    { id: 'pk-kili', name: 'Kilimandjaro', lat: -3.067, lon: 37.356, metric: '5 895 m', info: 'Tanzanie, plus haut sommet d’Afrique.' },
    { id: 'pk-ebr', name: 'Elbrouz', lat: 43.355, lon: 42.439, metric: '5 642 m', info: 'Caucase (Russie), sommet d’Europe.' },
    { id: 'pk-mb', name: 'Mont Blanc', lat: 45.832, lon: 6.865, metric: '4 805–4 808 m', info: 'Alpes (France / Italie).' },
    { id: 'pk-fuji', name: 'Mont Fuji', lat: 35.36, lon: 138.727, metric: '3 776 m', info: 'Volcan emblématique de Honshu (Japon).' }
  ],
  // Repères indicatifs pour pays / capitales / frontières (complétés si besoin par un GeoJSON local)
  anchors: {
    fr: { lat: 46.6, lon: 2.2, capLat: 48.856, capLon: 2.352, borders: ['BE', 'LU', 'DE', 'CH', 'IT', 'MC', 'AD', 'ES'] },
    de: { lat: 51.1, lon: 10.4, capLat: 52.52, capLon: 13.405, borders: ['DK', 'PL', 'CZ', 'AT', 'CH', 'FR', 'LU', 'BE', 'NL'] },
    es: { lat: 40.4, lon: -3.7, capLat: 40.416, capLon: -3.703, borders: ['PT', 'FR', 'AD', 'GB- Gibraltar', 'MA'] },
    it: { lat: 42.5, lon: 12.5, capLat: 41.902, capLon: 12.496, borders: ['FR', 'CH', 'AT', 'SI', 'SM', 'VA'] },
    gb: { lat: 54.0, lon: -2.5, capLat: 51.507, capLon: -0.127, borders: ['IE'] },
    pt: { lat: 39.6, lon: -8.0, capLat: 38.722, capLon: -9.139, borders: ['ES'] },
    ch: { lat: 46.8, lon: 8.2, capLat: 46.948, capLon: 7.447, borders: ['DE', 'FR', 'IT', 'AT', 'LI'] },
    be: { lat: 50.5, lon: 4.5, capLat: 50.85, capLon: 4.35, borders: ['NL', 'DE', 'LU', 'FR'] },
    nl: { lat: 52.2, lon: 5.3, capLat: 52.367, capLon: 4.904, borders: ['DE', 'BE'] },
    pl: { lat: 52.0, lon: 19.1, capLat: 52.229, capLon: 21.012, borders: ['DE', 'CZ', 'SK', 'UA', 'BY', 'LT', 'RU'] },
    ua: { lat: 49.0, lon: 31.4, capLat: 50.45, capLon: 30.523, borders: ['PL', 'SK', 'HU', 'RO', 'MD', 'BY', 'RU'] },
    se: { lat: 62.0, lon: 15.0, capLat: 59.329, capLon: 18.068, borders: ['NO', 'FI'] },
    no: { lat: 61.5, lon: 8.5, capLat: 59.913, capLon: 10.752, borders: ['SE', 'FI', 'RU'] },
    fi: { lat: 64.0, lon: 26.0, capLat: 60.169, capLon: 24.938, borders: ['NO', 'SE', 'RU'] },
    gr: { lat: 39.0, lon: 22.0, capLat: 37.983, capLon: 23.727, borders: ['AL', 'MK', 'BG', 'TR'] },
    tr: { lat: 39.0, lon: 35.0, capLat: 39.933, capLon: 32.859, borders: ['GR', 'BG', 'GE', 'AM', 'AZ', 'IR', 'IQ', 'SY'] },
    ru: { lat: 61.5, lon: 95.0, capLat: 55.755, capLon: 37.617, borders: ['NO', 'FI', 'EE', 'LV', 'LT', 'PL', 'BY', 'UA', 'GE', 'AZ', 'KZ', 'CN', 'MN', 'KP'] },
    ma: { lat: 31.8, lon: -7.0, capLat: 34.02, capLon: -6.841, borders: ['DZ', 'EH'] },
    dz: { lat: 28.0, lon: 2.6, capLat: 36.753, capLon: 3.058, borders: ['MA', 'TN', 'LY', 'MR', 'ML', 'NE'] },
    eg: { lat: 26.8, lon: 30.8, capLat: 30.044, capLon: 31.235, borders: ['LY', 'SD', 'IL', 'PS'] },
    za: { lat: -30.5, lon: 25.0, capLat: -25.747, capLon: 28.229, borders: ['NA', 'BW', 'ZW', 'MZ', 'SZ', 'LS'] },
    ng: { lat: 9.0, lon: 8.0, capLat: 9.076, capLon: 7.398, borders: ['BJ', 'NE', 'TD', 'CM'] },
    ke: { lat: 0.4, lon: 37.9, capLat: -1.292, capLon: 36.821, borders: ['ET', 'SO', 'SS', 'UG', 'TZ'] },
    us: { lat: 39.8, lon: -98.5, capLat: 38.907, capLon: -77.036, borders: ['CA', 'MX'] },
    ca: { lat: 56.1, lon: -106.3, capLat: 45.421, capLon: -75.697, borders: ['US'] },
    mx: { lat: 23.6, lon: -102.5, capLat: 19.432, capLon: -99.133, borders: ['US', 'GT', 'BZ'] },
    br: { lat: -14.2, lon: -51.9, capLat: -15.794, capLon: -47.882, borders: ['GF', 'SR', 'GY', 'VE', 'CO', 'PE', 'BO', 'PY', 'AR', 'UY'] },
    ar: { lat: -38.4, lon: -63.6, capLat: -34.603, capLon: -58.381, borders: ['CL', 'BO', 'PY', 'BR', 'UY'] },
    cl: { lat: -35.6, lon: -71.5, capLat: -33.448, capLon: -70.669, borders: ['PE', 'BO', 'AR'] },
    jp: { lat: 36.2, lon: 138.2, capLat: 35.676, capLon: 139.65, borders: [] },
    cn: { lat: 35.8, lon: 104.1, capLat: 39.904, capLon: 116.407, borders: ['MN', 'RU', 'KP', 'VN', 'LA', 'MM', 'IN', 'BT', 'NP', 'PK', 'AF', 'TJ', 'KG', 'KZ'] },
    in: { lat: 20.5, lon: 78.9, capLat: 28.613, capLon: 77.209, borders: ['PK', 'CN', 'NP', 'BT', 'BD', 'MM'] },
    au: { lat: -25.2, lon: 133.7, capLat: -35.28, capLon: 149.13, borders: [] },
    nz: { lat: -41.0, lon: 174.0, capLat: -41.286, capLon: 174.776, borders: [] }
  }
};
