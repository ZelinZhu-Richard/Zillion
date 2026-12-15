import { prompt } from '../content'

export default [
  prompt('landform', 'Name a type of landform', [
    'Mountain,Hill,Valley,Island,Plateau,Plain,Volcano,Canyon,Desert',
    'Peninsula,Beach,Cliff,Cave,Dune|Sand dune,Ridge,Gorge,Delta,Glacier,Mountain range,Cape,Coast,Archipelago',
    'Mesa,Butte,Waterfall,Basin,Fjord,Reef,Atoll,Ravine,Slope,Peak,Crater,Pass,Marsh,Swamp,Wetland,Coastal plain,Bluff,Coastline,Highland,Lowland,Prairie,Steppe',
    'Isthmus,Spit,Sandbar,Headland,Tombolo,Escarpment,Barrier island,Sea stack,Caldera,Gully,Hollow,Sinkhole,Cavern,Arch,Natural bridge,Inlet,Alluvial fan,Floodplain,Riverbank,Valley floor,Estuary,Meander,Summit,Rift valley,River delta',
    'Drumlin,Moraine,Esker,Cirque,Arête,Karst,Knoll,Inselberg,Seamount,Mudflat,Tidal flat,Ria,Outwash plain,Yardang,Drift plain,Ox bow lake,Horst,Graben,Badlands,Hoodoo,Cuesta,Tor,Lava field,Shield volcano,Cinder cone,Coral island',
  ]),
  prompt('water-body', 'Name a type of body of water', [
    'Lake,Ocean,River,Sea,Pond,Stream,Pool',
    'Bay,Gulf,Creek,Canal,Reservoir,Waterfall,Lagoon,Spring,Brook,Swamp',
    'Strait,Channel,Cove,Harbor|Harbour,Inlet,Estuary,Sound,Marsh,Hot spring,Waterway,Tributary,Wetland,Fjord,Waterhole|Watering hole,Delta,Swamp lake',
    'Bight,Loch,Tarn,Glacial lake,Water basin,Salt lake,Swimming pool,Artificial lake|Man made lake,Oxbow lake,Tidal pool|Tide pool|Rock pool,Backwater,Bayou,Moat,Rapids,Bog,Slough,Sea inlet,Reef lagoon',
    'Billabong,Reservoir lake,Millpond,Kettle lake,Crater lake,Caldera lake,Plunge pool,Vernal pool,Headwater,Rivulet,Runnel,Arroyo,Firth,Arm of the sea,Rock basin,Sea loch,Spring pool',
  ]),
  prompt('rock-mineral', 'Name a rock or mineral', [
    'Granite,Quartz,Marble,Diamond,Gold,Coal,Limestone,Salt,Iron',
    'Sandstone,Slate,Obsidian,Chalk,Silver,Copper,Amethyst,Ruby,Emerald,Sapphire,Rock salt,Crystal,Shale',
    'Basalt,Pumice,Mica,Pyrite|Fools gold,Calcite,Feldspar,Flint,Graphite,Opal,Jade,Iron ore,Magnetite,Gypsum,Clay,Agate,Topaz,Hematite|Haematite,Quartzite,Talc,Turquoise,Garnet',
    'Gneiss,Schist,Dolomite,Halite,Malachite,Olivine,Andesite,Gabbro,Peridot,Citrine,Selenite,Magnesite,Galena,Sulfur|Sulphur,Fluorite,Corundum,Zircon,Jasper,Mudstone,Pegmatite,Granodiorite,Scoria,Rhyolite,Chert,Onyx,Conglomerate,Kimberlite',
    'Labradorite,Rutile,Bauxite,Chalcopyrite,Cinnabar,Azurite,Sodalite,Beryl,Serpentine,Aragonite,Apatite,Barite,Monazite,Biotite,Orthoclase,Kaolinite,Amazonite,Kaolin,Peridotite,Phyllite,Anorthosite,Travertine,Tuff,Breccia,Diorite,Chalcedony,Muscovite,Hornblende,Sylvite,Zeolite,Andalusite,Greenschist',
  ]),
  prompt('night-sky', 'Name something visible in the night sky', [
    'Moon,Star,Planet,Cloud,Airplane|Plane,Shooting star|Meteor,Satellite',
    'Mars,Jupiter,Venus,Constellation,Milky Way,Comet,UFO,Lightning,Fireworks,Galaxy,North Star|Polaris,Full moon',
    'Saturn,Mercury,Aurora|Northern lights|Aurora borealis,Big Dipper,Little Dipper,Orion,Drone,Helicopter,Space station|ISS|International Space Station,Asteroid,Red moon|Blood moon,Crescent moon,Meteor shower,Lunar eclipse,Spacecraft,Rocket,Nebula,Bat,Owl,Firefly,Balloon,Chinese lantern|Sky lantern',
    'Uranus,Neptune,Sirius,Andromeda galaxy,Orion’s belt,Ursa Major,Ursa Minor,Pleiades,Evening star,Supermoon,Half moon,Gibbous moon,Blue moon,Starlink,Southern lights|Aurora australis,Southern Cross,Scorpius,Cassiopeia,Andromeda,Betelgeuse,Vega,Canopus,Supernova,Fireball,Airship,Bird,Contrail',
    'Zodiacal light,Airglow,Magellanic Clouds,Large Magellanic Cloud,Small Magellanic Cloud,Perseids,Leonids,Orion nebula,Crab nebula,Double star,Star cluster,Open cluster,Globular cluster,Comet Halley|Halley’s comet,Earthshine,Arcturus,Deneb,Altair,Antares,Rigel,Procyon,Capella,Aldebaran,Regulus,Spica,Noctilucent clouds,Moonbow,Lunar halo,Iridium flare',
  ]),
  prompt('plant-part', 'Name a part of a plant', [
    'Leaf|Leaves,Root,Stem,Flower,Petal,Seed,Branch,Trunk',
    'Bark,Fruit,Bud,Thorn,Pollen,Stalk,Vine,Blade,Twig,Bulb,Blossom',
    'Stamen,Pistil,Anther,Stigma,Sepal,Vein,Node,Pod,Seed pod,Needle,Cone,Frond,Fern leaf,Taproot,Root hair,Spine,Shoot,Ovary,Nectar,Leaflet,Tuber',
    'Style,Filament,Carpel,Ovule,Petiole,Tendril,Rhizome,Runner,Internode,Bud scale,Crown,Canopy,Heartwood,Sapwood,Xylem,Phloem,Stoma|Stomata,Chloroplast,Seed coat,Cotyledon,Pith,Root cap,Lamina,Sheath',
    'Meristem,Receptacle,Peduncle,Pedicel,Bract,Calyx,Corolla,Radicle,Plumule,Endosperm,Cambium,Corm,Stolon,Stipule,Rachis,Midrib,Lenticel,Sporangium,Inflorescence,Spadix,Spathe,Rootstock,Guard cell,Cuticle,Trichome,Flag leaf,Nectary',
  ]),
  prompt('habitat', 'Name a natural habitat', [
    'Forest,Ocean,Desert,Jungle,Rainforest,River,Lake,Sea,Mountain,Pond',
    'Grassland,Swamp,Beach,Arctic,Tundra,Savanna|Savannah,Cave,Coral reef,Reef,Marsh,Meadow,Woodland,Stream,Tree,Water',
    'Wetland,Prairie,Plain,Valley,Island,Mangrove,Taiga,Ice cap,Antarctica,Coast,Rock pool,Estuary,Lagoon,Tropical rainforest,Temperate forest,Deep sea,Sea floor,Cliff,Field,Burrow,Creek,Bush,Soil,Rock,Tree hollow,Freshwater,Shore',
    'Coniferous forest,Deciduous forest,Boreal forest,Kelp forest,Seagrass bed,Steppe,Salt marsh,Bog,Fen,Peatland,Heathland,Scrubland,Shrubland,Chaparral,Alpine meadow,Temperate rainforest,Cloud forest,Tide pool,Sand dune,Riverbank,Rocky shore,Glacier,Canopy,Canyon,Waterfall,Delta,Understory,Coral atoll,Mudflat',
    'Hydrothermal vent,Abyssal plain,Mangrove swamp,Seamount,Vernal pool,Intertidal zone,Ocean trench,Polar desert,Arctic tundra,Alpine tundra,Monsoon forest,Bamboo forest,Floodplain,Temperate grassland,Riparian zone,Reed bed,Freshwater marsh,Coastal dune,Salt flat,Rock crevice,Scree slope',
  ]),
  prompt('farm-animal', 'Name an animal raised on a farm', [
    'Cow|Cattle,Pig|Swine|Hog,Chicken,Sheep,Horse,Goat,Duck',
    'Rooster|Cock,Hen,Bull,Donkey,Turkey,Lamb,Goose|Geese,Dog,Rabbit,Chick,Pony,Calf|Calves,Piglet',
    'Alpaca,Llama,Ox|Oxen,Cat,Goat kid|Kid,Ram,Ewe,Bee|Honeybee,Fish,Deer,Buffalo,Quail,Mule,Boar,Sow,Steer,Drake,Duckling,Foal,Heifer',
    'Ostrich,Emu,Yak,Camel,Bison,Water buffalo,Guinea fowl,Pheasant,Peacock|Peafowl,Gander,Pigeon,Mare,Stallion,Dairy cow,Angus,Holstein,Merino,Reindeer,Trout,Salmon,Tilapia,Catfish,Shrimp,Oyster,Mink',
    'Silkworm,Snail,Earthworm,Mussel,Crayfish,Clam,Lobster,Red deer,Elk|Wapiti,Guinea pig,Rhea,Chinchilla,Angora rabbit,Dromedary,Bactrian camel,Angora goat,Highland cow,Potbelly pig,Miniature horse,Shetland pony,Cricket,Mealworm,Carp,Abalone',
  ]),
  prompt('shell-animal', 'Name an animal with a shell', [
    'Turtle,Tortoise,Snail,Crab,Clam,Oyster,Lobster',
    'Hermit crab,Sea turtle,Mussel,Scallop,Shrimp,Prawn,Armadillo,Conch,Terrapin',
    'Nautilus,Abalone,Crayfish|Crawfish,Barnacle,Horseshoe crab,Sea snail,Garden snail,Semi slug,Box turtle,Snapping turtle,Cockle,Periwinkle,Whelk,Langoustine,Sea urchin',
    'Limpet,Cowrie,Chiton,Geoduck,Giant clam,Sea scallop,Scampi,King crab,Blue crab,Spider crab,Loggerhead turtle|Loggerhead,Green sea turtle|Green turtle,Painted turtle,Galapagos tortoise,Hermit land crab,Freshwater mussel,Land snail,Apple snail,Water snail,Woodlouse|Pill bug',
    'Chambered nautilus,Tusk shell,Razor clam,Quahog,Butter clam,Coquina,Keyhole limpet,Queen conch,Turban snail,Cone snail,Olive snail,Moon snail,Pea crab,Decorator crab,Slipper lobster,Hawksbill turtle|Hawksbill,Red eared slider,Olive ridley turtle,Desert tortoise,Aldabra giant tortoise',
  ]),
  prompt('underground', 'Name something found underground', [
    'Dirt|Soil,Rock,Water,Worm|Earthworm,Root,Gold,Coal,Oil,Diamond,Bone',
    'Fossil,Treasure,Mole,Bug,Ant,Tunnel,Subway|Metro,Pipe,Mine,Cave,Stone,Lava,Sand,Mineral,Metal,Gem,Gas,Coffin',
    'Magma,Silver,Copper,Iron,Crystal,Groundwater,Natural gas,Gravel,Clay,Dinosaur bone,Beetle,Grub,Potato,Carrot,Onion,Rabbit,Burrow,Gopher,Mouse,Rat,Snake,Termite,Nest,Seed,Bulb,Basement,Train,Cable,Sewer,Drain,Body,Skull,Skeleton,Grave',
    'Aquifer,Water table,Bedrock,Granite,Quartz,Emerald,Ruby,Uranium,Ore,Iron ore,Gold nugget,Salt,Limestone,Shale,Sandstone,Geode,Petroleum,Sewer pipe,Water pipe,Pipeline,Manhole,Bunker,Cellar,Catacomb,Cavern,Well,Underground river,Underground lake,Subway station,Power line,Wire,Tree root,Badger,Prairie dog,Groundhog,Chipmunk,Cicada,Fungus',
    'Truffle,Mycelium,Radish,Turnip,Beet,Garlic,Ginger,Peanut,Sweet potato,Tuber,Rhizome,Buried treasure,Time capsule,Archaeological site,Artifact,Amber,Opal,Sapphire,Amethyst,Zinc,Tin,Nickel,Lithium,Coal seam,Fault line,Septic tank,Root cellar,Storm drain,Mine shaft,Stalactite,Stalagmite,Geothermal spring,Permafrost,Centipede,Millipede',
  ]),
  prompt('natural-hazard', 'Name a natural hazard', [
    'Earthquake,Tornado,Hurricane,Flood,Tsunami,Volcano|Volcanic eruption,Wildfire|Forest fire|Bushfire,Storm',
    'Lightning,Drought,Blizzard,Landslide,Avalanche,Thunderstorm,Cyclone,Typhoon,Fire,Heat wave',
    'Hail,Hailstorm,Snowstorm,Ice storm,Dust storm,Sandstorm,Mudslide,Flash flood,Storm surge,Sinkhole,Tropical storm,Rockslide,Aftershock,Extreme heat,Heavy rain,Strong wind,High wind,Cold wave',
    'Waterspout,Tropical cyclone,Rip current,Rogue wave,Earth tremor,Monsoon,Storm tide,Windstorm,Grass fire,Meteor strike,Asteroid impact,Solar flare,Solar storm,Coastal flooding,Coastal erosion,Rockfall,Debris flow,Dust devil,Freezing rain,Permafrost thaw',
    'Pyroclastic flow,Lahar,Volcanic ash,Lava flow,Glacial lake outburst flood,Ice jam,Geomagnetic storm,Limnic eruption,Seiche,Storm swell,Downburst,Microburst,Derecho,Fire whirl,Fire tornado,Ground subsidence,Soil liquefaction,Haboob,Polar vortex,Whiteout,Extreme cold,Iceberg',
  ]),
]
