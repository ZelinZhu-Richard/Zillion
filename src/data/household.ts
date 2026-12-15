import { prompt } from '../content'

export default [
  prompt('kitchen-tool', 'Name a kitchen utensil', [
    'Fork,Spoon,Knife,Spatula,Whisk,Tongs,Ladle,Chopsticks',
    'Peeler|Vegetable peeler|Potato peeler,Grater|Cheese grater,Can opener|Tin opener,Measuring cup,Measuring spoon,Wooden spoon,Teaspoon,Tablespoon,Rolling pin,Strainer,Colander,Cutting board|Chopping board,Pot,Pan,Scissors|Kitchen scissors',
    'Bottle opener,Corkscrew,Sieve,Slotted spoon,Potato masher|Masher,Garlic press,Pizza cutter,Ice cream scoop,Scoop,Brush|Pastry brush,Flipper|Turner,Butter knife,Chef knife|Chefs knife,Paring knife,Bread knife,Chopping knife,Skimmer,Serving spoon,Salad tongs,Funnel,Timer,Kitchen scale,Thermometer',
    'Zester,Microplane,Spreader,Apple corer,Melon baller,Pastry cutter,Cookie cutter,Cheese slicer,Meat tenderizer,Mallet,Skewer,Baster,Salad spinner,Citrus juicer|Juicer,Potato ricer,Jar opener,Egg slicer,Tea strainer,Spider,Pastry bag|Piping bag,Soup spoon,Fish slice,Tea infuser,Mortar,Pestle,Trivet',
    'Mandoline,Reamer,Dough scraper|Bench scraper,Egg separator,Cherry pitter,Butter curler,Flour sifter,Spurtle,Mezzaluna,Offset spatula,Tomato huller,Pastry wheel,Crinkle cutter,Food mill,Herb stripper,Spiralizer,Wire skimmer,Ravioli stamp,Pasta server',
  ]),
  prompt('appliance', 'Name a household appliance', [
    'Refrigerator|Fridge,Oven,Microwave,Toaster,Washing machine|Washer,Dryer|Tumble dryer,Dishwasher,Stove|Cooker,TV|Television,Vacuum cleaner|Vacuum|Hoover',
    'Blender,Kettle,Air fryer,Freezer,Fan,Air conditioner|AC,Coffee maker|Coffee machine,Hair dryer|Blow dryer,Iron,Mixer,Heater,Rice cooker,Toaster oven',
    'Slow cooker|Crockpot,Pressure cooker,Food processor,Juicer,Water heater,Electric toothbrush,Humidifier,Dehumidifier,Air purifier,Stand mixer,Electric kettle,Grill,Deep fryer,Sewing machine,Espresso machine,Water dispenser,Radiator,Electric shaver,Electric stove,Garbage disposal,Coffee grinder,Hot plate',
    'Bread maker|Bread machine,Ice maker,Ice cream maker,Waffle iron|Waffle maker,Hand blender|Immersion blender,Electric blanket,Hair straightener,Curling iron,Range hood|Extractor fan,Space heater,Robot vacuum,Steam cleaner,Sandwich press,Steamer,Ceiling fan,Cooktop,Mini fridge,Convection oven,Popcorn maker,Water cooler,Carpet cleaner',
    'Food dehydrator|Dehydrator,Yogurt maker,Milk frother,Sous vide machine|Sous vide,Water softener,Wine fridge|Wine cooler,Clothes steamer,Floor polisher,Electric griddle,Oil diffuser,Electric skillet,Electric can opener,Induction hob,Bottle warmer,Vacuum sealer,Air circulator,Drawer dishwasher',
  ]),
  prompt('bathroom', 'Name something kept in a bathroom', [
    'Toothbrush,Toothpaste,Towel,Soap,Toilet paper|Toilet roll,Shampoo,Toilet,Shower,Sink,Mirror',
    'Conditioner,Razor,Hairbrush|Brush,Comb,Floss|Dental floss,Mouthwash,Washcloth,Bathtub|Bath|Tub,Deodorant,Lotion,Body wash,Makeup,Hair dryer,Hand soap,Tissue,Cream,Cotton swab|Q tip',
    'Plunger,Toilet brush,Bath mat,Shower curtain,Face wash,Moisturizer,Shaving cream,Perfume,Scale,Toilet seat,Hand towel,Toothbrush holder,Toilet cleaner,Loofah,Sponge,Cotton ball,Medicine,First aid kit,Trash can|Bin,Robe|Bathrobe,Shower gel,Toiletries,Hair gel,Nail clipper,Hair tie',
    'Bath bomb,Bath salts,Bubble bath,Shower cap,Shower head,Shower caddy,Toothpick,Tweezers,Eye drops,Contact lenses,Contact solution,Hairspray,Shaver,Trimmer,Toner,Serum,Makeup remover,Face towel,Mouth guard,Hair straightener,Hair clip,Lip balm,Sunscreen,Nail file,Rubber duck,Soap dish,Air freshener,Toilet paper holder,Towel rack,Cabinet,Bidet,Cup,Faucet|Tap',
    'Pumice stone,Tongue scraper,Water flosser,Cuticle oil,Exfoliating glove,Beard oil,Shaving brush,Drain stopper,Drain snake,Bath pillow,Squeegee,Bath oil,Bath fizzer,Shower liner,Shower stool,Dental wax,Floss pick,Tooth powder,Bobby pin,Hair roller,Soap dispenser',
  ]),
  prompt('cleaning', 'Name a cleaning tool or product', [
    'Broom,Mop,Vacuum|Vacuum cleaner,Sponge,Soap,Bleach,Detergent,Brush,Duster',
    'Dustpan,Rag,Cloth,Paper towel,Bucket,Wipes,Gloves,Scrub brush,Toilet brush,Dish soap|Dishwashing liquid,Window cleaner|Glass cleaner,Laundry detergent,Spray bottle,Disinfectant,Water,All purpose cleaner',
    'Microfiber cloth,Feather duster,Squeegee,Steel wool,Scouring pad,Toothbrush,Baking soda,Vinegar,Polish,Furniture polish,Floor cleaner,Carpet cleaner,Steam cleaner,Stain remover,Dish brush,Toilet cleaner,Disinfecting wipes,Hand sanitizer,Air freshener,Swiffer,Dishwasher tablet',
    'Lemon juice,Drain cleaner,Dust mop,Lint roller,Magic eraser,Grout brush,Pressure washer,Plunger,Degreaser,Dust cloth,Robot vacuum,Tile cleaner,Car wash soap,Chamois,Scouring powder,Oven cleaner,Carpet shampoo,Fabric softener,Descaler,Rubber gloves,Bottle brush,Shammy cloth,Scraper',
    'Oxygen bleach,Carpet sweeper,Cobweb brush,Toilet pumice,Deck brush,Spin mop,Steam mop,Melamine sponge,Enzyme cleaner,Drain auger,Keyboard brush,Vacuum crevice tool,Pipe cleaner,Blind duster,Ultrasonic cleaner',
  ]),
  prompt('toy', 'Name a toy you can play with', [
    'Doll,Teddy bear,Ball,Toy car|Car,Blocks|Building blocks,Lego,Puzzle,Action figure,Stuffed animal|Soft toy',
    'Yo yo,Top|Spinning top,Kite,Train|Toy train,Robot,Truck|Toy truck,Dollhouse,Jump rope|Skipping rope,Hula hoop,Marbles,Frisbee,Play dough|Play doh,Slime,Board game,Model plane,Remote control car|RC car',
    'Rubber duck,Rocking horse,Bubble wand|Bubbles,Building bricks,Stuffed bear,Puppet,Toy phone,Figurine,Jack in the box,Jigsaw puzzle,Rubiks cube,Spinning wheel,Tricycle,Bicycle,Scooter,Train set,Play kitchen,Tea set,Toy soldier,Dinosaur,Toy boat,Playhouse,Slinky,Fidget spinner,Wooden blocks,Toy piano,Water balloon',
    'Kaleidoscope,Sand pail,Rattle,Pull toy,Construction set,Dominoes,Wind up toy,Stacking rings,Finger puppet,Hand puppet,Glider,Bouncy ball,Pinwheel,Beanbag,Toy drum,Plushie,Magnetic tiles,Etch a Sketch,Race track,Pop it,Pogo stick,Model kit,Shape sorter,Sand shovel,Stuffed bunny,Stuffed dog',
    'Kendama,Diabolo,Cup and ball,Jacob’s ladder,Marionette,Spinning plate,Magnetic drawing board,Viewfinder,Yo yo ball,Wooden railway,Potato stamp,Jackstraws|Pick up sticks,Spinning drum,Tangram,Nesting dolls,Marble run,Busy board,Pop up book,Toy loom',
  ]),
  prompt('garden-tool', 'Name a gardening tool or supply', [
    'Shovel,Rake,Hose|Garden hose,Spade,Watering can,Gloves|Gardening gloves,Hoe,Trowel,Seeds,Soil',
    'Wheelbarrow,Pot|Flower pot,Compost,Fertilizer,Pruners|Pruning shears|Secateurs,Shears,Water,Sprinkler,Lawn mower|Mower,Garden fork|Fork,Mulch,Planter,Pitchfork,Scissors',
    'Hedge trimmer,Weeder,Hand rake,Hand fork,Potting soil,Peat moss,Plant food,Seed tray,Plant pot,Trellis,Stake,Twine,Bucket,Leaf blower,Hedge shears,Loppers,Compost bin,Sprayer,Weed killer,Strimmer|String trimmer|Weed whacker,Watering wand,Plant label,Netting',
    'Kneeling pad|Kneeler,Dibber|Dibble,Pruning saw,Mattock,Edger,Cultivator,Rototiller|Tiller,Bulb planter,Manure,Perlite,Gravel,Sand,Topsoil,Grow bag,Hanging basket,Grow light,Drip line,Garden cart,Garden scissors,Leaf rake,Tomato cage,Seedling tray,Rooting powder,Soaker hose,Soil tester',
    'Soil thermometer,Transplanter,Cloche,Cold frame,Propagator,Coir,Vermiculite,Hand cultivator,Border fork,Potting bench,Garden sieve,Lawn aerator,Daisy grubber,Water butt,Rain barrel,Plant tie,Landscape fabric,Hori hori,Root trainer',
  ]),
  prompt('light-source', 'Name something that gives off light', [
    'Sun,Lamp,Light bulb|Bulb|Lightbulb,Candle,Fire,Flashlight|Torch,Star,Light,Phone,TV|Television',
    'Lantern,Lightning,LED,Firefly|Lightning bug,Screen,Computer,Headlight,Streetlight,Match,Lighter,Neon sign,Glow stick,Laser,Flame,Flash,Sunlight,Firework',
    'Lighthouse,Campfire,Bonfire,Fireplace,Desk lamp,Night light,Traffic light,Chandelier,Monitor,Projector,Headlamp,Glow worm,Lava,Volcano,Sparkler,Spark,Christmas lights,Fairy lights,Smartphone,Tablet,Laptop,Neon light,Fluorescent tube,Spotlight,Torchlight',
    'Aurora|Northern lights,Meteor|Shooting star,Comet tail,Supernova,Galaxy,Plasma ball,Glow in the dark paint,Lava lamp,LED strip,Brake light,Camera flash,Candle flame,Strobe light,Disco light,Light fixture,Oil lamp,Gas lamp,Electric arc,Halogen lamp,Anglerfish,Jellyfish,Squid,Bioluminescent plankton,Hot metal,Ember',
    'Pulsar,Quasar,Red giant,White dwarf,Neutron star,Blacklight|UV lamp,Phosphorescent paint,Exit sign,Glow fungus|Foxfire,Comb jelly,Firefly squid,Dinoflagellate,Deep sea lanternfish|Lanternfish,Electric spark,Arc lamp,Magnesium flare,Bioluminescent algae,St Elmo’s fire,Glowing coal',
  ]),
  prompt('clothes', 'Name an item of clothing', [
    'Shirt,T shirt,Jeans,Pants|Trousers,Dress,Skirt,Shorts,Socks,Jacket,Sweater|Jumper,Shoes,Hat',
    'Hoodie,Coat,Blouse,Top,Underwear,Bra,Scarf,Gloves,Tank top,Vest,Suit,Tie,Leggings,Cardigan,Sweatshirt,Sweatpants,Pajamas|Pyjamas,Boots,Sneakers,Cap,Belt',
    'Swimsuit|Bathing suit,Bikini,Blazer,Robe,Bathrobe,Overalls,Jumpsuit,Romper,Onesie,Polo shirt,Uniform,Tracksuit,Raincoat,Windbreaker,Stockings,Tights,Bodysuit,Beanie,Mittens,Boxers,Briefs,Slippers,Long sleeve shirt,Tuxedo,Gown,Crop top,Flannel,Sandals,Flip flops',
    'Kimono,Sari|Saree,Kilt,Poncho,Tunic,Corset,Camisole,Slip,Nightgown,Turtleneck,Waistcoat,Bow tie,Trench coat,Parka,Puffer jacket,Peacoat,Denim jacket,Cargo pants,Chinos,Culottes,Capris,Apron,Leotard,Kaftan,Shawl,Headscarf,Wrap dress,Halter top,Bomber jacket,Lab coat,Fleece,Skort',
    'Bolero,Doublet,Dirndl,Lederhosen,Yukata,Cheongsam|Qipao,Hanbok,Dhoti,Kurta,Hakama,Sarong,Cravat,Ascot,Cummerbund,Anorak,Tabard,Petticoat,Bloomers,Knickerbockers,Smock,Guayabera,Henley,Peplum top,Salwar kameez,Dashiki,Chiton',
  ]),
  prompt('fastener', 'Name something that holds things together', [
    'Glue,Tape,Nail,Screw,Staple,Paper clip,Pin,String,Rope,Magnet',
    'Bolt,Nut,Zipper|Zip,Button,Rubber band,Clip,Clamp,Hook,Velcro,Thread,Tie,Knot,Stapler,Zip tie|Cable tie,Chain,Safety pin,Binder clip|Foldback clip',
    'Adhesive,Duct tape|Duck tape,Super glue,Hot glue,Double sided tape,Elastic,Elastic band,Twine,Wire,Hair tie,Clothespin|Clothes peg,Ribbon,Belt,Buckle,Strap,Rivet,Clasp,Latch,Lock,Hinge,Hook and loop,Tack,Thumbtack|Pushpin,Glue stick',
    'Epoxy,Wood glue,Masking tape,Electrical tape,Cement,Mortar,Solder,Weld,Stitch,Seam,Needle and thread,Snap|Press stud,Carabiner,Padlock,Washer,Dowel,Anchor,Bracket,Glue gun,Brooch,Cloth clip,Hair clip,Bobby pin,Shoelace,Butterfly clip,Split pin',
    'Cotter pin,Toggle bolt,Wood dowel,Brad,Spring clamp,C clamp,Hose clamp,Hook and eye,Turnbuckle,Locknut,Wing nut,Retaining ring|Circlip,Hook and loop tape,Contact cement,Resin,Sealant,Hook clasp,Eyelet,Grommet,Cable clamp,Wood joint,Dovetail',
  ]),
  prompt('laundry', 'Name something used to do laundry', [
    'Washing machine|Washer,Dryer|Tumble dryer,Detergent|Laundry detergent,Water,Soap,Basket|Laundry basket,Iron',
    'Fabric softener|Softener|Fabric conditioner,Bleach,Dryer sheet,Clothesline,Hanger,Hamper,Clothespin|Clothes peg|Peg,Ironing board,Stain remover,Detergent pod|Laundry pod,Washing powder',
    'Drying rack|Clothes horse,Clothes rack,Laundry bag,Dryer ball,Hot water,Cold water,Bucket,Sink,Washboard,Steam,Steamer,Vinegar,Baking soda,Liquid detergent,Dish soap,Lint roller,Starch',
    'Mesh bag,Delicates bag,Garment bag,Wool dryer ball,Scent beads,Color catcher,Stain stick,Stain spray,Scrub brush,Wash tub,Folding board,Laundry chute,Lint filter,Lint trap,Wash bag,Bar soap,Oxygen bleach,Fabric spray,Measuring cup',
    'Bluing|Laundry bluing,Wringer,Mangle,Washing soda,Soap flakes,Wash ball,Soap nuts,Enzyme cleaner,Enzyme detergent,Laundry sanitizer,Garment steamer,Stain brush,Clothes press,Ironing spray,Pressing cloth,Collapsible hamper,Sock clip',
  ]),
]
