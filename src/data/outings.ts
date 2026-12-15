import { prompt } from '../content'

export default [
  prompt('beach-bag', 'Name something you pack for the beach', [
    'Towel|Beach towel,Sunscreen|Sunblock|Sun cream|SPF|Sun lotion,Swimsuit|Bathing suit|Swimwear|Swim suit|Swimming costume,Sunglasses|Shades,Hat|Sun hat,Water,Beach umbrella|Umbrella,Flip flops|Sandals',
    'Sand bucket|Bucket|Pail,Shovel|Spade,Beach ball,Ball,Snacks,Food,Water bottle,Book,Beach chair|Chair,Cooler,Bikini,Swim trunks|Shorts|Trunks,Beach bag|Bag,Blanket|Beach blanket,Frisbee,Phone',
    'Goggles,Snorkel,Swimming mask|Mask,Surfboard,Boogie board|Bodyboard,Beach mat|Mat,Beach tent|Tent,Float|Floatie,Change of clothes|Clothes,Speaker,Drinks,Ice,Ice pack,Kite,Bat,Volleyball,Camera,Shoes,Comb,Lotion',
    'Lip balm|Chapstick,Sand toys|Toys,Fins|Flippers,Water shoes,Pool noodle,Swim cap,Life jacket|Life vest,Inner tube|Rubber ring,Picnic basket,Headphones,Tote bag,Cover up,Sarong,Wetsuit,Rash guard,Beach wagon|Wagon,Hammock,Trash bag,Hair tie,Beach paddle,Paddleboard',
    'Dry bag,Waterproof phone case,Shell bag,Windbreak,Sand anchor,Baby powder,Reef shoes,Beach umbrella anchor|Umbrella anchor,Beach towel clips|Towel clips,Skimboard,Sun shelter,Beach cart,Sand sifter,Swim buoy,Waterproof pouch',
  ]),
  prompt('camp-gear', 'Name a piece of camping gear', [
    'Tent,Sleeping bag,Flashlight|Torch,Backpack,Matches,Camping stove|Stove,Water bottle,Lantern',
    'Cooler,Camping chair|Chair,Rope,Hammock,Lighter,Blanket,Pillow,Sleeping pad|Sleeping mat,Tarp|Tarpaulin,Compass,Map,First aid kit,Pot,Pan,Air mattress|Air bed',
    'Headlamp|Head torch,Hiking boots|Boots,Firewood,Groundsheet,Camp table|Table,Bug spray|Insect repellent,Water filter,Camping cot|Cot,Mug,Cup,Tent peg|Peg|Stake|Tent stake,Tent pole,Grill,Gas canister,Fire starter,Mess kit,Spork,Shovel',
    'Guy line|Guy rope,Rain fly,Footprint|Tent footprint,Water purifier,Bear canister|Bear box,Bear bag,Paracord,Trekking pole|Walking pole|Hiking pole,Kettle,Camp shower,Roll mat,Camp sink,Dry bag,Stuff sack,Ground mat,Camping pillow,Folding saw,Carabiner,Water bladder,Flint,Hand warmer,Repair kit',
    'Bivy sack|Bivvy bag|Bivy,Underquilt,Top quilt,Ferro rod|Ferrocerium rod,Compression sack,Camp stool,Ridgeline,Dutch oven,Pot gripper,Inflation sack,Reflective guyline,Tick key,Water carrier,Hot tent,Foot pump,Pack liner,Storm strap',
  ]),
  prompt('fair-ride', 'Name an amusement park ride', [
    'Roller coaster|Coaster,Ferris wheel|Big wheel,Carousel|Merry go round,Bumper cars|Bumper car|Dodgems,Teacups|Tea cups ride',
    'Log flume|Flume ride,Pirate ship|Swinging ship,Drop tower|Free fall,Water slide,Ghost train,Haunted house,Swing ride|Swings,Train|Miniature train,Water ride',
    'Tilt a whirl,Scrambler,Gravitron,Funhouse,Chair swing|Wave swinger,Go karts|Karting,Lazy river,Bumper boats,Sky ride,River rapids|Rapids ride,Dark ride,Monorail,Giant slide,Sky swing,Spinning coaster',
    'Pendulum ride|Pendulum,Slingshot,Enterprise,Octopus,Music express,Wild mouse,Wooden coaster|Wooden roller coaster,Alpine coaster,Looping coaster,Simulator|Motion simulator,Flying theater,Helter skelter,Sky coaster,Observation tower,Top spin,Disko,Chairlift,Cable car,Flying carpet',
    'Rotor,Round up,Paratrooper,Himalaya,Wipeout,Zipper,Kamikaze,Whip,Tagada,Trabant|Trabant ride,Air race,Steeplechase coaster,Bobsled coaster,Inverted coaster,Spinning tunnel,Condor,Top scan,Rock o plane',
  ]),
  prompt('fair-food', 'Name a food sold at a carnival', [
    'Cotton candy|Candy floss|Fairy floss,Popcorn,Hot dog,Corn dog,Funnel cake,Ice cream,Fries|French fries|Chips',
    'Candy apple|Toffee apple,Caramel apple,Nachos,Churros,Pizza,Burger|Hamburger,Pretzel|Soft pretzel,Donut|Doughnut,Snow cone,Candy,Sausage,Soda,Lemonade',
    'Kettle corn,Fried dough,Elephant ear,Turkey leg,Corn on the cob|Corn,Onion rings,Cheeseburger,Shaved ice,Cheese fries,Fried Oreos|Deep fried Oreos,Waffle,Chicken tenders|Chicken strips,Taco,Corn chips,Chocolate,Slushie,Milkshake,Peanuts,Caramel corn|Caramel popcorn',
    'Ribbon fries,Corn fritters,Fried pickles,Fried cheese,Cheese curds,Blooming onion,Crepe,Fried chicken,BBQ|Barbecue,Fried ice cream,Chocolate banana|Frozen banana,Chili dog,Baked potato,Fudge,Apple fritter,Cheesecake,Corn in a cup,Dippin Dots,Bubble tea',
    'Walking taco,Fried butter,Fried candy bar|Deep fried candy bar,Deep fried Twinkie,Fried cheesecake,Fried dough balls,Beignet,Sausage roll,Zeppole,Kürtőskalács|Chimney cake,Elote,Langos,Potato tornado|Tornado potato,Scotch egg,Fried green tomatoes',
  ]),
  prompt('airport', 'Name something you see at an airport', [
    'Airplane|Plane|Aircraft,Runway,Luggage|Baggage,Suitcase,Gate,Passport,Ticket,Pilot,People,Security,Terminal',
    'Boarding pass,Flight attendant|Stewardess|Cabin crew|Steward,Passenger,Bag,Check in desk|Check in counter,Seat|Chair,Escalator,Sign,Security guard,Scanner,Shop,Airport bus|Bus|Airside bus,Taxi,Plane window|Window,Train,Screen,Desk,Car,Restaurant',
    'Baggage claim,Luggage carousel|Baggage carousel|Carousel,Control tower|Tower,Jet bridge|Airbridge|Jetway,Departure board|Flight board,Customs,Trolley|Luggage cart,Conveyor belt,Airline,Flight,Metal detector,X ray machine,Kiosk,Backpack,Duty free|Duty free shop,Moving walkway|Travelator,Runway lights,Coffee shop|Cafe,Information desk,Wheelchair,Police,Air traffic controller',
    'Windsock,Hangar,Tarmac,Taxiway,Apron,Fuel truck,Ground crew,Marshaller,Ground staff,Boarding gate,Gate agent,Baggage handler,Passport control,Immigration,Airline lounge|Lounge,Shuttle,Airplane wing|Wing,Propeller,Jet engine,Departure lounge,Baggage tag|Luggage tag,Boarding queue,Arrivals hall,Walkway,Helicopter,Arrival board,Jet,Charging station,Vending machine',
    'Pushback tug|Tug,Deicing truck,Chocks|Wheel chocks,Boarding stairs,Ground power unit,Catering truck,Baggage tractor,Airfield beacon,Air stairs,Air sock,Fire engine|Fire truck,Transfer desk,Jet fuel,Air cargo,Flight information display,Automated passport gate|E gate',
  ]),
  prompt('aquarium', 'Name an animal at a public aquarium', [
    'Fish,Shark,Jellyfish,Octopus,Sea turtle|Turtle,Dolphin,Clownfish,Penguin,Stingray',
    'Ray,Seahorse,Crab,Lobster,Seal,Otter|Sea otter,Starfish|Sea star,Eel,Squid,Coral,Shrimp,Goldfish,Whale,Sea lion,Pufferfish,Angelfish',
    'Manta ray,Whale shark,Hammerhead shark|Hammerhead,Moray eel,Sea anemone|Anemone,Sea urchin|Urchin,Beluga whale|Beluga,Orca|Killer whale,Manatee,Swordfish,Sardine,Tuna,Barracuda,Blue tang|Tang,Lionfish,Piranha,Koi,Catfish,Crocodile,Frog,Alligator,Axolotl,Skate',
    'Cuttlefish,Nautilus,Sea cucumber,Sea dragon,Reef shark,Nurse shark,Tiger shark,Sand tiger shark,Leopard shark,Horseshoe crab,Hermit crab,Spider crab,Pacific octopus|Giant Pacific octopus,Salamander,Blue crab,Grouper,Parrotfish,Butterflyfish,Sawfish,Moon jellyfish|Moon jelly,Sunfish,Mudskipper,Electric eel,Archerfish,Walrus,Clam,Giant clam,Boxfish,Sponge',
    'Garden eel,Leafy sea dragon,Weedy sea dragon,Chambered nautilus,Cowfish,Flashlight fish,Arapaima,Giant isopod,Chimaera,Comb jelly,Ribbon eel,Upside down jellyfish,Ratfish,Rockhopper penguin,Sea nettle,Wobbegong,Porcupinefish,Sea apple,Pipefish,Razor fish,Spotted eagle ray',
  ]),
  prompt('playground', 'Name a piece of playground equipment', [
    'Swing|Swingset|Swing set,Slide,Seesaw|Teeter totter,Monkey bars,Sandbox|Sandpit,Jungle gym',
    'Merry go round|Roundabout,Climbing frame,Climbing wall,Rope ladder,Ladder,Trampoline,Playhouse,Balance beam,Zip line,Rocking horse',
    'Tire swing|Tyre swing,Spring rider|Spring rocker,Tunnel,Tube slide,Spiral slide,Fire pole|Fireman pole,Climbing rope,Climbing net,Bridge,Rope bridge,Pull up bar,Parallel bars,Basketball hoop,Goal,Hopscotch court|Hopscotch,Spinner,Treehouse,Dome climber|Climbing dome',
    'Basket swing|Nest swing,Double slide,Roller slide,Water table,Sand table,Baby swing,Glider,Chin up bar,Climbing tower,Play tunnel,Cargo net,Stepping stones,Play fort,Rock wall,Rocking bridge,Curved slide,Disc swing,Splash pad,Swinging bridge,Chain ladder',
    'Talking tube,Activity panel,Music wall,Sensory panel,Log roll,Balance trail,Double rocker,Track ride,Wheelchair swing,Transfer platform,Climbing boulder,Rope pyramid,Spinning cup,Sand digger,Play telescope,Climbing arch,Pod swing',
  ]),
  prompt('picnic', 'Name a food you might bring on a picnic', [
    'Sandwich,Chips|Crisps,Fruit,Apple,Watermelon,Salad,Hot dog,Cookie|Biscuit,Bread,Cheese',
    'Grapes,Strawberry,Banana,Burger,Potato salad,Pasta salad,Chicken,Fried chicken,Crackers,Cake,Orange,Nuts,Carrot,Chocolate,Pizza,Wrap,Peanut butter and jelly|PBJ,Cucumber',
    'Hummus,Coleslaw,Potato chips,Pretzel,Egg,Boiled egg|Hard boiled egg,Tuna sandwich,Turkey sandwich,Cheese sandwich,Ham sandwich,BLT,Brownie,Muffin,Quiche,Peach,Berries,Cherry,Blueberry,Pineapple,Melon,Tomato,Olive,Sausage,Popcorn,Roll,Baguette,Corn',
    'Deviled eggs,Scotch egg,Sausage roll,Macaroni salad,Fruit salad,Trail mix,Granola bar,Pickle,Dip,Guacamole,Salsa,Tortilla chips,Carrot sticks,Potato,Apple pie,Pie,Pastry,Meat,Salami,Ham,Pita,Falafel,Cheesecake,Cupcake,Croissant,Celery,Pear,Plum,Nectarine,Pork pie,Watercress sandwich,Cucumber sandwich',
    'Caprese salad,Tabbouleh,Antipasto,Focaccia,Scone,Cheese board|Charcuterie board,Samosa,Empanada,Sushi,Onigiri,Dumpling,Spring roll,Pinwheel,Panini,Dates,Apricot,Pesto pasta,Prosciutto,Brie,Sourdough,Roasted chickpeas,Orzo salad,Melon balls',
  ]),
  prompt('hotel', 'Name something in a hotel room', [
    'Bed,TV|Television,Pillow,Blanket,Towel,Bathroom,Shower,Chair,Table,Lamp,Mirror,Toilet',
    'Phone|Telephone,Desk,Fridge|Refrigerator,Mini fridge,Minibar,Sink,Soap,Window,Door,Key,Sheets|Bed sheets,Closet|Wardrobe,Hanger,Light,Curtain,Carpet,Air conditioner|AC,Remote|Remote control,Safe,Couch|Sofa',
    'Shampoo,Conditioner,Bathtub|Tub,Toilet paper,Tissues,Hair dryer|Blow dryer,Iron,Ironing board,Alarm clock|Clock,Key card,Trash can|Bin,Nightstand|Bedside table,Water bottle|Bottled water,Glass,Cup,Coffee maker|Coffee machine,Kettle,Painting,Drawer,Pen,Notepad,Wall,Mattress,Light switch,Outlet,Socket,WiFi',
    'Ice bucket,Room service menu|Menu,Slippers,Bathrobe|Robe,Tea bag,Coffee,Sugar,Snacks,Fan,Toothbrush,Toothpaste,Shower cap,Lotion,Shower gel,Shower curtain,Bath mat,Thermostat,Radio,Microwave,Bible,Do not disturb sign,Duvet,Comforter,Luggage rack,Balcony,Dresser,Cushion,Rug,Hairbrush,Clock radio,Washcloth',
    'Sewing kit,Shoe horn,Shine cloth,Laundry bag,Trouser press,Blackout curtain,Door chain,Door peephole|Peephole,Fire escape plan,Smoke detector,Towel rail,Welcome note,Turndown chocolate,Stationery,Travel adapter,Vanity kit,Tissue box,Shaving kit,Shower drain,Coaster,Concierge directory',
  ]),
  prompt('wedding', 'Name something you see at a wedding', [
    'Bride,Groom,Wedding cake|Cake,Wedding dress|Dress,Ring|Wedding ring|Wedding band,Flowers,Guests,Bouquet,People,Bridesmaid,Suit',
    'Best man,Groomsman,Maid of honor,Flower girl,Ring bearer,Veil,Tuxedo|Tux,Music,Dance floor,Chairs,Tables,Food,Drinks,Champagne,Photographer,Officiant,Priest,Church,Altar,Kiss,Couple',
    'Invitation,Confetti,Petals,Vows,DJ,Band,Dancing,Decorations,Arch,Wedding arch,Candles,Centerpiece,Champagne glass,Toast,Speech,Tie,Bow tie,Train,Garter,Reception,Bride and groom,Family,Parents,Friends,Camera,Limousine|Limo,Wedding planner,Aisle,Guest book,Gift|Present,Dinner,Bridal party',
    'Boutonniere,Corsage,Flower crown,Photo booth,Place card,Seating chart,Wedding favors,Ring pillow,Wedding party,Minister,Rabbi,Pastor,Videographer,First dance,Rice,Sparklers,Newlyweds,Balloons,Bubbles,Honeymoon car,Marriage certificate,Marriage license,Tablecloth,Napkin,Buffet,Cake topper,Heels,Bridal veil,Usher,Page boy',
    'Chuppah,Mandap,Mehndi|Henna,Garland,Bridal sash,Flower wall,Unity candle,Handfasting cord,Wedding register,Wedding program,Bustle,Flower basket,Vow book,Table number,Champagne tower,Cake stand,Bridal tiara,Money envelope,Getaway car,Flower arch',
  ]),
]
