import { prompt } from '../content'

type Tiers = [string, string, string, string, string]

// Rarity belongs to the question. A familiar country can be a surprising
// answer to a narrower question, but its alternate spellings should still work.
const countries: Tiers = [
  'France|French Republic,United States|United States of America|US|USA|America,United Kingdom|UK|Britain|Great Britain|United Kingdom of Great Britain and Northern Ireland,Canada,China|PRC|People’s Republic of China,Japan|Nippon|Nihon,Germany|Deutschland,India|Bharat,Italy|Italia,Spain|España,Mexico,Brazil|Brasil,Australia,Russia|Russian Federation,England',
  'Argentina,Austria,Belgium,Colombia,Egypt,Finland,Greece|Hellas,Iceland,Indonesia,Ireland|Republic of Ireland|Éire,Israel,Netherlands|Holland|The Netherlands,New Zealand|NZ|Aotearoa,Nigeria,Norway,Pakistan,Peru,Philippines|The Philippines,Poland,Portugal,Scotland,South Africa|RSA,South Korea|Republic of Korea|Korea|ROK,Sweden,Switzerland|Schweiz|Suisse,Thailand,Turkey|Türkiye,Ukraine,Vietnam',
  'Afghanistan,Algeria,Bangladesh,Bolivia,Cambodia,Cameroon,Chile,Costa Rica,Croatia,Cuba,Czechia|Czech Republic,Denmark,Dominican Republic|DR,Ecuador,Ethiopia,Ghana,Guatemala,Haiti,Hungary,Iran,Iraq,Jamaica,Kazakhstan,Kenya,Lebanon,Malaysia,Mongolia,Morocco,Nepal,North Korea|DPRK,Palestine|State of Palestine,Qatar,Romania,Saudi Arabia|Saudi|KSA,Serbia,Singapore,Sri Lanka|Ceylon,Syria,Taiwan|Republic of China,Tanzania,United Arab Emirates|UAE|Emirates,Uruguay,Venezuela,Wales,Zimbabwe',
  'Albania,Andorra,Angola,Armenia,Azerbaijan,Bahamas|The Bahamas,Bahrain,Barbados,Belarus,Belize,Bhutan,Bosnia and Herzegovina|Bosnia|Bosnia Herzegovina,Botswana,Bulgaria,Chad,Cyprus,El Salvador,Estonia,Fiji,Georgia,Honduras,Ivory Coast|Côte d’Ivoire,Jordan,Kiribati,Kosovo,Kuwait,Laos|Lao PDR,Latvia,Libya,Liechtenstein,Lithuania,Luxembourg,Madagascar,Maldives|The Maldives,Mali,Malta,Monaco,Montenegro,Mozambique,Myanmar|Burma,Namibia,Nicaragua,Niger,Northern Ireland,Oman,Panama,Paraguay,Rwanda,Samoa|Western Samoa,Senegal,Slovakia|Slovak Republic,Slovenia,Somalia,Sudan,Tunisia,Uganda,Uzbekistan,Vatican City|Vatican|Holy See|The Vatican,Yemen,Zambia',
  'Antigua and Barbuda|Antigua|Antigua Barbuda,Benin,Brunei|Brunei Darussalam,Burkina Faso,Burundi,Cabo Verde|Cape Verde,Central African Republic|CAR,Comoros|The Comoros,Democratic Republic of the Congo|Democratic Republic of Congo|DR Congo|DRC|Congo Kinshasa|Zaire,Djibouti,Dominica,Equatorial Guinea,Eritrea,Eswatini|Swaziland,Gabon,Gambia|The Gambia,Grenada,Guinea,Guinea-Bissau,Guyana,Kyrgyzstan|Kyrgyz Republic,Lesotho,Liberia,Malawi,Marshall Islands|The Marshall Islands,Mauritania,Mauritius,Micronesia|Federated States of Micronesia|FSM,Moldova|Republic of Moldova,Naoero|Nauru,North Macedonia|Macedonia,Palau,Papua New Guinea|PNG,Republic of the Congo|Republic of Congo|Congo Brazzaville|Congo,Saint Kitts and Nevis|St Kitts and Nevis|St Kitts|Saint Kitts|St Kitts Nevis,Saint Lucia|St Lucia,Saint Vincent and the Grenadines|St Vincent and the Grenadines|Saint Vincent|St Vincent,San Marino,São Tomé and Príncipe|Sao Tome|Sao Tome Principe,Seychelles|The Seychelles,Sierra Leone,Solomon Islands|The Solomon Islands,South Sudan,Suriname|Surinam,Tajikistan,Timor-Leste|East Timor,Togo,Tonga,Trinidad and Tobago|Trinidad|Trinidad Tobago,Turkmenistan,Tuvalu,Vanuatu',
]

