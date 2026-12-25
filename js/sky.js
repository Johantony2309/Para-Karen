/* ============================================================
   sky.js · "El cielo cuando comenzó nuestra historia"
   ------------------------------------------------------------
   · Catálogo estelar real: 420 estrellas brillantes y estrellas
     de las líneas de constelación. Coordenadas J2000 tomadas de
     HYG Database v4.1 (derivada de Hipparcos / Yale BSC).
     Líneas de constelación: Stellarium (skyculture "western").
   · Posiciones calculadas con astronomía real:
     GMST → Tiempo Sidéreo Local → coordenadas horizontales
     (acimut / altitud) para la latitud y longitud configuradas.
   · La Vía Láctea, las estrellas de fondo, las estelas luminosas,
     las líneas de constelación y el horizonte son una
     representación artística construida sobre esas posiciones.
   ============================================================ */
(function () {
  'use strict';

  /* ===== CATÁLOGO ESTELAR (HYG v4.1 / Hipparcos) ===== */
const STARS=[
["9487",30.5118,2.764,3.82,0.02,"Alrescha"],
["45688",139.711,36.803,3.82,0.07],
["21393",68.8877,-30.562,3.81,0.96,"Theemin"],
["51232",156.9697,-58.739,3.81,0.32],
["76952",235.6857,26.296,3.81,0.02],
["116584",354.3908,46.458,3.81,0.98],
["14879",48.0187,-28.988,3.8,0.54,"Dalim"],
["37229",114.7078,-26.804,3.8,-0.16],
["76276",233.7006,10.539,3.8,0.27],
["94779",289.2756,53.368,3.8,0.95],
["99675",303.4079,46.741,3.8,1.27],
["14668",47.3739,44.858,3.79,0.98,"Misam"],
["53229",163.3279,34.215,3.79,1.04,"Praecipua"],
["34481",107.1868,-70.499,3.78,1.01],
["36046",111.4317,27.798,3.78,1.02],
["48319",147.748,59.039,3.78,0.29],
["53253",163.3734,-58.853,3.78,0.94],
["71795",220.2873,13.728,3.78,0.04],
["102618",311.919,-9.496,3.78,0,"Albali"],
["13268",42.6742,55.895,3.77,1.69,"Miram"],
["17529",56.2985,42.579,3.77,0.42],
["20455",65.7337,17.543,3.77,0.98,"Secunda Hyadum"],
["26549",84.6865,-2.6,3.77,-0.19],
["41312",126.4343,-66.137,3.77,1.13],
["42570",130.1565,-46.649,3.77,0.67],
["82363",252.4464,-59.041,3.77,1.56],
["101958",309.9095,15.912,3.77,-0.06,"Sualocin"],
["105881",321.6668,-22.411,3.77,1],
["109176",331.7527,25.345,3.77,0.43],
["26069",83.4063,-62.49,3.76,0.64],
["27654",87.8304,-20.879,3.76,0.98],
["30867",97.2045,-7.033,3.76,-0.11],
["93683",286.1707,-21.741,3.76,1.01],
["95853",292.4265,51.73,3.76,0.15],
["111169",337.8227,50.282,3.76,0.03],
["44511",136.0387,-47.098,3.75,1.17],
["87108",266.9732,2.707,3.75,0.04],
["8645",27.8651,-10.335,3.74,1.14,"Baten Kaitos"],
["80170",245.4801,19.153,3.74,0.3],
["104887",318.6978,38.045,3.74,0.39],
["16083",51.7923,9.733,3.73,-0.08],
["72220",221.5622,1.893,3.73,-0.01],
["87585",268.382,56.873,3.73,1.18,"Grumium"],
["107089",325.3688,-77.39,3.73,1.01],
["112961",343.1536,-7.58,3.73,1.63],
["16537",53.2327,-9.458,3.72,0.88,"Ran"],
["17499",56.2189,24.113,3.72,-0.1,"Electra"],
["28358",89.8817,54.285,3.72,1.01],
["104060",316.2328,43.928,3.72,1.61],
["22797",73.5629,2.441,3.71,-0.18],
["28103",89.1012,-14.168,3.71,0.34],
["38414",118.0543,-40.576,3.71,1.01],
["77622",237.704,4.478,3.71,0.15],
["88771",271.8374,9.564,3.71,0.16],
["98036",298.8283,6.407,3.71,0.85,"Alshain"],
["15474",49.8792,-21.758,3.7,1.61],
["87933",269.4412,29.248,3.7,0.94],
["114971",349.2914,3.282,3.7,0.92],
["2920",9.2428,53.897,3.69,-0.2,"Fulu"],
["9007",28.9885,-51.609,3.69,0.84],
["23453",75.6195,41.076,3.69,1.15,"Saclateni"],
["47854",146.3118,-62.508,3.69,1.01],
["57399",176.5127,47.779,3.69,1.18,"Taiyangshou"],
["106985",325.0227,-16.662,3.69,0.32,"Nashira"],
["22549",72.8015,5.605,3.68,-0.16],
["42828",130.8981,-33.186,3.68,-0.18],
["97365",296.8469,18.534,3.68,1.31],
["114341",347.3616,-21.172,3.68,1.2],
["68756",211.0975,64.376,3.67,-0.05,"Thuban"],
["103227",313.7025,-58.454,3.67,1.25],
["75695",231.9573,29.106,3.66,0.32,"Nusakan"],
["76600",234.6641,-29.778,3.66,-0.18],
["20205",64.9483,15.628,3.65,0.98,"Prima Hyadum"],
["46733",142.8818,63.062,3.65,0.36],
["77233",236.5469,15.422,3.65,0.07],
["88714",271.6578,-50.091,3.65,-0.1],
["110960",337.208,-0.02,3.65,0.41],
["101769",309.3872,14.595,3.64,0.42,"Rotanev"],
["57363",176.4021,-66.729,3.63,0.16],
["7097",22.8709,15.346,3.62,0.97,"Alpherg"],
["17847",57.2906,24.053,3.62,-0.07,"Atlas"],
["37819",116.3137,-37.969,3.62,1.71],
["82729",253.646,-42.361,3.62,1.39],
["113726",345.4803,42.326,3.62,-0.1],
["13209",42.4959,27.261,3.61,-0.1,"Bharani"],
["15900",51.2033,9.029,3.61,0.89],
["49841",152.647,-12.354,3.61,1.01],
["63613",195.5664,-71.549,3.61,1.19],
["86929",266.4333,-64.724,3.61,1.16],
["6537",21.0058,-8.183,3.6,1.06],
["33018",103.1972,33.961,3.6,0.1],
["42536",130.0733,-52.922,3.6,-0.17],
["46651",142.6751,-40.467,3.6,0.37],
["76470",234.256,-28.135,3.6,1.36],
["85727",262.7748,-60.684,3.6,-0.1],
["7607",24.4981,48.628,3.59,1.27,"Nembus"],
["24674",79.4016,-6.844,3.59,-0.12],
["27072",86.1159,-22.448,3.59,0.48],
["57757",177.6738,1.765,3.59,0.52,"Zavijava"],
["60260",185.3405,-60.401,3.59,1.39,"Ginan"],
["35350",109.5232,16.54,3.58,0.11],
["100064",304.5136,-12.545,3.58,0.88,"Algedi"],
["37740",116.1119,24.398,3.57,0.93],
["44471",135.9064,47.157,3.57,0.01,"Alkaphrah"],
["71053",217.9575,30.371,3.57,1.3],
["75177",230.4516,-36.261,3.57,1.53],
["1562",4.857,-8.824,3.56,1.21],
["10602",34.1273,-51.512,3.56,-0.12],
["55282",169.8352,-14.779,3.56,1.11],
["82545",253.0839,-38.018,3.56,-0.21,"Pipirima"],
["20042",64.4736,-33.798,3.55,-0.11],
["27288",86.7389,-14.822,3.55,0.1],
["69996",214.8509,-46.058,3.55,-0.18],
["89937",275.261,72.733,3.55,0.49],
["99240",302.1774,-66.182,3.55,0.75],
["56343",173.2506,-31.858,3.54,0.95],
["77516",237.405,-3.43,3.54,-0.04],
["86263",264.3967,-15.399,3.54,0.26],
["20889",67.1541,19.18,3.53,1.01,"Ain"],
["40526",124.1288,9.186,3.53,1.48,"Tarf"],
["17378",55.8121,-9.763,3.52,0.92,"Rana"],
["47508",145.2876,9.892,3.52,0.52,"Subra"],
["48774",149.2156,-54.568,3.52,-0.07],
["92420",282.52,33.363,3.52,0,"Sheliak"],
["93085",284.4325,-21.107,3.52,1.15],
["109427",332.5499,6.198,3.52,0.09,"Biham"],
["",190.4126,-1.449,3.52,0.6],
["98337",299.6893,19.492,3.51,1.57],
["112748",342.5008,24.602,3.51,0.93,"Sadalbari"],
["32759",102.4602,-32.508,3.5,-0.12],
["35550",110.0307,21.982,3.5,0.37,"Wasat"],
["112724",342.4203,66.2,3.5,1.05],
["8102",26.0172,-15.937,3.49,0.73],
["33856",105.4298,-27.935,3.49,1.73,"Nganurganity"],
["55219",169.6197,33.094,3.49,1.4,"Alula Borealis"],
["73555",225.4865,40.391,3.49,0.96,"Nekkar"],
["90422",276.7434,-45.968,3.49,-0.18],
["112623",342.1386,-51.317,3.49,0.08],
["49583",151.8331,16.763,3.48,-0.03],
["81833",250.724,38.922,3.48,0.92],
["12706",40.8252,3.236,3.47,0.09,"Kaffaljidhma"],
["67472",207.4041,-42.474,3.47,-0.17],
["3821",12.2739,57.815,3.46,0.59,"Achird"],
["5364",17.1475,-10.182,3.46,1.16],
["38827",119.1947,-52.982,3.46,-0.18],
["74666",228.8756,33.315,3.46,0.96],
["50372",154.2743,42.914,3.45,0.03,"Tania Borealis"],
["45080",137.7421,-58.967,3.43,-0.19],
["50335",154.1726,23.417,3.43,0.31,"Adhafera"],
["93805",286.5623,-4.883,3.43,-0.1],
["8796",28.2704,29.579,3.42,0.49,"Mothallah"],
["78384",240.0305,-38.397,3.42,-0.21],
["86974",266.6148,27.721,3.42,0.75],
["102395",311.2397,-66.203,3.42,0.16],
["6867",22.0914,-43.318,3.41,1.54],
["18724",60.1701,12.49,3.41,-0.1],
["67464",207.3762,-41.688,3.41,-0.23],
["74395",228.0714,-52.099,3.41,0.92],
["102422",311.3222,61.839,3.41,0.91],
["112029",340.3655,10.831,3.41,-0.09,"Homam"],
["20894",67.1656,15.871,3.4,0.18,"Chamukuy"],
["",257.5917,-15.727,3.4,0.6],
["26207",83.7845,9.934,3.39,-0.16,"Meissa"],
["50371",154.2708,-61.332,3.39,1.54],
["63090",193.9009,3.397,3.39,1.57,"Minelauva"],
["109492",332.7136,58.201,3.39,1.56],
["43109",131.6938,6.419,3.38,0.69,"Ashlesha"],
["66249",203.6733,-0.596,3.38,0.11,"Heze"],
["75264",230.6703,-44.69,3.37,-0.19],
["95501",291.3746,3.115,3.36,0.32],
["8886",28.5988,63.67,3.35,-0.15,"Segin"],
["25281",81.1192,-2.397,3.35,-0.24],
["32362",101.3224,12.896,3.35,0.44,"Alzirr"],
["41704",127.5665,60.718,3.35,0.86,"Muscida"],
["38170",117.3236,-24.86,3.34,1.22,"Azmidi"],
["19780",63.6061,-62.474,3.33,0.92],
["54879",168.56,15.43,3.33,-0,"Chertan"],
["5165",16.5211,-46.718,3.32,0.89],
["14354",46.294,38.84,3.32,1.53],
["59774",183.8563,57.033,3.32,0.08,"Megrez"],
["84143",258.0383,-43.239,3.32,0.44],
["88048",269.7566,-9.774,3.32,0.99],
["93864",286.7351,-27.67,3.32,1.17],
["29655",93.7194,22.507,3.31,1.6,"Propus"],
["85267",261.3486,-56.378,3.31,-0.15],
["21281",68.499,-55.045,3.3,-0.08],
["51576",158.0061,-61.685,3.3,-0.09],
["24305",78.2329,-16.205,3.29,-0.11],
["50099",153.4344,-70.038,3.29,-0.07],
["75458",231.2324,58.966,3.29,1.17,"Edasich"],
["3092",9.8319,30.861,3.27,1.27],
["84970",260.5024,-25,3.27,-0.19],
["113136",343.6626,-15.821,3.27,0.07,"Skat"],
["17678",56.8094,-74.239,3.26,1.59],
["36377",112.3077,-43.301,3.25,1.51],
["68895",211.5929,-26.682,3.25,1.09],
["73714",226.0176,-25.282,3.25,1.67,"Brachium"],
["93194",284.7359,32.69,3.25,-0.05,"Sulafat"],
["32607",102.0479,-61.941,3.24,0.23],
["99473",302.8262,-0.821,3.24,-0.07],
["79882",244.5804,-4.693,3.23,0.97,"Yed Posterior"],
["89962",275.3275,-2.899,3.23,0.94],
["106032",322.1649,70.561,3.23,-0.2,"Alfirk"],
["75141",230.343,-40.648,3.22,-0.23],
["104732",318.2341,30.227,3.21,0.99],
["116727",354.8373,77.632,3.21,1.03,"Errai"],
["22449",72.46,6.961,3.19,0.48,"Tabit"],
["23685",76.3653,-22.371,3.19,1.46],
["83000",254.4171,9.375,3.19,1.16],
["87261",267.4645,-37.043,3.19,1.19,"Fuyue"],
["23767",76.6287,41.234,3.18,-0.15,"Haedus"],
["71908",220.6274,-64.975,3.18,0.26],
["31685",99.4403,-43.196,3.17,-0.1],
["46853",143.2157,51.677,3.17,0.47],
["83895",257.1967,65.715,3.17,-0.12,"Aldhibah"],
["92041",281.4141,-26.991,3.17,-0.11],
["46701",142.8056,-57.034,3.16,1.54],
["84380",258.7618,36.809,3.16,1.44],
["45860",140.2639,34.393,3.14,1.55],
["73334",224.7904,-42.104,3.13,-0.21],
["27628",87.7399,-35.768,3.12,1.15,"Wazn"],
["44127",134.8024,48.042,3.12,0.22,"Talitha"],
["83081",254.6551,-55.99,3.12,1.55],
["84379",258.758,24.839,3.12,0.08,"Sarin"],
["43813",133.8485,5.946,3.11,0.98],
["52943",162.4062,-16.194,3.11,1.23],
["56561",173.9454,-63.02,3.11,-0.04],
["101772",309.3917,-47.292,3.11,1],
["89642",274.4069,-36.762,3.1,1.58],
["94376",288.1384,67.662,3.07,0.99,"Altais"],
["32246",100.983,25.131,3.06,1.38,"Mebsuta"],
["50801",155.5823,41.5,3.06,1.6,"Tania Australis"],
["95947",292.6803,27.96,3.05,1.09,"Albireo"],
["100345",305.2528,-14.781,3.05,0.79,"Dabih"],
["62322",191.5702,-68.108,3.04,-0.18],
["71075",218.0195,38.308,3.04,0.19,"Seginus"],
["23416",75.4922,43.823,3.03,0.54,"Almaaz"],
["30122",95.0783,-30.063,3.02,-0.16,"Furud"],
["33977",105.7561,-23.833,3.02,-0.08],
["59316",182.5312,-22.62,3.02,1.33],
["17358",55.7312,47.788,3.01,-0.12],
["10064",32.3859,34.987,3,0.14],
["54539",167.4159,44.498,3,1.14],
["75097",230.1822,71.834,3,0.06,"Pherkad"],
["82514",252.9676,-38.047,3,-0.2,"Xamidimura"],
["108085",328.4821,-37.365,3,-0.08,"Aldhanab"],
["64962",199.7304,-23.172,2.99,0.92],
["87073",266.8962,-40.127,2.99,0.51],
["93747",286.3525,13.863,2.99,0.01,"Okab"],
["88635",271.452,-30.424,2.98,0.98,"Alnasl"],
["18543",59.5074,-13.509,2.97,1.59,"Zaurak"],
["26451",84.4112,21.143,2.97,-0.15,"Tianguan"],
["47908",146.4628,23.774,2.97,0.81,"Ras Elased Austral"],
["109074",331.446,-0.32,2.95,0.97,"Sadalmelik"],
["32768",102.484,-50.615,2.94,1.21],
["60965",187.4661,-16.515,2.94,-0.01,"Algorab"],
["112158",340.7506,30.221,2.93,0.85,"Matar"],
["48002",146.7755,-65.072,2.92,0.27],
["14328",46.1991,53.506,2.91,0.72],
["18532",59.4635,40.01,2.9,-0.2],
["80112",245.2971,-25.593,2.9,0.3,"Alniyat"],
["106278",322.8897,-5.571,2.9,0.83,"Sadalsuud"],
["36188",111.7877,8.289,2.89,-0.1,"Gomeisa"],
["63125",194.0071,38.318,2.89,-0.12,"Cor Caroli"],
["78265",239.713,-26.114,2.89,-0.18,"Fang"],
["13847",44.5653,-40.305,2.88,0.13,"Acamar"],
["94141",287.441,-21.024,2.88,0.38,"Albaldah"],
["30343",95.7401,22.514,2.87,1.62,"Tejat"],
["74946",229.7277,-68.68,2.87,0.01],
["110130",334.6256,-60.26,2.87,1.39],
["9236",29.6918,-61.57,2.86,0.29],
["97165",296.2436,45.131,2.86,-0,"Fawaris"],
["17702",56.8712,24.105,2.85,-0.09,"Alcyone"],
["63608",195.5442,10.959,2.85,0.93,"Vindemiatrix"],
["107556",326.7602,-16.127,2.85,0.18,"Deneb Algedi"],
["",113.6524,31.891,2.85,0.6,"Castor B"],
["18246",58.533,31.884,2.84,0.27],
["85258",261.325,-55.53,2.84,1.48],
["85792",262.9604,-49.876,2.84,-0.14],
["1067",3.309,15.184,2.83,-0.19,"Algenib"],
["39757",121.8861,-24.304,2.83,0.46,"Tureis"],
["77952",238.7862,-63.431,2.83,0.32],
["2021",6.4187,-77.254,2.82,0.62],
["81266",248.9706,-28.216,2.82,-0.21,"Paikauhale"],
["90496",276.9927,-25.422,2.82,1.02,"Kaus Borealis"],
["25606",82.0613,-20.759,2.81,0.81,"Nihal"],
["81693",250.3217,31.603,2.81,0.65],
["76297",233.7852,-41.167,2.8,-0.22],
["59747",183.7864,-58.749,2.79,-0.19,"Imai"],
["85670",262.6082,52.301,2.79,0.95,"Rastaban"],
["23875",76.9624,-5.086,2.78,0.16,"Cursa"],
["80816",247.555,21.49,2.78,0.95,"Kornephoros"],
["84345",258.6619,14.39,2.78,1.16,"Rasalgethi"],
["86742",265.8681,4.567,2.76,1.17,"Cebalrai"],
["26241",83.8583,-5.91,2.75,-0.21,"Hatysa"],
["65109",200.1494,-36.712,2.75,0.07],
["72622",222.7197,-16.042,2.75,0.15,"Zubenelgenubi"],
["52419",160.7392,-64.394,2.74,-0.22],
["61941",190.4152,-1.449,2.74,0.37,"Porrima"],
["79593",243.5864,-3.694,2.73,1.58,"Yed Prior"],
["80331",245.9979,61.514,2.73,0.91,"Athebyne"],
["89931",275.2485,-29.828,2.72,1.38,"Kaus Media"],
["97278",296.5649,10.613,2.72,1.51,"Tarazed"],
["35264",109.2857,-37.097,2.71,1.62],
["85696",262.691,-37.296,2.7,-0.18,"Lesath"],
["23015",74.2484,33.166,2.69,1.49,"Hassaleh"],
["52727",161.6923,-49.42,2.69,0.9],
["61585",189.2961,-69.136,2.69,-0.18],
["67927",208.6712,18.398,2.68,0.58,"Muphrid"],
["73273",224.6331,-43.134,2.68,-0.18],
["6686",21.4532,60.235,2.66,0.16,"Ruchbah"],
["26634",84.9123,-34.074,2.65,-0.12,"Phact"],
["28380",89.9303,37.213,2.65,-0.08,"Mahasim"],
["61359",188.5968,-23.397,2.65,0.89,"Kraz"],
["8903",28.66,20.808,2.64,0.17,"Sheratan"],
["77070",236.067,6.426,2.63,1.17,"Unukalhai"],
["74785",229.2517,-9.383,2.61,-0.07,"Zubeneschamali"],
["93506",285.653,-29.88,2.6,0.06,"Ascella"],
["25985",83.1826,-17.822,2.58,0.21,"Arneb"],
["59196",182.0897,-50.722,2.58,-0.13],
["59803",183.9516,-17.542,2.58,-0.11,"Gienah"],
["54872",168.5271,20.524,2.56,0.13,"Zosma"],
["78820",241.3593,-19.805,2.56,-0.07,"Acrab"],
["68002",208.885,-47.288,2.55,-0.18],
["14135",45.5699,4.09,2.54,1.63,"Menkar"],
["81377",249.2897,-10.567,2.54,0.04],
["113963",346.1902,15.205,2.49,-0,"Markab"],
["102488",311.5527,33.97,2.48,1.02,"Aljanah"],
["45941",140.5284,-55.011,2.47,-0.14,"Markeb"],
["35904",111.0238,-29.303,2.45,-0.08,"Aludra"],
["105199",319.6445,62.586,2.45,0.26,"Alderamin"],
["113881",345.9435,28.083,2.44,1.66,"Scheat"],
["84012",257.5945,-15.725,2.43,0.06,"Sabik"],
["58001",178.4575,53.695,2.41,0.04,"Phecda"],
["2081",6.5708,-42.306,2.4,1.08,"Ankaa"],
["86670",265.622,-39.03,2.39,-0.17],
["107315",326.0465,9.875,2.38,1.52,"Enif"],
["72105",221.2468,27.074,2.35,0.97,"Izar"],
["53910",165.4602,56.382,2.34,0.03,"Merak"],
["71352",218.8768,-42.158,2.33,-0.16],
["71860",220.4823,-47.388,2.3,-0.15],
["66657",204.9719,-53.466,2.29,-0.17],
["78401",240.0834,-22.622,2.29,-0.12,"Dschubba"],
["82396",252.5412,-34.293,2.29,1.14,"Larawag"],
["746",2.2933,59.15,2.28,0.38,"Caph"],
["25930",83.0017,-0.299,2.25,-0.17,"Mintaka"],
["3179",10.1267,56.537,2.24,1.17,"Schedar"],
["87833",269.1516,51.489,2.24,1.52,"Eltanin"],
["44816",136.999,-43.433,2.23,1.67,"Suhail"],
["65378",200.9812,54.925,2.23,0.06,"Mizar"],
["100453",305.5571,40.257,2.23,0.67,"Sadr"],
["76267",233.6719,26.715,2.22,0.03,"Alphecca"],
["39429",120.8961,-40.003,2.21,-0.27,"Naos"],
["45556",139.2726,-59.275,2.21,0.19,"Aspidiske"],
["61932",190.3796,-48.96,2.2,-0.02],
["4427",14.1771,60.717,2.15,-0.05,"Cih"],
["57632",177.2649,14.572,2.14,0.09,"Denebola"],
["9640",30.9748,42.33,2.1,1.37,"Almach"],
["14576",47.0422,40.956,2.09,-0,"Algol"],
["86032",263.7336,12.56,2.08,0.15,"Rasalhague"],
["677",2.0969,29.09,2.07,-0.04,"Alpheratz"],
["5447",17.4329,35.621,2.07,1.58,"Mirach"],
["27366",86.9391,-9.67,2.07,-0.17,"Saiph"],
["72607",222.6766,74.156,2.07,1.47,"Kochab"],
["112122",340.6667,-46.885,2.07,1.61,"Tiaki"],
["68933",211.6709,-36.37,2.06,1.01,"Menkent"],
["92855",283.8163,-26.297,2.05,-0.13,"Nunki"],
["3419",10.8973,-17.987,2.04,1.02,"Diphda"],
["9884",31.7933,23.462,2.01,1.15,"Hamal"],
["50583",154.9931,19.841,2.01,1.13,"Algieba"],
["46390",141.8969,-8.659,1.99,1.44,"Alphard"],
["30324",95.6749,-17.956,1.98,-0.24,"Mirzam"],
["11767",37.9462,89.264,1.97,0.64,"Polaris"],
["100751",306.4119,-56.735,1.94,-0.12,"Peacock"],
["31681",99.4279,16.399,1.93,0,"Alhena"],
["42913",131.1759,-54.709,1.93,0.04,"Alsephina"],
["82273",252.1662,-69.028,1.91,1.45,"Atria"],
["28360",89.8822,44.947,1.9,0.08,"Menkalinan"],
["41037",125.6285,-59.509,1.86,1.2,"Avior"],
["86228",264.3297,-42.998,1.86,0.41,"Sargas"],
["67301",206.8853,49.313,1.85,-0.1,"Alkaid"],
["34444",107.0979,-26.393,1.83,0.67,"Wezen"],
["54061",165.9323,61.751,1.81,1.06,"Dubhe"],
["15863",51.0807,49.861,1.79,0.48,"Mirfak"],
["90185",276.043,-34.385,1.79,-0.03,"Kaus Australis"],
["62956",193.5071,55.96,1.76,-0.02,"Alioth"],
["39953",122.3831,-47.337,1.75,-0.14],
["26727",85.1897,-1.943,1.74,-0.2,"Alnitak"],
["109268",332.0581,-46.961,1.73,-0.07,"Alnair"],
["26311",84.0534,-1.202,1.69,-0.18,"Alnilam"],
["45238",138.3006,-69.717,1.67,0.07,"Miaplacidus"],
["25428",81.573,28.607,1.65,-0.13,"Elnath"],
["25336",81.2828,6.35,1.64,-0.22,"Bellatrix"],
["85927",263.4022,-37.104,1.62,-0.23,"Shaula"],
["61084",187.7914,-57.113,1.59,1.6,"Gacrux"],
["36850",113.6495,31.888,1.58,0.03,"Castor"],
["33579",104.6565,-28.972,1.5,-0.21,"Adhara"],
["49669",152.093,11.967,1.36,-0.09,"Regulus"],
["71681",219.9052,-60.838,1.35,0.9,"Toliman"],
["62434",191.9304,-59.689,1.25,-0.24,"Mimosa"],
["102098",310.358,45.28,1.25,0.09,"Deneb"],
["113368",344.4126,-29.622,1.17,0.14,"Fomalhaut"],
["37826",116.3292,28.026,1.16,0.99,"Pollux"],
["80763",247.3519,-26.432,1.06,1.86,"Antares"],
["65474",201.2982,-11.161,0.98,-0.23,"Spica"],
["",79.1689,46.001,0.96,0.6],
["21421",68.9802,16.509,0.87,1.54,"Aldebaran"],
["60718",186.6497,-63.099,0.77,-0.24,"Acrux"],
["97649",297.6958,8.868,0.76,0.22,"Altair"],
["68702",210.9559,-60.373,0.61,-0.23,"Hadar"],
["7588",24.4283,-57.237,0.45,-0.16,"Achernar"],
["27989",88.7929,7.407,0.45,1.5,"Betelgeuse"],
["37279",114.8255,5.225,0.4,0.43,"Procyon"],
["24436",78.6345,-8.202,0.18,-0.03,"Rigel"],
["24608",79.1723,45.998,0.08,0.8,"Capella"],
["91262",279.2346,38.784,0.03,-0,"Vega"],
["71683",219.9115,-60.834,-0.01,0.71,"Rigil Kentaurus"],
["69673",213.9154,19.182,-0.05,1.24,"Arcturus"],
["30438",95.9879,-52.696,-0.62,0.16,"Canopus"],
["32349",101.2872,-16.716,-1.44,0.01,"Sirius"]
];
const CONSTELLATIONS={"Aql":[54,408,408,302,408,169,169,248,169,149],"And":[360,190,190,361,357,361],"Ara":[75,278,278,222,222,25,25,94,94,184,184,277,277,75],"Lib":[316,296,296,196],"Cet":[132,367,367,106,367,143,143,89,89,37,140,324],"Ari":[84,368,368,314],"Boo":[17,417,417,337,337,145,145,135,135,235,235,104,104,417,417,308],"Cap":[101,233,63,274],"Car":[390,188,188,297,16,3,3,163,163,353,378,418,147,353,418,212,378,352],"Cas":[170,310,310,355,355,346,346,344],"Cen":[416,409,409,341,341,323,141,156,156,365,141,339,339,219,323,354],"Cep":[165,131,131,202,202,330,330,165,131,205,205,202],"Aur":[312,377,377,414,414,60,60,305,391,305,391,312],"Col":[220,311],"CrB":[70,351,351,4],"Crv":[255,320,320,239,239,313,313,255],"Cru":[394,407,399,288],"Cyg":[9,33,33,271,271,350,350,400,350,327,327,204],"Del":[77,26],"Dor":[29,185],"Dra":[42,347,347,289,42,229,113,214,214,300,189,68],"Eri":[410,59,59,107,45,120],"Sge":[66,127],"Gem":[130,100,100,172,230,267,267,183],"CMa":[419,238,238,381,396,133,133,381,396,129,237,396],"UMa":[380,349,349,385,385,179,179,382,382,338,338,333,333,179,333,62,62,242,242,146,242,231,213,103,213,221,15,173,173,73,73,382],"Gru":[388,364,364,137],"Her":[217,139,139,286,286,291,291,38,152,56],"Hya":[225,115],"Hyi":[282,193],"Ind":[227,69],"Lep":[50,111,111,318,318,187,318,30,30,97,97,285,285,207,318,285,207,187],"Leo":[356,176,176,397,397,138,138,369,369,321,321,356,369,148,321,176],"Lup":[151,287,287,203,203,105,203,309,157,340,340,309],"Lyn":[218,1],"Lyr":[123,197],"Mus":[234,78,307,234],"Oph":[359,293,332,293,359,208,208,200,200,325,325,332],"Ori":[387,389,389,345,411,387,387,362,362,413,413,345,345,392,392,162,162,411,392,206,206,64],"Pav":[153,114,114,373],"Peg":[279,326,331,256,331,128,159,125,125,336,360,331,360,279,331,326],"Per":[259,240,240,383,383,258,258,19,383,358,358,178],"CMi":[412,262],"UMi":[243,363],"Phe":[177,154],"Pup":[303,212,212,254,254,194,194,352,352,280],"Sgr":[301,284,228,384,384,249,249,301,301,384,384,317,317,215,215,301,215,284,317,182,182,366,366,215,366,124,124,32],"Sco":[393,335,335,247,247,379,379,180,244,343,343,283,283,403,403,342,403,264,403,322],"Ser":[116,52,52,315,315,8,8,74],"Tau":[406,251,72,21,72,155,155,85,406,118,406,160,160,72,21,80],"Tri":[241,150],"TrA":[376,268,268,281,281,376],"Aqr":[261,253,192,67,18,261],"Vir":[298,404,404,167,167,164,164,273,164,298],"Vel":[386,91,91,375,375,328,328,122,122,306,92,348,348,386]};


  const DEG = Math.PI / 180;
  const R2D = 180 / Math.PI;
  const TAU = Math.PI * 2;
  const DAY_MS = 86400000;
  const SPLIT = 0.84;          // tramo del retroceso dedicado a cambiar los días
  const HOLD_REWIND_MS = 6800; // duración de la pulsación completa
  const TRAIL_LIFE = 900;      // vida de las estelas (ms reales)
  const TRAIL_MAX = 34;
  const TRAIL_MAG = 2.75;

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  // Vibración opcional: solo tras una interacción real del usuario
  function buzz(pattern) {
    try {
      if (!navigator.vibrate) return;
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
      navigator.vibrate(pattern);
    } catch (e) { /* sin vibración */ }
  }
  function smoothstep(a, b, x) {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  }
  function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  /* ================= Fechas y horas locales ================= */
  const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const MONTHS_SHORT = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
  const WEEKDAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

  function localParts(ms, offsetH) {
    const d = new Date(ms + offsetH * 3600000);
    return {
      y: d.getUTCFullYear(), mo: d.getUTCMonth(), d: d.getUTCDate(),
      h: d.getUTCHours(), mi: d.getUTCMinutes(), wd: d.getUTCDay()
    };
  }
  function fmtDate(p) { return p.d + ' de ' + MONTHS[p.mo] + ' de ' + p.y; }
  function fmtTime(p) {
    const suffix = p.h < 12 ? 'a. m.' : 'p. m.';
    const h12 = p.h % 12 === 0 ? 12 : p.h % 12;
    return String(h12).padStart(2, '0') + ':' + String(p.mi).padStart(2, '0') + ' ' + suffix;
  }

  function parseConfig(cfg) {
    const rel = (cfg && cfg.relationship) || {};
    const dmy = String(rel.date || '17/04/2026').split('/').map(Number);
    const hm = String(rel.time || '02:30').split(':').map(Number);
    const off = Number.isFinite(Number(rel.utcOffset)) ? Number(rel.utcOffset) : -5;
    const lat = Number.isFinite(Number(rel.latitude)) ? Number(rel.latitude) : -0.9677;
    const lon = Number.isFinite(Number(rel.longitude)) ? Number(rel.longitude) : -80.7089;
    const y = dmy[2] < 100 ? 2000 + dmy[2] : dmy[2];
    const localEpoch = Date.UTC(y, (dmy[1] || 1) - 1, dmy[0] || 1, hm[0] || 0, hm[1] || 0, 0, 0);
    return {
      targetLocal: localEpoch,
      targetUtc: localEpoch - off * 3600000,
      offsetMs: off * 3600000,
      offsetH: off,
      lat: lat, lon: lon,
      city: rel.city || 'Manta', country: rel.country || 'Ecuador'
    };
  }

  /* ================= Astronomía ================= */
  // Día Juliano a partir de milisegundos UNIX
  function julianDay(ms) { return ms / DAY_MS + 2440587.5; }

  // Tiempo Sidéreo de Greenwich en grados (fórmula IAU 1982, precisa para siglos)
  function gmstDeg(ms) {
    const D = julianDay(ms) - 2451545.0;
    const T = D / 36525;
    let g = 280.46061837 + 360.98564736629 * D + 0.000387933 * T * T - (T * T * T) / 38710000;
    g %= 360;
    if (g < 0) g += 360;
    return g;
  }
  // Tiempo Sidéreo Local (longitud este positiva)
  function lstDeg(ms, lonDeg) {
    let l = gmstDeg(ms) + lonDeg;
    l %= 360;
    if (l < 0) l += 360;
    return l;
  }

  // Matriz que lleva del ecuador celeste (J2000) a la cámara.
  // cam: { az, alt } en grados; focal/cx/cy en píxeles CSS.
  function buildMatrix(lst, latDeg, azDeg, altDeg, focal, cx, cy) {
    const th = lst * DEG, ph = latDeg * DEG, az = azDeg * DEG, al = altDeg * DEG;
    const cth = Math.cos(th), sth = Math.sin(th);
    const cph = Math.cos(ph), sph = Math.sin(ph);
    const caz = Math.cos(az), saz = Math.sin(az);
    const cal = Math.cos(al), sal = Math.sin(al);

    // Vectores (Este, Norte, Cenit) expresados en coordenadas ecuatoriales
    const E = [-sth, cth, 0];
    const N = [-sph * cth, -sph * sth, cph];
    const U = [cph * cth, cph * sth, sph];
    // Base de la cámara en el sistema local (E, N, U)
    const r = [caz, -saz, 0];
    const f = [cal * saz, cal * caz, sal];
    const u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];

    function row(c) {
      return [
        c[0] * E[0] + c[1] * N[0] + c[2] * U[0],
        c[0] * E[1] + c[1] * N[1] + c[2] * U[1],
        c[0] * E[2] + c[1] * N[2] + c[2] * U[2]
      ];
    }
    return { x: row(r), y: row(u), z: row(f), U: U, focal: focal, cx: cx, cy: cy };
  }

  /* ================= Utilidades aleatorias ================= */
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function gauss(rng) {
    let u = 0, v = 0;
    while (u === 0) u = rng();
    while (v === 0) v = rng();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v);
  }

  /* ================= Color estelar a partir de B-V ================= */
  const BV_STOPS = [
    [-0.35, [0.62, 0.73, 1.00]], [0.00, [0.80, 0.87, 1.00]],
    [0.30, [1.00, 0.99, 0.97]], [0.65, [1.00, 0.94, 0.82]],
    [1.00, [1.00, 0.84, 0.62]], [1.45, [1.00, 0.70, 0.45]],
    [2.00, [1.00, 0.58, 0.36]]
  ];
  function bvToRgb(bv) {
    let a = BV_STOPS[0], b = BV_STOPS[BV_STOPS.length - 1];
    for (let i = 0; i < BV_STOPS.length - 1; i++) {
      if (bv >= BV_STOPS[i][0] && bv <= BV_STOPS[i + 1][0]) { a = BV_STOPS[i]; b = BV_STOPS[i + 1]; break; }
    }
    let t = (bv - a[0]) / (b[0] - a[0] || 1);
    t = clamp(t, 0, 1);
    return [
      Math.round(255 * clamp(a[1][0] + (b[1][0] - a[1][0]) * t, 0, 1)),
      Math.round(255 * clamp(a[1][1] + (b[1][1] - a[1][1]) * t, 0, 1)),
      Math.round(255 * clamp(a[1][2] + (b[1][2] - a[1][2]) * t, 0, 1))
    ];
  }

  /* ================= Geometría galáctica ================= */
  const NGP = (function () {
    const ra = 192.85948 * DEG, dec = 27.12825 * DEG;
    return [Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec)];
  })();
  const GC_DIR = (function () {
    const ra = 266.405 * DEG, dec = -28.9362 * DEG;
    return [Math.cos(dec) * Math.cos(ra), Math.cos(dec) * Math.sin(ra), Math.sin(dec)];
  })();
  const GAL_X = (function () {
    const d = GC_DIR[0] * NGP[0] + GC_DIR[1] * NGP[1] + GC_DIR[2] * NGP[2];
    const x = [GC_DIR[0] - d * NGP[0], GC_DIR[1] - d * NGP[1], GC_DIR[2] - d * NGP[2]];
    const n = Math.hypot(x[0], x[1], x[2]);
    return [x[0] / n, x[1] / n, x[2] / n];
  })();
  const GAL_Y = [
    NGP[1] * GAL_X[2] - NGP[2] * GAL_X[1],
    NGP[2] * GAL_X[0] - NGP[0] * GAL_X[2],
    NGP[0] * GAL_X[1] - NGP[1] * GAL_X[0]
  ];
  function galToEq(l, b) {
    const cb = Math.cos(b), sl = Math.sin(l), cl = Math.cos(l), sb = Math.sin(b);
    const a = cb * cl, c = cb * sl;
    return [
      GAL_X[0] * a + GAL_Y[0] * c + NGP[0] * sb,
      GAL_X[1] * a + GAL_Y[1] * c + NGP[1] * sb,
      GAL_X[2] * a + GAL_Y[2] * c + NGP[2] * sb
    ];
  }

  /* ================= Construcción de datos del cielo ================= */
  function buildSkyData() {
    const rng = mulberry32(20260417);
    const catCount = STARS.length;

    const catEq = new Float32Array(catCount * 3);
    const catMag = new Float32Array(catCount);
    const catR = new Float32Array(catCount);
    const catAlpha = new Float32Array(catCount);
    const catCol = new Array(catCount);
    const catName = new Array(catCount);
    const catPhase = new Float32Array(catCount);
    const catSpeed = new Float32Array(catCount);

    for (let i = 0; i < catCount; i++) {
      const s = STARS[i];
      const ra = Number(s[1]) * DEG, dec = Number(s[2]) * DEG;
      const mag = Number(s[3]);
      const cd = Math.cos(dec);
      catEq[i * 3] = cd * Math.cos(ra);
      catEq[i * 3 + 1] = cd * Math.sin(ra);
      catEq[i * 3 + 2] = Math.sin(dec);
      catMag[i] = mag;
      catR[i] = Math.max(0.62, (6.55 - mag) * 0.48);
      catAlpha[i] = clamp(0.98 - (mag + 1.5) * 0.082, 0.34, 1);
      const rgb = bvToRgb(Number(s[4]));
      catCol[i] = rgb[0] + ',' + rgb[1] + ',' + rgb[2];
      catName[i] = s[5] || '';
      catPhase[i] = rng() * TAU;
      catSpeed[i] = 0.7 + rng() * 1.6;
    }

    // Estrellas de fondo (artísticas, para densidad)
    const bgBuckets = [
      { color: '#e6ecff', additive: true, stride: 5, data: [] },
      { color: '#fff3e0', additive: true, stride: 5, data: [] },
      { color: '#c9d4ff', additive: true, stride: 5, data: [] }
    ];
    const BG_COUNT = 620;
    for (let i = 0; i < BG_COUNT; i++) {
      const z = rng() * 2 - 1, phi = rng() * TAU, r = Math.sqrt(Math.max(0, 1 - z * z));
      const b = bgBuckets[Math.floor(rng() * 3)];
      const mag = 5.3 + rng() * 1.9;
      b.data.push(r * Math.cos(phi), r * Math.sin(phi), z,
        0.55 + rng() * 0.75, clamp(0.72 - (mag - 5.3) * 0.26, 0.16, 0.72) * (0.7 + rng() * 0.5));
    }

    // Vía Láctea: puntos concentrados en el plano galáctico con abultamiento central
    const mwWarm = { color: '#ffe2c4', additive: true, stride: 5, data: [] };
    const mwCool = { color: '#8fb4ff', additive: true, stride: 5, data: [] };
    const mwViolet = { color: '#c3a4ff', additive: true, stride: 5, data: [] };
    let placed = 0, guard = 0;
    while (placed < 2600 && guard < 40000) {
      guard++;
      const l = rng() * TAU;
      let lw = l > Math.PI ? l - TAU : l;
      const inBulge = Math.abs(lw) < 1.0;
      const accept = 0.32 + 0.68 * Math.exp(-Math.pow(lw / 1.05, 2));
      if (rng() > accept) continue;
      const wide = rng() < 0.28;
      const b = gauss(rng) * (wide ? 11 : 5.2) * DEG;
      if (Math.abs(b) > 24 * DEG) continue;
      const e = galToEq(l, b);
      const magRand = rng();
      const size = 0.8 + rng() * (inBulge ? 1.7 : 1.0);
      const alpha = (inBulge ? 0.58 : 0.4) * (0.55 + rng() * 0.9) * (wide ? 0.62 : 1);
      const bucket = inBulge ? (magRand < 0.5 ? mwWarm : (magRand < 0.78 ? mwViolet : mwCool))
        : (magRand < 0.16 ? mwWarm : (magRand < 0.5 ? mwViolet : mwCool));
      bucket.data.push(e[0], e[1], e[2], size, alpha);
      placed++;
    }

    // Manchas difusas de la Vía Láctea (sprites de neblina)
    const blobs = [];
    for (let k = -6; k <= 6; k++) {
      const l = k * 0.17 + (rng() - 0.5) * 0.05;
      const b = (rng() - 0.5) * 0.045;
      const e = galToEq(l, b);
      const bulge = Math.abs(l) < 0.32;
      blobs.push({
        x: e[0], y: e[1], z: e[2],
        radiusDeg: bulge ? 9.5 + rng() * 3.5 : 6.5 + rng() * 3.5,
        alpha: bulge ? 0.2 : 0.14,
        warm: bulge || rng() < 0.2,
        violet: !bulge && rng() < 0.55
      });
    }
    blobs.push({ x: galToEq(0, 0)[0], y: galToEq(0, 0)[1], z: galToEq(0, 0)[2], radiusDeg: 15, alpha: 0.13, warm: true });

    // Estelas: estrellas brillantes rastreadas
    const trails = [];
    for (let i = 0; i < catCount; i++) {
      if (catMag[i] <= TRAIL_MAG) {
        trails.push({
          x: catEq[i * 3], y: catEq[i * 3 + 1], z: catEq[i * 3 + 2],
          col: catCol[i], base: catMag[i] < 1.0 ? 0.85 : 0.6, pts: []
        });
      }
    }

    return {
      catCount: catCount, catEq: catEq, catMag: catMag, catR: catR, catAlpha: catAlpha,
      catCol: catCol, catName: catName, catPhase: catPhase, catSpeed: catSpeed,
      buckets: bgBuckets.concat([mwWarm, mwCool, mwViolet]), blobs: blobs, trails: trails
    };
  }

  // Nombres en español para constelaciones y estrellas principales
  const CON_ES = {
    And: 'Andrómeda', Aql: 'Águila', Aqr: 'Acuario', Ara: 'Altar', Ari: 'Aries', Aur: 'Auriga',
    Boo: 'Boyero', Cap: 'Capricornio', Car: 'Quilla', Cas: 'Casiopea', Cen: 'Centauro', Cep: 'Cefeo',
    Cet: 'Cetus', CMa: 'Can Mayor', CMi: 'Can Menor', Col: 'Paloma', CrB: 'Corona Boreal', Crv: 'Cuervo',
    Cru: 'Cruz del Sur', Cyg: 'Cisne', Del: 'Delfín', Dor: 'Dorada', Dra: 'Dragón', Eri: 'Eridano',
    Gem: 'Géminis', Gru: 'Grulla', Her: 'Hércules', Hya: 'Hidra', Hyi: 'Hidra Macho', Ind: 'Indio',
    Lep: 'Liebre', Leo: 'Leo', Lib: 'Libra', Lup: 'Lobo', Lyn: 'Lince', Lyr: 'Lira', Mus: 'Mosca',
    Oph: 'Ofiuco', Ori: 'Orión', Pav: 'Pavo', Peg: 'Pegaso', Per: 'Perseo', Phe: 'Fénix',
    Pup: 'Puppis', Sge: 'Flecha', Sgr: 'Sagitario', Sco: 'Escorpio', Ser: 'Serpiente', Tau: 'Tauro',
    TrA: 'Triángulo Austral', Tri: 'Triángulo', UMa: 'Osa Mayor', UMi: 'Osa Menor', Vel: 'Velas', Vir: 'Virgo'
  };
  const STAR_ES = {
    'Sirius': 'Sirio', 'Canopus': 'Canopo', 'Arcturus': 'Arturo', 'Rigil Kentaurus': 'Rigil Kent',
    'Spica': 'Espiga', 'Regulus': 'Régulo', 'Castor': 'Cástor', 'Pollux': 'Pólux', 'Procyon': 'Proción',
    'Denebola': 'Denébola', 'Aldebaran': 'Aldebarán'
  };

  /* ================= Proyección y dibujo ================= */
  // Proyecta un vector unitario ecuatorial con la matriz de cámara.
  function projectDir(M, x, y, z, out) {
    const cz = M.z[0] * x + M.z[1] * y + M.z[2] * z;
    if (cz < 0.12) return false;
    const alt = M.U[0] * x + M.U[1] * y + M.U[2] * z;
    if (alt < -0.015) return false;
    out[0] = M.cx + (M.x[0] * x + M.x[1] * y + M.x[2] * z) / cz * M.focal;
    out[1] = M.cy - (M.y[0] * x + M.y[1] * y + M.y[2] * z) / cz * M.focal;
    return true;
  }

  function makeGlowSprite(rgb) {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, 'rgba(' + rgb + ',0.95)');
    grd.addColorStop(0.32, 'rgba(' + rgb + ',0.42)');
    grd.addColorStop(0.68, 'rgba(' + rgb + ',0.12)');
    grd.addColorStop(1, 'rgba(' + rgb + ',0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    return c;
  }

  function drawBackground(ctx, view, alt) {
    const W = view.W, H = view.H, focal = view.focal, cy = view.cy, cx = view.cx;
    const hy = cy + focal * Math.tan(alt * DEG); // y del horizonte en el centro de la vista
    const bottom = Math.max(H * 0.55, Math.min(H * 1.08, hy));
    const g = ctx.createLinearGradient(0, 0, 0, bottom);
    g.addColorStop(0, '#01020a');
    g.addColorStop(0.34, '#050817');
    g.addColorStop(0.66, '#0a0d29');
    g.addColorStop(0.88, '#17133f');
    g.addColorStop(1, '#2a1f52');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Halo violáceo sobre el horizonte
    const gy = Math.max(H * 0.4, Math.min(H * 1.3, hy));
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.translate(cx, gy);
    ctx.scale(1, 0.34);
    const rad = Math.max(W * 0.95, 560);
    const hg = ctx.createRadialGradient(0, 0, 0, 0, 0, rad);
    hg.addColorStop(0, 'rgba(120,82,190,0.4)');
    hg.addColorStop(0.42, 'rgba(66,52,150,0.17)');
    hg.addColorStop(1, 'rgba(10,10,40,0)');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.arc(0, 0, rad, 0, TAU);
    ctx.fill();
    ctx.restore();

    // Bruma rosada muy tenue pegada al horizonte
    const h2 = ctx.createLinearGradient(0, gy - 90, 0, gy + 40);
    h2.addColorStop(0, 'rgba(255,150,175,0)');
    h2.addColorStop(0.72, 'rgba(255,150,175,0.055)');
    h2.addColorStop(1, 'rgba(255,150,175,0)');
    ctx.fillStyle = h2;
    ctx.fillRect(0, gy - 90, W, 130);
  }

  function drawBlobs(ctx, data, sprites, M, view) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < data.blobs.length; i++) {
      const b = data.blobs[i];
      const z = M.z[0] * b.x + M.z[1] * b.y + M.z[2] * b.z;
      if (z < 0.15) continue;
      const alt = M.U[0] * b.x + M.U[1] * b.y + M.U[2] * b.z;
      if (alt < -0.08) continue;
      const x = M.cx + (M.x[0] * b.x + M.x[1] * b.y + M.x[2] * b.z) / z * M.focal;
      const y = M.cy - (M.y[0] * b.x + M.y[1] * b.y + M.y[2] * b.z) / z * M.focal;
      const R = Math.tan(b.radiusDeg * DEG) * M.focal * 1.2;
      if (x < -R || x > view.W + R || y < -R || y > view.H + R) continue;
      ctx.globalAlpha = b.alpha;
      ctx.drawImage(b.warm ? sprites.warm : (b.violet ? sprites.violet : sprites.cool), x - R, y - R, R * 2, R * 2);
    }
    ctx.restore();
  }

  function drawBuckets(ctx, data, M, view, t) {
    const W = view.W, H = view.H, o = [0, 0];
    for (let bi = 0; bi < data.buckets.length; bi++) {
      const b = data.buckets[bi], d = b.data;
      if (!d.length) continue;
      ctx.globalCompositeOperation = b.additive ? 'lighter' : 'source-over';
      ctx.fillStyle = b.color;
      for (let i = 0; i < d.length; i += 5) {
        if (!projectDir(M, d[i], d[i + 1], d[i + 2], o)) continue;
        if (o[0] < -5 || o[0] > W + 5 || o[1] < -5 || o[1] > H + 5) continue;
        const sz = d[i + 3];
        ctx.globalAlpha = Math.min(1, d[i + 4] * (0.98 + 0.2 * Math.sin(t * 0.0012 + i * 0.37)));
        ctx.fillRect(o[0] - sz * 0.5, o[1] - sz * 0.5, sz, sz);
      }
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  function drawCatalog(ctx, data, M, view, t) {
    const W2 = view.W + 14, H2 = view.H + 14, o = [0, 0];
    const scale = view.isMobile ? 0.84 : 1;
    const n = data.catCount;

    // 1) Halos de las estrellas más brillantes (mezcla aditiva)
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) {
      const mag = data.catMag[i];
      if (mag > 2.55) continue;
      if (!projectDir(M, data.catEq[i * 3], data.catEq[i * 3 + 1], data.catEq[i * 3 + 2], o)) continue;
      if (o[0] < -18 || o[0] > W2 + 4 || o[1] < -18 || o[1] > H2 + 4) continue;
      const tw = 1 + (mag < 1.8 ? 0.10 : 0.06) * Math.sin(t * 0.001 * data.catSpeed[i] + data.catPhase[i]);
      const r = data.catR[i] * scale * tw;
      const col = data.catCol[i];
      // Tres halos superpuestos: profundidad y brillo (mezcla aditiva)
      ctx.fillStyle = 'rgba(' + col + ',0.07)';
      ctx.beginPath(); ctx.arc(o[0], o[1], r * 6.6, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(' + col + ',0.14)';
      ctx.beginPath(); ctx.arc(o[0], o[1], r * 3.4, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(' + col + ',0.3)';
      ctx.beginPath(); ctx.arc(o[0], o[1], r * 1.7, 0, TAU); ctx.fill();
      // Destello en cruz muy tenue solo en las más brillantes
      if (mag < 1.1) {
        const a = (0.3 * (1 - mag / 1.1)).toFixed(3);
        ctx.strokeStyle = 'rgba(' + col + ',' + a + ')';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(o[0] - r * 5, o[1]); ctx.lineTo(o[0] + r * 5, o[1]);
        ctx.moveTo(o[0], o[1] - r * 5); ctx.lineTo(o[0], o[1] + r * 5);
        ctx.stroke();
      }
    }

    // 2) Núcleos de todas las estrellas del catálogo
    ctx.globalCompositeOperation = 'source-over';
    for (let i = 0; i < n; i++) {
      if (!projectDir(M, data.catEq[i * 3], data.catEq[i * 3 + 1], data.catEq[i * 3 + 2], o)) continue;
      if (o[0] < -6 || o[0] > W2 - 6 || o[1] < -6 || o[1] > H2 - 6) continue;
      const mag = data.catMag[i];
      const amp = mag < 1.2 ? 0.12 : 0.2;
      const tw = 1 + amp * Math.sin(t * 0.001 * data.catSpeed[i] + data.catPhase[i]);
      const r = data.catR[i] * scale * (0.94 + (tw - 1) * 0.5);
      const alpha = clamp(data.catAlpha[i] * tw * 1.12, 0, 1);
      ctx.fillStyle = 'rgba(' + data.catCol[i] + ',' + alpha.toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(o[0], o[1], r, 0, TAU); ctx.fill();
      // punto blanco incandescente en las más brillantes
      if (mag < 0.6) {
        ctx.fillStyle = 'rgba(255,255,255,' + (alpha * 0.85).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(o[0], o[1], r * 0.5, 0, TAU); ctx.fill();
      }
    }
  }

  function drawTrails(ctx, data, M, view, now, moving) {
    const W = view.W, H = view.H, o = [0, 0];
    let any = false;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    for (let k = 0; k < data.trails.length; k++) {
      const tr = data.trails[k], pts = tr.pts;
      if (moving) {
        pts.push({ x: tr.x, y: tr.y, z: tr.z, t: now });
        if (pts.length > TRAIL_MAX) pts.shift();
      }
      while (pts.length && now - pts[0].t > TRAIL_LIFE) pts.shift();
      if (pts.length < 2) continue;

      const runs = [];
      let run = [];
      for (let j = 0; j < pts.length; j++) {
        const p = pts[j];
        const ok = projectDir(M, p.x, p.y, p.z, o) && o[0] > -80 && o[0] < W + 80 && o[1] > -80 && o[1] < H + 80;
        if (ok) { run.push(o[0], o[1]); }
        else if (run.length) { if (run.length >= 4) runs.push(run); run = []; }
      }
      if (run.length >= 4) runs.push(run);
      if (!runs.length) continue;
      any = true;

      for (let ri = 0; ri < runs.length; ri++) {
        const r = runs[ri];
        const count = r.length / 2;
        const cuts = count > 6 ? [0, Math.floor(count / 3), Math.floor((2 * count) / 3), count - 1] : [0, count - 1];
        const chunks = cuts.length - 1;
        for (let pass = 0; pass < 2; pass++) {
          for (let ci = 0; ci < chunks; ci++) {
            const s = cuts[ci], e = cuts[ci + 1];
            const wgt = chunks === 1 ? 1 : 0.36 + 0.64 * (ci / (chunks - 1));
            ctx.beginPath();
            ctx.moveTo(r[s * 2], r[s * 2 + 1]);
            for (let q = s + 1; q <= e; q++) ctx.lineTo(r[q * 2], r[q * 2 + 1]);
            if (pass === 0) {
              ctx.lineWidth = 3.2 + wgt * 3;
              ctx.strokeStyle = 'rgba(' + tr.col + ',' + (tr.base * wgt * 0.2).toFixed(3) + ')';
            } else {
              ctx.lineWidth = 1.1 + wgt * 1.3;
              ctx.strokeStyle = 'rgba(' + tr.col + ',' + (tr.base * wgt * 0.8).toFixed(3) + ')';
            }
            ctx.stroke();
          }
        }
      }
    }
    ctx.restore();
    return any;
  }

  /* ---- Estrellas fugaces decorativas (retroceso y desenlace) ---- */
  const METEOR_MAX = 6;
  const meteors = [];
  let meteorLast = 0;
  let meteorPrevTs = 0;

  function spawnMeteor(view, now) {
    const W = view.W, H = view.H;
    const sx = (Math.random() < 0.5 ? -1 : 1) * (0.55 + Math.random() * 0.55);
    const sy = 0.7 + Math.random() * 0.55;
    const n = Math.hypot(sx, sy) || 1;
    const speed = 0.5 + Math.random() * 0.45;
    meteors.push({
      x: Math.random() * W * 1.05 - W * 0.02,
      y: -H * 0.08 + Math.random() * H * 0.42,
      dx: (sx / n) * speed,
      dy: (sy / n) * speed,
      len: 70 + Math.random() * (W * 0.14),
      born: now,
      life: 1100 + Math.random() * 700,
      col: Math.random() < 0.38 ? '176,206,255' : '255,236,214'
    });
  }

  function drawMeteors(ctx, view, now, intensity) {
    const dt = meteorPrevTs ? Math.min(64, now - meteorPrevTs) : 16;
    meteorPrevTs = now;
    if (intensity > 0.03 && meteors.length < METEOR_MAX && now - meteorLast > 150) {
      if (Math.random() < intensity * (view.isMobile ? 0.05 : 0.08)) {
        spawnMeteor(view, now);
        meteorLast = now;
      }
    }
    if (!meteors.length) return;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      const age = now - m.born;
      if (age > m.life) { meteors.splice(i, 1); continue; }
      m.x += m.dx * dt;
      m.y += m.dy * dt;
      const k = age / m.life;
      const fade = k < 0.18 ? k / 0.18 : 1 - (k - 0.18) / 0.82;
      const a = clamp(fade, 0, 1) * clamp(intensity, 0, 1);
      if (a <= 0.02) continue;
      const tx = m.x - m.dx * m.len, ty = m.y - m.dy * m.len;
      const g = ctx.createLinearGradient(tx, ty, m.x, m.y);
      g.addColorStop(0, 'rgba(' + m.col + ',0)');
      g.addColorStop(0.6, 'rgba(' + m.col + ',' + (a * 0.3).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(255,255,255,' + (a * 0.85).toFixed(3) + ')');
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(m.x, m.y);
      ctx.stroke();
      const rg = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, 10);
      rg.addColorStop(0, 'rgba(255,255,255,' + (a * 0.8).toFixed(3) + ')');
      rg.addColorStop(1, 'rgba(255,220,190,0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(m.x, m.y, 10, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }

  /* ---- Evita que las etiquetas caigan sobre los textos de la interfaz ---- */
  function inUiZone(view, x, y) {
    const z = view.uiZones;
    if (!z || !z.length) return false;
    for (let i = 0; i < z.length; i++) {
      const r = z[i];
      if (x > r.x0 && x < r.x1 && y > r.y0 && y < r.y1) return true;
    }
    return false;
  }

  function drawConstellations(ctx, data, M, view, alpha) {
    if (alpha <= 0.003) return;
    const W = view.W, H = view.H, o = [0, 0];
    const cache = {};

    function getPos(i) {
      if (cache[i] !== undefined) return cache[i];
      let res = null;
      x0: {
        const x = data.catEq[i * 3], y = data.catEq[i * 3 + 1], z = data.catEq[i * 3 + 2];
        const cz = M.z[0] * x + M.z[1] * y + M.z[2] * z;
        if (cz < 0.15) break x0;
        const alt = M.U[0] * x + M.U[1] * y + M.U[2] * z;
        if (alt < 0.02) break x0;
        const px = M.cx + (M.x[0] * x + M.x[1] * y + M.x[2] * z) / cz * M.focal;
        const py = M.cy - (M.y[0] * x + M.y[1] * y + M.y[2] * z) / cz * M.focal;
        res = {
          x: px, y: py, ok: true,
          on: px > 6 && px < W - 6 && py > 6 && py < H - 6
        };
      }
      cache[i] = res;
      return res;
    }

    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    const labels = [];
    for (const con in CONSTELLATIONS) {
      const arr = CONSTELLATIONS[con];
      let sx = 0, sy = 0, cnt = 0;
      for (let k = 0; k < arr.length; k += 2) {
        const a = getPos(arr[k]), b = getPos(arr[k + 1]);
        if (a && b && a.ok && b.ok && a.on && b.on) {
          ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
        }
      }
      for (let k = 0; k < arr.length; k++) {
        const p = getPos(arr[k]);
        if (p && p.ok && p.on) { sx += p.x; sy += p.y; cnt++; }
      }
      if (cnt >= 2) labels.push({ x: sx / cnt, y: sy / cnt, text: CON_ES[con] || con, count: cnt });
    }
    // Doble trazo: halo amplio tenue + núcleo luminoso y fino
    ctx.strokeStyle = 'rgba(134,166,255,' + (0.13 * alpha).toFixed(3) + ')';
    ctx.lineWidth = 3.4;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(214,228,255,' + (0.52 * alpha).toFixed(3) + ')';
    ctx.lineWidth = 1.15;
    ctx.stroke();

    // Etiquetas de constelaciones
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '600 9px Montserrat, Arial, sans-serif';
    try { ctx.letterSpacing = '1.8px'; } catch (e) { /* opcional */ }
    const placed = [];
    labels.sort(function (a, b) { return b.count - a.count; });
    for (let i = 0; i < labels.length; i++) {
      const l = labels[i];
      if (l.x < 44 || l.x > W - 44 || l.y < 44 || l.y > H - 130) continue;
      if (inUiZone(view, l.x, l.y)) continue;
      let collide = false;
      for (let j = 0; j < placed.length; j++) {
        if (Math.abs(placed[j].x - l.x) < 70 && Math.abs(placed[j].y - l.y) < 20) { collide = true; break; }
      }
      if (collide) continue;
      placed.push(l);
      ctx.fillStyle = 'rgba(196,206,255,' + (0.6 * alpha).toFixed(3) + ')';
      ctx.fillText(l.text.toUpperCase(), l.x, l.y);
    }

    // Nombres de las estrellas más brillantes
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    try { ctx.letterSpacing = '0px'; } catch (e) { /* opcional */ }
    ctx.font = 'italic 500 14px "Cormorant Garamond", Georgia, serif';
    for (let i = 0; i < data.catCount; i++) {
      if (!data.catName[i] || data.catMag[i] > 1.62) continue;
      const p = getPos(i);
      if (!p || !p.ok || !p.on) continue;
      if (p.x < 16 || p.x > W - 80 || p.y < 26 || p.y > H - 140) continue;
      const lx = p.x + 9, ly = p.y - 7;
      if (inUiZone(view, lx, ly)) continue;
      let collide = false;
      for (let j = 0; j < placed.length; j++) {
        if (Math.abs(placed[j].x - lx) < 58 && Math.abs(placed[j].y - ly) < 16) { collide = true; break; }
      }
      if (collide) continue;
      placed.push({ x: lx, y: ly });
      const nm = STAR_ES[data.catName[i]] || data.catName[i];
      ctx.fillStyle = 'rgba(255,241,220,' + (0.85 * alpha).toFixed(3) + ')';
      ctx.fillText(nm, lx, ly);
    }
    ctx.restore();
  }

  /* ================= Horizonte y siluetas ================= */
  function ridgeElev(azDeg, layer) {
    const a = azDeg * DEG;
    if (layer === 0) {
      return 3.6 + 2.0 * Math.sin(a * 0.045 + 0.8) + 1.0 * Math.sin(a * 0.11 + 2.1)
        + 0.5 * Math.sin(a * 0.23 + 0.4) + 0.22 * Math.sin(a * 0.47 + 1.2);
    }
    return Math.max(0.28, 1.2 + 0.62 * Math.sin(a * 0.07 + 2.6) + 0.34 * Math.sin(a * 0.17 + 0.3)
      + 0.15 * Math.sin(a * 0.5 + 1.0));
  }

  function hash01(n) {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return s - Math.floor(s);
  }

  function drawPalm(ctx, x, baseY, hp, lean) {
    // Tronco
    ctx.beginPath();
    ctx.moveTo(x - hp * 0.05, baseY + 3);
    ctx.quadraticCurveTo(x + lean * hp * 0.06, baseY - hp * 0.52, x + lean * hp * 0.2, baseY - hp);
    ctx.lineTo(x + lean * hp * 0.2 + hp * 0.035, baseY - hp * 0.98);
    ctx.quadraticCurveTo(x + lean * hp * 0.1 + hp * 0.045, baseY - hp * 0.5, x + hp * 0.055, baseY + 3);
    ctx.closePath();
    ctx.fill();
    // Hojas
    const tx = x + lean * hp * 0.2 + hp * 0.02, ty = baseY - hp;
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI * 0.98 + (i / 6) * Math.PI * 0.96;
      const len = hp * (0.46 + 0.06 * Math.sin(i * 2.3 + 1));
      const ex = tx + Math.cos(a) * len;
      const ey = ty + Math.sin(a) * len * 0.55 + len * 0.38;
      const mx = tx + Math.cos(a) * len * 0.55;
      const my = ty + Math.sin(a) * len * 0.3 - len * 0.16;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.quadraticCurveTo(mx, my, ex, ey);
      ctx.quadraticCurveTo(mx + hp * 0.02, my + hp * 0.07, tx, ty + hp * 0.03);
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawConifer(ctx, x, baseY, hp, lean) {
    for (let i = 0; i < 4; i++) {
      const t = i / 4;
      const half = hp * (0.26 - t * 0.055);
      const topY = baseY - hp + hp * t * 0.72;
      const botY = topY + hp * 0.38;
      ctx.beginPath();
      ctx.moveTo(x + lean * hp * 0.1 * (1 - t), topY);
      ctx.lineTo(x + half, botY);
      ctx.lineTo(x - half, botY);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillRect(x - hp * 0.025, baseY - hp * 0.25, hp * 0.05, hp * 0.27);
  }

  function drawHorizon(ctx, view, az, alt, t, sprites) {
    const W = view.W, H = view.H, focal = view.focal, cx = view.cx, cy = view.cy;
    const yOf = function (elev) { return cy - focal * Math.tan((elev - alt) * DEG); };
    const azPx = function (px) { return az + Math.atan2(px - cx, focal) * R2D; };

    // --- Cordillera lejana ---
    const far = [];
    for (let px = -24; px <= W + 24; px += 8) far.push([px, yOf(Math.max(0.4, ridgeElev(azPx(px), 0)))]);
    const gFar = ctx.createLinearGradient(0, yOf(8), 0, H + 10);
    gFar.addColorStop(0, 'rgba(17,21,52,0.97)');
    gFar.addColorStop(0.55, 'rgba(9,11,30,0.985)');
    gFar.addColorStop(1, 'rgba(6,8,22,1)');
    ctx.fillStyle = gFar;
    ctx.beginPath();
    ctx.moveTo(-24, H + 20);
    for (let i = 0; i < far.length; i++) ctx.lineTo(far[i][0], far[i][1]);
    ctx.lineTo(W + 24, H + 20);
    ctx.closePath();
    ctx.fill();
    // LuzTenue en la cresta
    ctx.strokeStyle = 'rgba(150,152,235,0.16)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    for (let i = 0; i < far.length; i++) {
      if (i === 0) ctx.moveTo(far[i][0], far[i][1]); else ctx.lineTo(far[i][0], far[i][1]);
    }
    ctx.stroke();

    // --- Colinas cercanas y árboles ---
    const near = [];
    for (let px = -24; px <= W + 24; px += 8) near.push([px, yOf(ridgeElev(azPx(px), 1))]);
    const gNear = ctx.createLinearGradient(0, yOf(4), 0, H + 10);
    gNear.addColorStop(0, '#050713');
    gNear.addColorStop(1, '#010207');
    ctx.fillStyle = gNear;
    ctx.beginPath();
    ctx.moveTo(-24, H + 20);
    for (let i = 0; i < near.length; i++) ctx.lineTo(near[i][0], near[i][1]);
    ctx.lineTo(W + 24, H + 20);
    ctx.closePath();
    ctx.fill();

    // Árboles silueta (palmeras, coníferas y arbustos) anclados al mundo
    ctx.fillStyle = '#03050e';
    for (let k = -46; k <= 46; k++) {
      const azTree = k * 4.15 + 1.3 + hash01(k) * 2.2;
      let diff = azTree - az;
      diff = ((diff + 180) % 360 + 360) % 360 - 180;
      if (Math.abs(diff) > 46) continue;
      const x = cx + focal * Math.tan(diff * DEG);
      if (x < -70 || x > W + 70) continue;
      const baseElev = ridgeElev(azTree, 1) - 0.12;
      const baseY = yOf(baseElev);
      const kind = hash01(k * 3.7 + 1.1);
      const hDeg = kind < 0.4 ? 2.6 + hash01(k + 9) * 2.4 : 1.6 + hash01(k + 4) * 1.8;
      const hp = Math.max(9, focal * Math.tan(hDeg * DEG));
      const lean = (hash01(k * 1.9) - 0.5) * 1.6;
      if (kind < 0.42) drawPalm(ctx, x, baseY, hp, lean);
      else if (kind < 0.72) drawConifer(ctx, x, baseY, hp, lean);
      else {
        // Arbusto / copa redondeada
        ctx.beginPath();
        ctx.ellipse(x, baseY - hp * 0.34, hp * 0.46, hp * 0.36, 0, 0, TAU);
        ctx.ellipse(x - hp * 0.28, baseY - hp * 0.2, hp * 0.3, hp * 0.24, 0, 0, TAU);
        ctx.ellipse(x + hp * 0.3, baseY - hp * 0.22, hp * 0.32, hp * 0.25, 0, 0, TAU);
        ctx.fill();
      }
    }

    // --- Luces lejanas de la ciudad (representación artística) ---
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let k = -28; k <= 28; k++) {
      const azL = k * 5.3 + 2.1 + hash01(k + 40) * 2;
      let diff = azL - az;
      diff = ((diff + 180) % 360 + 360) % 360 - 180;
      if (Math.abs(diff) > 44) continue;
      const x = cx + focal * Math.tan(diff * DEG);
      const elev = 0.42 + hash01(k + 70) * 0.3;
      const y = yOf(elev);
      const tw = 0.55 + 0.45 * Math.sin(t * 0.0012 + k * 1.7);
      const s = 7 + hash01(k + 90) * 7;
      ctx.globalAlpha = 0.22 + 0.2 * tw;
      ctx.drawImage(sprites.warm, x - s, y - s, s * 2, s * 2);
      ctx.globalAlpha = 0.55 + 0.35 * tw;
      ctx.fillStyle = '#ffd9a0';
      ctx.beginPath();
      ctx.arc(x, y, 1.05 + hash01(k + 55) * 0.6, 0, TAU);
      ctx.fill();
    }
    ctx.restore();

    // --- Línea de horizonte matemático y puntos cardinales ---
    ctx.save();
    ctx.font = '600 9px Montserrat, Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    try { ctx.letterSpacing = '1.5px'; } catch (e) { /* opcional */ }
    const cardinals = [[0, 'N'], [45, 'NE'], [90, 'E'], [135, 'SE'], [180, 'S'], [225, 'SO'], [270, 'O'], [315, 'NO']];
    for (let i = 0; i < cardinals.length; i++) {
      let diff = cardinals[i][0] - az;
      diff = ((diff + 180) % 360 + 360) % 360 - 180;
      if (Math.abs(diff) > 60) continue;
      const x = cx + focal * Math.tan(diff * DEG);
      const y = yOf(0) - 13;
      const major = cardinals[i][1].length === 1;
      ctx.fillStyle = 'rgba(226,204,170,' + (major ? 0.6 : 0.32) + ')';
      ctx.fillText(cardinals[i][1], x, y);
      ctx.fillStyle = 'rgba(226,204,170,' + (major ? 0.34 : 0.18) + ')';
      ctx.fillRect(x - 0.5, y + 8, 1, major ? 9 : 5);
    }
    ctx.restore();
  }

  /* ================= Inicialización de la experiencia ================= */
  function init(config) {
    const section = document.getElementById('cielo');
    const canvas = document.getElementById('sky-canvas');
    const stage = document.getElementById('sky-stage');
    if (!section || !canvas || !stage) return null;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const cfg = config || window.CONFIG || {};
    const skyCfg = cfg.sky || {};
    const P = parseConfig(cfg);
    const data = buildSkyData();
    const sprites = {
      warm: makeGlowSprite('255,190,140'),
      cool: makeGlowSprite('112,142,255'),
      violet: makeGlowSprite('168,132,255')
    };
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const TARGET_LOCAL = P.targetLocal;
    const TARGET_UTC = P.targetUtc;
    const OFF = P.offsetMs;

    // Elementos de la interfaz
    const slider = document.getElementById('sky-slider');
    const holdBtn = document.getElementById('sky-hold');
    const holdText = document.getElementById('sky-hold-text');
    const tagEl = document.getElementById('sky-tag');
    const dateEl = document.getElementById('sky-date');
    const timeEl = document.getElementById('sky-time');
    const placeEl = document.getElementById('sky-place');
    const tickStart = document.getElementById('sky-tick-start');
    const tickEnd = document.getElementById('sky-tick-end');
    const finaleEl = document.getElementById('sky-finale');
    const finaleKicker = document.getElementById('sky-finale-kicker');
    const finaleMeta = document.getElementById('sky-finale-meta');
    const againBtn = document.getElementById('sky-again');
    const controls = document.getElementById('sky-controls');
    const dragHint = document.getElementById('sky-drag-hint');
    const flash = document.getElementById('sky-flash');

    // Textos derivados de la configuración (misma fecha y hora del contador)
    const tp = localParts(TARGET_UTC, P.offsetH);
    const targetDateStr = fmtDate(tp);
    const targetTimeStr = fmtTime(tp);
    const placeStr = P.city + ', ' + P.country;
    if (placeEl) placeEl.textContent = placeStr;
    if (tickStart) tickStart.textContent = String(tp.d).padStart(2, '0') + ' ' + MONTHS_SHORT[tp.mo] + ' ' + tp.y;
    if (tickEnd) tickEnd.textContent = 'HOY';
    if (finaleKicker) finaleKicker.textContent = skyCfg.finaleKicker || 'El día que comenzó nuestra historia';
    if (finaleMeta) {
      const wd = WEEKDAYS[tp.wd];
      finaleMeta.textContent = wd.charAt(0).toUpperCase() + wd.slice(1) + ', ' + targetDateStr + ' · ' + targetTimeStr + ' · ' + placeStr;
    }
    if (finaleEl) {
      finaleEl.setAttribute('tabindex', '-1');
      const ded = finaleEl.querySelector('.sky__dedication');
      if (ded && skyCfg.dedication) ded.textContent = skyCfg.dedication;
    }

    // Estado
    let progress = 0;         // 0 = ahora · 1 = noche en que comenzó la historia
    let finaleActive = false;
    let visible = false;
    let raf = 0;
    let holdRaf = 0;
    let returnRaf = 0;
    let holding = false;
    let holdStart = 0;
    let holdStartP = 0;
    let lastSimMs = 0;
    let hudKey = '';
    let hasDragged = false;

    // Cámara (acimut y altitud en grados; 180 = sur, 200 = sur-suroeste)
    const view = { W: 0, H: 0, dpr: 1, focal: 0, cx: 0, cy: 0, isMobile: false };
    let camAz = 202, camAlt = 27, camAzT = 202, camAltT = 27;
    let camInit = false;

    /* ---------- Paso del tiempo simulado ----------
       Cada instante mostrado es un cielo real para una fecha y hora
       locales válidas en la ciudad configurada (offset UTC fijo):
         · Primero retrocede el calendario (misma hora del día actual).
         · En el último tramo, ya en la fecha de inicio, retrocede la
           hora del día hasta la hora exacta en que se hicieron novios. */
    function simUtcFor(p, nowUtc) {
      if (nowUtc <= TARGET_UTC) return TARGET_UTC;
      if (p <= 0) return nowUtc;
      if (p >= 1) return TARGET_UTC;
      const nowL = nowUtc + OFF;
      const nowDay = Math.floor(nowL / DAY_MS) * DAY_MS;
      const targetDay = Math.floor(TARGET_LOCAL / DAY_MS) * DAY_MS;
      const nowTod = nowL - nowDay;
      if (p <= SPLIT) {
        const f = p / SPLIT;
        const dayL = targetDay + (nowDay - targetDay) * (1 - f);
        return dayL + nowTod - OFF;
      }
      const f = (p - SPLIT) / (1 - SPLIT);
      const targetTod = TARGET_LOCAL - targetDay;
      const tod = targetTod + (nowTod - targetTod) * (1 - f);
      return targetDay + tod - OFF;
    }

    /* ---------- Zonas ocupadas por los textos de la interfaz ----------
       Sirven para que las etiquetas del cielo nunca se superpongan
       a los títulos, al HUD, a los controles ni a la dedicatoria. */
    const ZONE_SEL = ['.sky__head', '#sky-hud', '#sky-controls', '.sky__credits', '#sky-finale'];
    let zoneClass = '';
    function refreshZones(force) {
      const cls = section.className;
      if (!force && cls === zoneClass) return;
      zoneClass = cls;
      const sr = stage.getBoundingClientRect();
      const zones = [];
      for (let i = 0; i < ZONE_SEL.length; i++) {
        const el = document.querySelector(ZONE_SEL[i]);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) continue;
        zones.push({
          x0: r.left - sr.left - 18, y0: r.top - sr.top - 12,
          x1: r.right - sr.left + 18, y1: r.bottom - sr.top + 12
        });
      }
      view.uiZones = zones;
    }

    /* ---------- Tamaño del lienzo ---------- */
    function resize() {
      const rect = stage.getBoundingClientRect();
      const W = Math.max(280, Math.round(rect.width));
      const H = Math.max(300, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      view.W = W; view.H = H; view.dpr = dpr;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      view.cx = W / 2;
      view.cy = H / 2;
      view.isMobile = W < 760;
      const aspect = W / H;
      const vfov = (view.isMobile || aspect < 0.9) ? 84 * DEG : 62 * DEG;
      view.focal = (H * 0.5) / Math.tan(vfov / 2);
      if (!camInit) {
        camInit = true;
        camAzT = camAz = view.isMobile ? 205 : 200;
        camAltT = camAlt = view.isMobile ? 28 : 26;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      refreshZones(true);
      drawFrame(performance.now());
    }

    /* ---------- HUD ---------- */
    function updateHud(simMs) {
      const parts = localParts(simMs, P.offsetH);
      const key = parts.y + '-' + parts.mo + '-' + parts.d + '-' + parts.h + '-' + parts.mi;
      if (key === hudKey) return;
      hudKey = key;
      const ds = fmtDate(parts), ts = fmtTime(parts);
      if (dateEl) dateEl.textContent = ds;
      if (timeEl) timeEl.textContent = ts;
      if (slider) slider.setAttribute('aria-valuetext', ds + ', ' + ts + ' — ' + placeStr);
    }

    /* ---------- Sincronización de la interfaz ---------- */
    function syncUI() {
      refreshZones(false);
      const p = progress;
      const arrived = p >= 0.9995;
      const nowState = p <= 0.0005;
      if (slider) slider.value = String(Math.round((1 - p) * 1000));
      const tag = nowState ? (skyCfg.now || 'Ahora') : (arrived ? (skyCfg.arrived || 'La noche en que todo comenzó') : (skyCfg.rewinding || 'Retrocediendo en el tiempo'));
      if (tagEl) {
        if (tagEl.textContent !== tag) tagEl.textContent = tag;
        tagEl.classList.toggle('is-now', nowState);
        tagEl.classList.toggle('is-arrived', arrived);
      }
      section.classList.toggle('is-now', nowState);
      section.classList.toggle('is-rewinding', !nowState && !arrived);
      section.classList.toggle('is-arrived', arrived);
      if (holdBtn) holdBtn.style.setProperty('--p', p.toFixed(4));
      if (holdText) holdText.textContent = holding ? (skyCfg.holding || 'Sigue presionando…') : (skyCfg.hold || 'Mantén presionado para retroceder en el tiempo');
    }

    /* ---------- Final / regreso ---------- */
    function finalize() {
      if (finaleActive) return;
      finaleActive = true;
      holding = false;
      if (holdBtn) holdBtn.classList.remove('is-holding');
      cancelAnimationFrame(holdRaf); holdRaf = 0;
      progress = 1;
      section.classList.add('is-finale');
      if (finaleEl) finaleEl.setAttribute('aria-hidden', 'false');
      if (controls) {
        if (controls.contains(document.activeElement)) {
          try { document.activeElement.blur(); } catch (e) { /* opcional */ }
        }
        controls.setAttribute('aria-hidden', 'true');
        if ('inert' in controls) controls.inert = true;
      }
      if (flash) {
        flash.classList.remove('is-on');
        void flash.offsetWidth;
        flash.classList.add('is-on');
      }
      syncUI();
      updateHud(TARGET_UTC);
      window.setTimeout(function () {
        if (finaleActive && finaleEl) {
          try { finaleEl.focus({ preventScroll: true }); } catch (e) { /* opcional */ }
        }
      }, 700);
      buzz([14, 30, 46]);
    }

    function leaveFinale() {
      if (!finaleActive) return;
      finaleActive = false;
      section.classList.remove('is-finale');
      if (finaleEl) {
        if (finaleEl.contains(document.activeElement)) {
          try { document.activeElement.blur(); } catch (e) { /* opcional */ }
        }
        finaleEl.setAttribute('aria-hidden', 'true');
      }
      if (controls) {
        controls.setAttribute('aria-hidden', 'false');
        if ('inert' in controls) controls.inert = false;
      }
    }

    /* ---------- Aplicar progreso (0 = hoy · 1 = inicio) ---------- */
    function applyProgress(p, source) {
      p = clamp(p, 0, 1);
      if (p >= 0.9995) {
        progress = 1;
        if (!finaleActive) finalize();
      } else {
        if (finaleActive) leaveFinale();
        progress = p;
      }
      if (source !== 'slider' && source !== 'hold' && slider) slider.value = String(Math.round((1 - progress) * 1000));
      else if (source === 'hold' && slider) slider.value = String(Math.round((1 - progress) * 1000));
      syncUI();
    }

    /* ---------- Botón "mantener presionado" ---------- */
    function holdTick(now) {
      holdRaf = 0;
      if (!holding) return;
      const p = holdStartP + (now - holdStart) / HOLD_REWIND_MS;
      if (p >= 1) {
        holding = false;
        if (holdBtn) holdBtn.classList.remove('is-holding');
        applyProgress(1, 'hold');
        return;
      }
      applyProgress(p, 'hold');
      holdRaf = requestAnimationFrame(holdTick);
    }
    function startHold(e) {
      if (holding || finaleActive) return;
      if (returnRaf) { cancelAnimationFrame(returnRaf); returnRaf = 0; }
      holding = true;
      holdStartP = progress;
      holdStart = performance.now();
      if (holdBtn) {
        holdBtn.classList.add('is-holding');
        if (e && e.pointerId !== undefined) { try { holdBtn.setPointerCapture(e.pointerId); } catch (err) { /* opcional */ } }
      }
      buzz(10);
      syncUI();
      cancelAnimationFrame(holdRaf);
      holdRaf = requestAnimationFrame(holdTick);
    }
    function stopHold() {
      if (!holding) return;
      holding = false;
      if (holdBtn) holdBtn.classList.remove('is-holding');
      cancelAnimationFrame(holdRaf); holdRaf = 0;
      syncUI();
    }

    if (holdBtn) {
      holdBtn.addEventListener('pointerdown', function (e) {
        if (e.button !== undefined && e.button !== 0) return;
        e.preventDefault();
        startHold(e);
      });
      holdBtn.addEventListener('pointerup', function (e) { e.preventDefault(); stopHold(); });
      holdBtn.addEventListener('pointercancel', stopHold);
      holdBtn.addEventListener('lostpointercapture', stopHold);
      holdBtn.addEventListener('contextmenu', function (e) { e.preventDefault(); });
      holdBtn.addEventListener('keydown', function (e) {
        if (e.key !== ' ' && e.key !== 'Enter' && e.key !== 'Spacebar') return;
        if (e.repeat) return;
        e.preventDefault();
        startHold(null);
      });
      holdBtn.addEventListener('keyup', function (e) {
        if (e.key !== ' ' && e.key !== 'Enter' && e.key !== 'Spacebar') return;
        e.preventDefault();
        stopHold();
      });
      holdBtn.addEventListener('blur', stopHold);
    }

    /* ---------- Línea de tiempo (deslizador) ---------- */
    if (slider) {
      slider.addEventListener('input', function () {
        if (returnRaf) { cancelAnimationFrame(returnRaf); returnRaf = 0; }
        const p = 1 - Number(slider.value) / 1000;
        applyProgress(p, 'slider');
      });
    }

    /* ---------- Volver al presente ---------- */
    if (againBtn) {
      againBtn.addEventListener('click', function () {
        if (returnRaf) cancelAnimationFrame(returnRaf);
        leaveFinale();
        const from = progress;
        const t0 = performance.now();
        const dur = reduceMotion ? 350 : 2600;
        function step(now) {
          const k = clamp((now - t0) / dur, 0, 1);
          const p = from * (1 - easeInOut(k));
          if (k >= 1) { returnRaf = 0; applyProgress(0, 'auto'); return; }
          applyProgress(p, 'auto');
          returnRaf = requestAnimationFrame(step);
        }
        returnRaf = requestAnimationFrame(step);
        try { againBtn.blur(); } catch (e) { /* opcional */ }
      });
    }

    /* ---------- Arrastrar el cielo para mirar alrededor ---------- */
    let dragId = null, dragX = 0, dragY = 0;
    canvas.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragId = e.pointerId;
      dragX = e.clientX; dragY = e.clientY;
      canvas.classList.add('is-grabbing');
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* opcional */ }
    });
    canvas.addEventListener('pointermove', function (e) {
      if (dragId !== e.pointerId) return;
      const dx = e.clientX - dragX, dy = e.clientY - dragY;
      dragX = e.clientX; dragY = e.clientY;
      if (dx === 0 && dy === 0) return;
      camAzT -= dx * 0.145;
      if (e.pointerType === 'mouse') camAltT = clamp(camAltT + dy * 0.11, -6, 64);
      if (!hasDragged && (Math.abs(dx) > 1.5 || Math.abs(dy) > 1.5)) {
        hasDragged = true;
        if (dragHint) dragHint.classList.add('is-hidden');
      }
    });
    function endPointerDrag(e) {
      if (dragId === null || (e && e.pointerId !== dragId)) return;
      dragId = null;
      canvas.classList.remove('is-grabbing');
    }
    canvas.addEventListener('pointerup', endPointerDrag);
    canvas.addEventListener('pointercancel', endPointerDrag);
    canvas.addEventListener('lostpointercapture', endPointerDrag);
    canvas.addEventListener('dragstart', function (e) { e.preventDefault(); });

    /* ---------- Bucle de dibujo ---------- */
    function drawFrame(now) {
      const W = view.W, H = view.H;
      if (!W || !H) return;
      const nowUtc = Date.now();
      const simMs = simUtcFor(progress, nowUtc);
      const lst = lstDeg(simMs, P.lon);

      // Suavizado de cámara
      camAz += (camAzT - camAz) * 0.16;
      camAlt += (camAltT - camAlt) * 0.16;
      if (Math.abs(camAzT - camAz) < 0.002) camAz = camAzT;
      if (Math.abs(camAltT - camAlt) < 0.002) camAlt = camAltT;

      const M = buildMatrix(lst, P.lat, camAz, camAlt, view.focal, view.cx, view.cy);

      ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      drawBackground(ctx, view, camAlt);
      drawBlobs(ctx, data, sprites, M, view);
      drawBuckets(ctx, data, M, view, now);

      const dtSim = Math.abs(simMs - lastSimMs);
      const moving = dtSim > 120 && dtSim < 20 * DAY_MS;
      lastSimMs = simMs;
      drawTrails(ctx, data, M, view, now, moving);

      // Estrellas fugaces decorativas: intenso durante el retroceso
      // y suave durante la llegada cinematográfica
      const finaleAlpha = smoothstep(0.968, 1, progress);
      let meteorI = 0;
      if (!reduceMotion) {
        if (moving) meteorI = 1;
        else if (finaleAlpha > 0) meteorI = finaleAlpha * 0.55;
      }
      drawMeteors(ctx, view, now, meteorI);

      drawCatalog(ctx, data, M, view, now);
      drawConstellations(ctx, data, M, view, finaleAlpha);
      drawHorizon(ctx, view, camAz, camAlt, now, sprites);

      updateHud(simMs);
    }

    function frame(now) {
      raf = requestAnimationFrame(frame);
      drawFrame(now);
    }
    function startLoop() {
      if (raf) return;
      raf = requestAnimationFrame(frame);
    }
    function stopLoop() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    /* ---------- Visibilidad (ahorro de batería) ---------- */
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(function (entries) {
        const entry = entries[0];
        visible = entry.isIntersecting;
        if (visible) {
          section.classList.add('is-visible');
          startLoop();
        } else {
          stopLoop();
        }
      }, { rootMargin: '140px 0px', threshold: 0.02 });
      io.observe(section);
    } else {
      visible = true;
      section.classList.add('is-visible');
      startLoop();
    }

    /* ---------- Cambios de tamaño ---------- */
    let resizeRaf = 0;
    function onResize() {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(resize);
    }
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(onResize);
      ro.observe(stage);
    }

    /* ---------- Arranque ---------- */
    resize();
    updateHud(simUtcFor(0, Date.now()));
    syncUI();

    return {
      setProgress: function (p) { applyProgress(p, 'api'); },
      getProgress: function () { return progress; },
      getCamera: function () { return { az: camAzT, alt: camAltT }; },
      // Utilidad de solo lectura para comprobar la astronomía en pruebas
      inspect: function () {
        const now = Date.now();
        const simMs = simUtcFor(progress, now);
        const lst = lstDeg(simMs, P.lon);
        return {
          progress: progress, simMs: simMs, lstDeg: lst,
          targetUtc: TARGET_UTC, starCount: data.catCount,
          constellationCount: Object.keys(CONSTELLATIONS).length
        };
      }
    };
  }

  window.SkyExperience = { init: init };
})();