const names = new Map(countries.flatMap(group =>
  group.split(',').map(entry => [entry.split('|')[0], entry] as const),
))

function adapt(tiers: Tiers, transform: (word: string) => string): Tiers {
  return tiers.map(group => group.split(',').map(transform).join(',')) as Tiers
}

function subset(tiers: Tiers): Tiers {
  return adapt(tiers, country => names.get(country) ?? country)
}

export default [
  prompt('country', 'Name a country', countries),
  prompt('capital', 'Name a national capital', [
    'London,Paris,Rome|Roma,Berlin,Tokyo,Washington DC|Washington|DC|Washington District of Columbia,Beijing|Peking,Madrid,Moscow|Moskva',
    'Amsterdam,Athens|Athina,Bangkok|Krung Thep,Brussels|Bruxelles|Brussel,Buenos Aires,Cairo,Canberra,Dublin,Havana|La Habana,Lisbon|Lisboa,Mexico City|Ciudad de México|CDMX,New Delhi|Delhi,Ottawa,Seoul,Singapore|Singapore City,Stockholm,Vienna|Wien,Warsaw|Warszawa',
    'Abu Dhabi,Ankara,Baghdad,Bern|Berne,Bogotá,Brasília,Budapest,Cape Town,Copenhagen|København,Doha,Hanoi,Helsinki,Islamabad,Jakarta,Jerusalem,Kyiv|Kiev,Lima,Manila,Nairobi,Oslo,Prague|Praha,Pretoria,Pyongyang,Reykjavík,Riyadh,Santiago,Taipei,Tehran,Wellington',
    'Abuja,Accra,Addis Ababa,Algiers|Alger,Amman,Astana|Nur Sultan,Asunción,Baku,Belgrade|Beograd,Beirut,Bratislava,Bucharest|București,Caracas,Colombo,Dakar,Damascus,Dhaka|Dacca,Freetown,Georgetown,Harare,Kabul,Kampala,Kathmandu|Katmandu,Khartoum,Kigali,Kingston,Kuala Lumpur|KL,La Paz,Luxembourg|Luxembourg City,Malé,Minsk,Monaco,Montevideo,Muscat,Nassau,Nicosia,Panama City|Panama|Ciudad de Panama,Port-au-Prince,Quito,Rabat,Ramallah,Riga,San José,San Marino|City of San Marino,San Salvador,Santo Domingo,Sarajevo,Sofia,Sri Jayawardenepura Kotte|Kotte|Sri Jayewardenepura Kotte|Sri Jayawardenapura Kotte,Tallinn|Tallin,Tbilisi,Tripoli,Tunis,Ulaanbaatar|Ulan Bator,Valletta,Vatican City|Vatican,Vilnius,Zagreb',
    'Andorra la Vella,Antananarivo|Tana,Apia,Ashgabat|Ashkhabad,Asmara,Bamako,Bandar Seri Begawan,Bangui,Banjul,Basseterre,Belmopan,Bishkek,Bissau,Bloemfontein,Brazzaville,Bridgetown,Castries,Chișinău|Kishinev,Ciudad de la Paz|Oyala,Conakry,Dili,Djibouti|Djibouti City,Dodoma,Dushanbe,Funafuti,Gaborone,Gitega,Guatemala City|Guatemala|Ciudad de Guatemala,Honiara,Juba,Kingstown,Kinshasa,Kuwait City|Kuwait,Libreville,Lilongwe,Ljubljana,Lobamba,Lomé,Luanda,Lusaka,Majuro,Managua,Manama,Maputo,Maseru,Mbabane,Mogadishu,Monrovia,Moroni,N’Djamena,Naypyidaw|Nay Pyi Taw|Naypytaw,Ngerulmud,Niamey,Nouakchott,Nuku’alofa,Ouagadougou,Palikir,Paramaribo,Phnom Penh,Podgorica,Port Louis,Port Moresby,Port of Spain,Port Vila,Porto-Novo,Praia,Pristina|Prishtina,Roseau,Saint George’s|St Georges,Saint John’s|St Johns,Sana’a,São Tomé,Skopje,South Tarawa|Tarawa,Sucre,Suva,Tashkent,Tegucigalpa,Thimphu|Thimbu,Tirana,Vaduz,Victoria,Vientiane,Windhoek,Yamoussoukro,Yaoundé,Yaren,Yerevan',
  ]),
  prompt('us-state', 'Name a US state', [
    'California|CA|Cali,New York|NY|New York State,Texas|TX,Florida|FL,Alaska|AK,Hawaii|HI',
    'Alabama|AL,Arizona|AZ,Colorado|CO,Georgia|GA,Illinois|IL,Michigan|MI,Nevada|NV,New Jersey|NJ,Ohio|OH,Pennsylvania|PA,Washington|WA|Washington State',
    'Indiana|IN,Kansas|KS,Kentucky|KY,Louisiana|LA,Massachusetts|MA,Minnesota|MN,Mississippi|MS,Missouri|MO,North Carolina|NC,Oregon|OR,Tennessee|TN,Utah|UT,Virginia|VA,Wisconsin|WI',
    'Arkansas|AR,Connecticut|CT,Idaho|ID,Iowa|IA,Maine|ME,Maryland|MD,Montana|MT,Nebraska|NE,New Mexico|NM,Oklahoma|OK,South Carolina|SC,Wyoming|WY',
    'Delaware|DE,New Hampshire|NH,North Dakota|ND,Rhode Island|RI,South Dakota|SD,Vermont|VT,West Virginia|WV',
  ]),
  prompt('eu-language', 'Name an official language of the EU', [
    'English,French|Français,German|Deutsch,Spanish|Español|Castilian,Italian|Italiano',
    'Dutch|Nederlands,Greek|Ellinika,Polish|Polski,Portuguese|Português,Swedish|Svenska',
    'Czech|Čeština,Danish|Dansk,Finnish|Suomi,Hungarian|Magyar,Irish|Irish Gaelic|Gaeilge,Romanian|Română',
    'Bulgarian,Croatian|Hrvatski,Estonian|Eesti,Slovak|Slovenčina',
    'Latvian|Latviešu,Lithuanian|Lietuvių,Maltese|Malti,Slovenian|Slovene|Slovenščina',
  ]),
  prompt('mediterranean', 'Name a country on the Mediterranean Sea', subset([
    'Italy,Greece,Spain,France',
    'Egypt,Turkey,Morocco,Croatia',
    'Israel,Malta,Cyprus,Tunisia,Algeria',
    'Albania,Lebanon,Libya,Monaco,Montenegro,Syria',
    'Bosnia and Herzegovina,Slovenia,Palestine',
  ])),
  prompt('us-capital', 'Name a US state capital', [
    'Austin,Boston,Denver,Atlanta,Phoenix,Sacramento,Honolulu',
    'Albany,Columbus,Indianapolis,Nashville,Olympia,Salt Lake City|SLC,Tallahassee,Trenton',
    'Boise,Harrisburg,Hartford,Jackson,Juneau,Lansing,Lincoln,Madison,Montgomery,Oklahoma City|OKC,Providence,Raleigh,Richmond,Santa Fe,Springfield',
    'Annapolis,Augusta,Baton Rouge,Carson City,Cheyenne,Columbia,Concord,Des Moines,Little Rock,Saint Paul|St Paul,Salem,Topeka',
    'Bismarck,Charleston,Dover,Frankfort,Helena,Jefferson City,Montpelier,Pierre',
  ]),
  // Cities with official status, including both Bangors under a single spelling.
  prompt('uk-city', 'Name an official city in the UK', [
    'London|City of London,Manchester,Liverpool,Birmingham,Edinburgh,Glasgow',
    'Belfast,Bristol,Cambridge,Cardiff|Caerdydd,Leeds,Newcastle upon Tyne|Newcastle,Nottingham,Oxford,Sheffield,York',
    'Aberdeen,Bath,Bradford,Brighton and Hove|Brighton|Brighton Hove,Canterbury,Coventry,Derby,Dundee,Leicester,Milton Keynes,Norwich,Plymouth,Portsmouth,Southampton,Swansea|Abertawe,Westminster|City of Westminster,Wolverhampton',
    'Bangor,Carlisle,Chester,Colchester,Doncaster,Durham,Exeter,Gloucester,Inverness,Kingston upon Hull|Hull,Lancaster,Lincoln,Londonderry|Derry,Newport,Perth,Peterborough,Preston,Salford,Salisbury,St Albans|Saint Albans,Stirling,Stoke on Trent|Stoke,Sunderland,Winchester,Worcester,Wrexham',
    'Armagh,Chelmsford,Chichester,Dunfermline,Ely,Hereford,Lichfield,Lisburn,Newry,Ripon,Southend on Sea|Southend,St Asaph|Saint Asaph,St Davids|Saint Davids,Truro,Wakefield,Wells',
  ]),
  prompt('african-country', 'Name a country in Africa', subset([
    'Egypt,South Africa,Nigeria,Kenya,Morocco',
    'Ghana,Ethiopia,Algeria,Madagascar,Sudan,Tanzania,Zimbabwe',
    'Cameroon,Chad,Democratic Republic of the Congo,Ivory Coast,Libya,Mali,Niger,Republic of the Congo,Rwanda,Senegal,Somalia,Tunisia,Uganda,Zambia',
    'Angola,Botswana,Burkina Faso,Central African Republic,Equatorial Guinea,Guinea,Liberia,Malawi,Mauritius,Mozambique,Namibia,Sierra Leone,South Sudan,Togo',
    'Benin,Burundi,Cabo Verde,Comoros,Djibouti,Eritrea,Eswatini,Gabon,Gambia,Guinea-Bissau,Lesotho,Mauritania,São Tomé and Príncipe,Seychelles',
  ])),
  prompt('national-park', 'Name a US national park', adapt([
    'Yellowstone,Yosemite,Grand Canyon|The Grand Canyon,Zion,Grand Teton|Grand Tetons,Glacier',
    'Acadia,Arches,Death Valley,Everglades|The Everglades,Great Smoky Mountains|Smoky Mountains|Smokies|Great Smokies,Joshua Tree,Olympic,Rocky Mountain|Rocky Mountains|Rockies,Sequoia',
    'Badlands,Big Bend,Bryce Canyon|Bryce,Canyonlands,Carlsbad Caverns,Crater Lake,Denali|Mount McKinley,Glacier Bay,Hawaiʻi Volcanoes|Hawaii Volcanoes Park,Mount Rainier|Mt Rainier,Redwood|Redwoods,Shenandoah,Virgin Islands|US Virgin Islands',
    'American Samoa|National Park of American Samoa,Biscayne,Capitol Reef,Channel Islands,Great Basin,Great Sand Dunes,Hot Springs,Indiana Dunes,Kings Canyon,Mammoth Cave,North Cascades,Petrified Forest,Pinnacles,Saguaro,White Sands,Wind Cave',
    'Black Canyon of the Gunnison|Black Canyon|Gunnison,Congaree,Cuyahoga Valley|Cuyahoga,Dry Tortugas,Gates of the Arctic,Gateway Arch,Guadalupe Mountains,Haleakalā,Isle Royale,Katmai,Kenai Fjords,Kobuk Valley,Lake Clark,Lassen Volcanic|Lassen,Mesa Verde,New River Gorge,Theodore Roosevelt,Voyageurs,Wrangell–St. Elias|Wrangell Saint Elias',
  ], entry => {
    const name = entry.split('|')[0]
    return `${entry}|${name} National Park|${name} NP`
  })),
  prompt('big-island', 'Name one of Earth’s 20 largest islands', [
    'Greenland|Kalaallit Nunaat,Madagascar,Iceland',
    'Great Britain|Britain|GB,New Guinea,Borneo,Cuba,Ireland|Éire',
    'Java,Sumatra|Sumatera,Honshu,Newfoundland,South Island|South Island NZ|New Zealand South Island|Te Waipounamu,North Island|North Island NZ|New Zealand North Island|Te Ika a Maui',
    'Baffin Island|Baffin,Sulawesi|Celebes,Luzon',
    'Ellesmere Island|Ellesmere,Victoria Island|Victoria,Mindanao',
  ]),
  prompt('india-state', 'Name a state or union territory of India', [
    'Delhi|New Delhi|NCT of Delhi|National Capital Territory of Delhi,Goa,Punjab,Kerala',
    'Gujarat,Maharashtra,Rajasthan,Tamil Nadu,Uttar Pradesh,West Bengal,Jammu and Kashmir|Jammu Kashmir|Kashmir',
    'Assam,Bihar,Haryana,Karnataka,Ladakh,Madhya Pradesh,Telangana,Andhra Pradesh',
    'Andaman and Nicobar Islands|Andaman Nicobar Islands|Andaman Islands,Chandigarh,Chhattisgarh,Himachal Pradesh,Jharkhand,Odisha|Orissa,Puducherry|Pondicherry,Sikkim,Uttarakhand|Uttaranchal',
    'Arunachal Pradesh,Dadra and Nagar Haveli and Daman and Diu|Dadra and Nagar Haveli|Daman and Diu,Lakshadweep,Manipur,Meghalaya,Mizoram,Nagaland,Tripura',
  ]),
  prompt('japan-prefecture', 'Name a prefecture of Japan', adapt([
    'Tokyo,Osaka,Kyoto,Hokkaido',
    'Hiroshima,Nagasaki,Okinawa,Fukushima,Nara',
    'Aichi,Chiba,Fukuoka,Hyogo,Kanagawa,Nagano,Saitama,Shizuoka',
    'Akita,Aomori,Gifu,Gunma,Ishikawa,Iwate,Kagoshima,Kumamoto,Mie,Miyagi,Niigata,Okayama,Saga,Yamagata,Yamaguchi,Yamanashi',
    'Ehime,Fukui,Ibaraki,Kagawa,Kochi,Miyazaki,Oita,Shiga,Shimane,Tochigi,Tokushima,Tottori,Toyama,Wakayama',
  ], name => `${name}|${name} Prefecture`)),
  prompt('sea', 'Name a body of water called a sea', adapt([
    'Mediterranean Sea|The Mediterranean|Mediterranean,Red Sea,Black Sea,Dead Sea,Caribbean Sea|Caribbean',
    'Arctic Sea,Baltic Sea|Baltic,Caspian Sea|Caspian,North Sea,South China Sea,Arabian Sea,Sea of Japan|East Sea|Japan Sea,Coral Sea',
    'Adriatic Sea|Adriatic,Aegean Sea|Aegean,Andaman Sea,Aral Sea,Barents Sea,Bering Sea,Celtic Sea,East China Sea,Irish Sea,Java Sea,Norwegian Sea,Philippine Sea,Sea of Galilee|Galilee|Kinneret,Sea of Cortez|Sea of Cortes,Tasman Sea,Yellow Sea',
    'Beaufort Sea,Bismarck Sea,Bohai Sea|Bo Hai,Chukchi Sea,Greenland Sea,Ionian Sea|Ionian,Kara Sea,Labrador Sea,Ligurian Sea,Ross Sea,Sargasso Sea|Sargasso,Scotia Sea,Sea of Azov|Azov,Sea of Marmara|Marmara Sea,Sea of Okhotsk|Okhotsk,Seto Inland Sea|Inland Sea of Japan,Solomon Sea,Sulu Sea,Timor Sea,Tyrrhenian Sea|Tyrrhenian,Wadden Sea,Weddell Sea,White Sea',
    'Alboran Sea,Amundsen Sea,Arafura Sea,Argentine Sea,Balearic Sea|Iberian Sea,Bali Sea,Banda Sea,Bellingshausen Sea,Bothnian Sea,Celebes Sea|Sulawesi Sea,Ceram Sea|Seram Sea,Chilean Sea,Cooperation Sea,Cosmonauts Sea,Davis Sea,Dumont d’Urville Sea,East Siberian Sea,Fiji Sea,Flores Sea,Frisian Sea,Halmahera Sea,Hebrides Sea|Sea of the Hebrides,Irminger Sea,Koro Sea,Laccadive Sea|Lakshadweep Sea,Laptev Sea,Lazarev Sea,Levantine Sea,Libyan Sea,Lincoln Sea,Molucca Sea|Moluccan Sea,Myrtoan Sea,Natuna Sea,Pechora Sea,Queen Haakon VII Sea,Riiser Larsen Sea,Salish Sea,Salton Sea,Samar Sea,Savu Sea,Sea of Åland,Sea of Crete|Cretan Sea,Sea of Grau,Sea of the Archipelago|Archipelago Sea,Sibuyan Sea,Somov Sea,Thracian Sea,Visayan Sea,Wandel Sea',
  ], entry => {
    const name = entry.split('|')[0]
    return name.endsWith(' Sea') && !entry.includes('|') ? `${name}|${name.slice(0, -4)}` : entry
  })),
  prompt('landlocked', 'Name a landlocked country', subset([
    'Switzerland,Austria,Mongolia,Nepal',
    'Afghanistan,Bolivia,Hungary,Kazakhstan,Paraguay,Slovakia,Vatican City,Czechia',
    'Andorra,Bhutan,Chad,Ethiopia,Liechtenstein,Luxembourg,Mali,Niger,Serbia,Uganda,Zambia,Zimbabwe',
    'Armenia,Azerbaijan,Belarus,Botswana,Burkina Faso,Central African Republic,Kosovo,Laos,Rwanda,San Marino,Uzbekistan',
    'Burundi,Eswatini,Kyrgyzstan,Lesotho,Malawi,Moldova,North Macedonia,South Sudan,Tajikistan,Turkmenistan',
  ])),
  // Use the length of the river system including its longest upstream branch.
  prompt('long-river', 'Name a river system over 3,000 km long', adapt([
    'Nile|The Nile,Amazon|The Amazon,Mississippi|Missouri|Mississippi Missouri|Missouri River,Yangtze|Chang Jiang',
    'Congo|Zaire,Yellow River|Huang He|Yellow,Mekong|Lancang Jiang,Rio Grande|Rio Bravo,Volga',
    'Brahmaputra|Yarlung Tsangpo,Indus,Lena,Mackenzie,Niger,Ob|Irtysh|Ob Irtysh,Paraná|Río de la Plata,Yukon',
    'Amur|Heilong Jiang,Madeira|Mamoré,Murray–Darling|Murray|Darling,St Lawrence|Saint Lawrence|Saint Lawrence River,Shatt al-Arab|Euphrates,Yenisei|Yenisey',
    'Purús,Salween|Nu Jiang,São Francisco,Syr Darya|Naryn,Tocantins|Araguaia',
  ], entry => {
    const name = entry.split('|')[0]
    return name.endsWith(' River') ? entry : `${entry}|${name} River`
  })),
  prompt('currency', 'Name a currency used by a country', [
    'US dollar|Dollar|Dollars|US Dollars|American Dollar|United States Dollar|USD,Euro|Euros|EUR,Pound sterling|Pound|Pounds|British Pound|British Pounds|British Pound Sterling|Sterling|GBP,Japanese yen|Yen|JPY,Chinese yuan|Yuan|Renminbi|Chinese Renminbi|RMB|CNY,Indian rupee|Rupee|Rupees|Indian Rupees|INR,Mexican peso|Peso|Pesos|Mexican Pesos|MXN',
    'Canadian dollar|CAD|Loonie,Australian dollar|AUD,Swiss franc|Franc|Francs|CHF,South Korean won|Won|Korean Won|KRW,Brazilian real|Real|Reais|BRL,Russian ruble|Ruble|Rouble|Russian Rouble|RUB,Thai baht|Baht|THB,Turkish lira|Lira|TRY,South African rand|Rand|ZAR,New Zealand dollar|NZD,Emirati dirham|UAE Dirham|Dirham|AED,Swedish krona|Krona|Kronor|SEK',
    'Argentine peso|Argentinian Peso|ARS,Colombian peso|COP,Czech koruna|Koruna|Czech Crown|CZK,Danish krone|Krone|Danish Crown|DKK,Egyptian pound|EGP,Hong Kong dollar|HKD,Hungarian forint|Forint|HUF,Icelandic króna|ISK,Indonesian rupiah|Rupiah|IDR,Israeli new shekel|Shekel|New Shekel|Israeli Shekel|Sheqel|ILS,Malaysian ringgit|Ringgit|MYR,Nigerian naira|Naira|NGN,Norwegian krone|Norwegian Crown|NOK,Pakistani rupee|PKR,Philippine peso|Philippine Piso|Piso|PHP,Polish złoty|Zloty|PLN,Saudi riyal|Riyal|SAR,Singapore dollar|SGD,New Taiwan dollar|Taiwan Dollar|Taiwanese Dollar|TWD,Vietnamese đồng|Dong|VND,Kenyan shilling|Shilling|KES,Kuwaiti dinar|Dinar|KWD',
    'Afghan afghani|Afghani|AFN,Algerian dinar|DZD,Bangladeshi taka|Taka|BDT,Belarusian ruble|Belarusian Rouble|BYN,Chilean peso|CLP,Costa Rican colón|Colon|CRC,Cuban peso|CUP,Dominican peso|DOP,Ghanaian cedi|Cedi|GHS,Iranian rial|Rial|IRR,Iraqi dinar|IQD,Jamaican dollar|JMD,Jordanian dinar|JOD,Kazakhstani tenge|Tenge|KZT,Lebanese pound|LBP,Moroccan dirham|MAD,Nepalese rupee|Nepali Rupee|NPR,North Korean won|KPW,Omani rial|OMR,Panamanian balboa|Balboa|PAB,Peruvian sol|Sol|Nuevo Sol|PEN,Qatari riyal|QAR,Romanian leu|Leu|Lei|RON,Serbian dinar|RSD,Sri Lankan rupee|LKR,Tanzanian shilling|TZS,Ukrainian hryvnia|Hryvnia|Hryvna|UAH,Venezuelan bolívar|Bolivar|VES,West African CFA franc|CFA Franc|CFA|XOF,Central African CFA franc|XAF,East Caribbean dollar|XCD,Fijian dollar|Fiji Dollar|FJD,Guatemalan quetzal|Quetzal|GTQ,Haitian gourde|Gourde|HTG,Cambodian riel|Riel|KHR,Mongolian tögrög|Tugrik|Togrog|Tugrug|MNT',
    'Albanian lek|Lek|ALL,Angolan kwanza|Kwanza|AOA,Armenian dram|Dram|AMD,Azerbaijani manat|Manat|AZN,Bahamian dollar|BSD,Bahraini dinar|BHD,Barbadian dollar|Barbados Dollar|BBD,Belize dollar|BZD,Bhutanese ngultrum|Ngultrum|BTN,Bolivian boliviano|Boliviano|BOB,Bosnian convertible mark|Convertible Mark|Bosnia and Herzegovina Convertible Mark|BAM,Botswana pula|Pula|BWP,Brunei dollar|BND,Burundian franc|BIF,Cape Verdean escudo|Cabo Verde Escudo|Escudo|CVE,Comorian franc|KMF,Congolese franc|CDF,Djiboutian franc|DJF,Eritrean nakfa|Nakfa|ERN,Ethiopian birr|Birr|ETB,Gambian dalasi|Dalasi|GMD,Georgian lari|Lari|GEL,Guinean franc|GNF,Guyanese dollar|GYD,Honduran lempira|Lempira|HNL,Kyrgyzstani som|Kyrgyz Som|Som|KGS,Lao kip|Laotian Kip|Kip|LAK,Lesotho loti|Loti|Maloti|LSL,Liberian dollar|LRD,Libyan dinar|LYD,Macedonian denar|Denar|MKD,Malagasy ariary|Ariary|MGA,Malawian kwacha|MWK,Maldivian rufiyaa|Rufiyaa|MVR,Mauritanian ouguiya|Ouguiya|MRU,Mauritian rupee|MUR,Moldovan leu|MDL,Mozambican metical|Metical|MZN,Myanmar kyat|Burmese Kyat|Kyat|MMK,Namibian dollar|NAD,Nicaraguan córdoba|Cordoba|NIO,Papua New Guinean kina|Kina|PGK,Paraguayan guaraní|Guarani|PYG,Rwandan franc|RWF,Samoan tālā|Tala|WST,São Tomé and Príncipe dobra|Dobra|STN,Seychellois rupee|Seychelles Rupee|SCR,Sierra Leonean leone|Leone|SLE,Solomon Islands dollar|SBD,Somali shilling|SOS,South Sudanese pound|SSP,Sudanese pound|SDG,Surinamese dollar|SRD,Swazi lilangeni|Lilangeni|Emalangeni|Eswatini Lilangeni|SZL,Syrian pound|SYP,Tajikistani somoni|Somoni|TJS,Tongan paʻanga|Paanga|TOP,Trinidad and Tobago dollar|Trinidad Dollar|TTD,Tunisian dinar|TND,Turkmenistani manat|Turkmen Manat|TMT,Ugandan shilling|UGX,Uruguayan peso|UYU,Uzbekistani sum|Uzbek Som|Uzbek Sum|UZS,Vanuatu vatu|Vatu|VUV,Yemeni rial|YER,Zambian kwacha|Kwacha|ZMW,Zimbabwe Gold|ZiG|ZWG,Caribbean guilder|XCG,Aruban florin|Florin|AWG,Macanese pataca|Pataca|MOP,CFP franc|XPF,Bermudian dollar|BMD,Cayman Islands dollar|KYD,Falkland Islands pound|FKP,Gibraltar pound|GIP,Saint Helena pound|St Helena pound|SHP',
  ]),
]
