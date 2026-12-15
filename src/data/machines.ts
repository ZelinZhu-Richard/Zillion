import { prompt } from '../content'

export default [
  prompt('boat', 'Name a type of boat or ship', [
    'Sailboat|Sailing boat|Sailer,Yacht,Canoe,Kayak,Speedboat,Rowboat|Rowing boat,Cruise ship,Ferry,Ship',
    'Fishing boat,Motorboat,Submarine,Raft,Dinghy,Catamaran,Sailing ship,Pirate ship,Houseboat,Cargo ship,Tugboat|Tug,Jet ski,Steamboat',
    'Gondola,Longboat,Barge,Ocean liner,Container ship,Tanker,Oil tanker,Schooner,Life boat|Lifeboat,Pontoon boat|Pontoon,Hovercraft,Paddle boat,Sloop,Powerboat,Fishing trawler|Trawler,Dragon boat,Skiff,Paddleboard',
    'Galleon,Clipper,Longship,Galley,Brig,Barque|Bark,Ketch,Trimaran,Airboat,Icebreaker,Hydrofoil,Dhow,Junk,Outrigger,Inflatable boat,Catboat,Water taxi,Pedalo,Canal boat,Narrowboat,Steamship,Paddle steamer,Lightship,Superyacht,Surfboat,Flatboat',
    'Caravel,Sampan,Coracle,Pirogue,Dugout canoe|Dugout,Felucca,Brigantine,Dory,Yawl,Cutter,Punt,Whaleboat,Keelboat,Xebec,Carrack,Garvey,Scow,Pram,Proa,Trireme,Windjammer,Lugger,Fireboat,Hard chine skiff',
  ]),
  prompt('flying-machine', 'Name a machine or vehicle that flies', [
    'Airplane|Plane|Aeroplane,Helicopter|Chopper,Jet,Hot air balloon,Drone,Rocket',
    'Glider,Spaceship|Spacecraft,Blimp,Airship|Dirigible,Hang glider,Satellite,Airliner|Passenger plane|Jet liner,Balloon,Private jet,Space shuttle',
    'Biplane,Zeppelin,Seaplane,Paraglider,Propeller plane,Airbus,Boeing,Jetpack,UAV,Ultralight,Small plane,Helicopter drone,Paper airplane|Paper plane,Model airplane|Model plane,Remote control plane|RC plane,Weather balloon',
    'Autogyro|Gyrocopter,Quadcopter,Floatplane,Cargo plane,Freighter,Sailplane,Space probe,Space station,Shuttle,Monoplane,Triplane,Concorde,Microlight,Regional jet,Paramotor,Powered parachute,Cessna,Aerostat,Tiltrotor,Turboprop,Flying boat,Flying car,Kite',
    'Ornithopter,Gas balloon,Cluster balloon,Amphibious aircraft,Amphibious plane,Rotorcraft,Hexacopter,Octocopter,Rocket plane,Skiplane,Space capsule,Air taxi,Human powered aircraft,Solar plane,Canard aircraft,Ground effect vehicle',
  ]),
  prompt('car-part', 'Name a part of a car', [
    'Engine,Wheel,Tire|Tyre,Steering wheel,Door,Seat,Window,Brake,Mirror,Hood|Bonnet,Trunk|Boot',
    'Windshield|Windscreen,Bumper,Pedal,Gas pedal|Accelerator,Seat belt,Headlight,Battery,Roof,Dashboard,Transmission,Radio,Motor,Exhaust,Airbag,Horn,Windshield wiper|Wiper,Brake pedal',
    'Clutch,Rearview mirror,Side mirror,Turn signal|Indicator|Blinker,Taillight,Brake light,Gas tank|Fuel tank,Gearshift|Gear stick|Shifter,Gearbox,Spark plug,Axle,Fender,License plate|Number plate,Radiator,Alternator,Glove box,Sunroof,Hubcap,Air filter,Oil filter,Air conditioner|AC,Speedometer,Muffler,Exhaust pipe',
    'Carburetor,Timing belt,Timing chain,Crankshaft,Piston,Valve,Cylinder,Starter motor|Starter,Flywheel,Suspension,Shock absorber,Strut,Spring,Grille,Chassis,Frame,Driveshaft,Catalytic converter,Spoiler,Brake pad,Brake disc,Brake caliper,Handbrake|Parking brake,Odometer,Tachometer,Cup holder,Headrest,Center console,Sun visor,Door handle,Wheel rim|Rim,Seat cushion,Jack,Spare tire',
    'Differential,Connecting rod,Camshaft,Oil pan,Water pump,Fuel injector,Intake manifold,Turbocharger,Intercooler,Serpentine belt,Distributor,Tie rod,Ball joint,Steering rack,Stabilizer bar|Sway bar,Steering column,Head gasket,Oxygen sensor,Wheel bearing,Control arm,ABS sensor,Master cylinder,Quarter panel,Distributor cap,Ignition coil',
  ]),
  prompt('car-brand', 'Name a car brand', [
    'Toyota,Ford,Honda,BMW,Tesla,Mercedes Benz|Mercedes|Benz,Ferrari,Lamborghini,Audi,Chevrolet|Chevy',
    'Hyundai,Kia,Nissan,Mazda,Subaru,Volkswagen|VW,Porsche,Bugatti,Jeep,Dodge,Lexus,Volvo,Suzuki,Jaguar,Rolls Royce,McLaren,Bentley',
    'GMC,Acura,Buick,Cadillac,Chrysler,Lincoln,Fiat,Mitsubishi,Land Rover,Mini,Peugeot,Renault,Citroën,Alfa Romeo,Aston Martin,Maserati,Infiniti,Lotus,Smart,Skoda,Saab,Scion',
    'Rivian,Lucid|Lucid Motors,Polestar,BYD,Tata,Genesis,Opel,Vauxhall,Seat,Cupra,MG,Dacia,Isuzu,Daihatsu,Geely,Koenigsegg,Pagani,Lancia,Datsun,DeLorean,Oldsmobile,Pontiac,Saturn,Mercury,Hummer,Ram,Shelby,Proton,Mahindra,Fisker,Alpine,Maybach,Range Rover',
    'Rimac,Spyker,Morgan,Nio,Xpeng,VinFast,Chery,Great Wall,Haval,Zeekr,Lada,Holden,Rover,Triumph,Jensen,Packard,Plymouth,Studebaker,AMC,Hudson,Tucker,De Tomaso,Caterham,TVR,Abarth,Daewoo,Perodua,Maruti Suzuki,Rezvani,Pininfarina,Wiesmann,Changan,Hongqi,Faraday Future',
  ]),
  prompt('bike-part', 'Name a part of a bicycle', [
    'Wheel,Tire|Tyre,Pedal,Handlebar|Handle bars,Chain,Seat|Saddle,Brake,Frame',
    'Gear,Bell,Spoke,Basket,Light,Reflector,Brake lever,Handle,Grip,Kickstand,Front wheel,Back wheel|Rear wheel,Axle,Rim',
    'Seat post,Chainring,Fork,Crank,Crank arm,Shifter,Derailleur,Inner tube|Tube,Valve,Hub,Brake pad,Rear rack|Rack,Fender|Mudguard,Brake cable,Brake disc,Headlight,Sprocket,Stem,Handlebar tape',
    'Headset,Bottom bracket,Cassette,Freewheel,Top tube,Down tube,Seat tube,Head tube,Chainstay,Seatstay,Chain guard,Brake caliper,Disc rotor,Bearing,Rear derailleur,Front derailleur,Valve cap,Brake hood,Water bottle cage|Bottle cage,Pannier,Rear light,Rear shock,Disc brake',
    'Dropout,Spoke nipple,Quick release,Thru axle,Jockey wheel,Freehub,Cotter pin,Bar end,Presta valve,Schrader valve,Steerer tube,Seat clamp,Cable housing,Chain tensioner,Brake boss,Bash guard,Seat rail,Toe clip,Crown race,Derailleur hanger,Bottom bracket shell',
  ]),
  prompt('heavy-machine', 'Name a machine used on a building site', [
    'Crane,Bulldozer|Dozer,Excavator|Digger,Truck,Dump truck,Cement mixer|Concrete mixer,Drill',
    'Forklift|Fork truck,Tractor,Backhoe,Loader,Jackhammer,Steamroller|Road roller,Concrete truck|Cement truck,Power saw,Saw',
    'Tower crane,Mobile crane,Loader backhoe|Backhoe loader,Skid steer,Bobcat,Front end loader,Roller,Concrete pump,Compactor,Grader,Generator,Air compressor,Cherry picker,Scissor lift,Hoist,Power drill,Wheel loader,Welder',
    'Paver,Asphalt paver,Concrete vibrator,Plate compactor,Trencher,Telehandler,Mini excavator,Dump trailer,Wheelbarrow,Table saw,Circular saw,Angle grinder,Impact driver,Rotary hammer,Pile driver,Water pump,Crawler crane,Boom lift,Track loader',
    'Scraper,Motor grader,Articulated dump truck,Crawler tractor,Concrete screed,Power trowel,Asphalt roller,Soil compactor,Rammer,Trench roller,Concrete cutter,Drilling rig,Pallet jack,Material lift,Concrete grinder,Rebar bender,Site dumper,Boring machine,Rock crusher',
  ]),
  prompt('computer-part', 'Name a computer part or accessory', [
    'Mouse,Keyboard,Monitor|Screen|Display,CPU|Processor,RAM|Memory,Hard drive|HDD,Motherboard,GPU|Graphics card|Video card,Laptop charger|Charger',
    'Printer,Speaker,Headphones,Webcam,Microphone|Mic,Mouse pad,Fan,USB drive|Thumb drive|Flash drive|USB stick,SSD|Solid state drive,Cable,Power supply|PSU,Case,Battery,Trackpad|Touchpad',
    'Headset,Router,Modem,Scanner,USB cable,HDMI cable,Power cord,Power adapter,Sound card,Network card,Chip,Port,USB port,Heat sink,CPU cooler,CD drive,DVD drive,External hard drive,Joystick,Controller,Stylus,Touchscreen,USB hub,Graphics tablet,Docking station,WiFi adapter',
    'Cooling pad,Optical drive,Card reader,Capture card,Ethernet cable,Memory card,SD card,External SSD,Bluetooth adapter,Trackball,NVMe drive,Storage drive,Floppy drive,Floppy disk,Laptop stand,Wrist rest,Power button,Speaker cable,Projector,VR headset,Web camera cover,Monitor stand,CPU fan,Expansion card,Ribbon cable',
    'Thermal paste,CMOS battery,Bus,PCIe slot,RAM slot,CPU socket,Chipset,Power switch,SATA cable,KVM switch,DisplayPort cable,RAID controller,Water block,Radiator,Case fan,Gamepad,Mechanical switch,Keycap,Network adapter,Uninterruptible power supply|UPS,Smart card reader,Thunderbolt dock,Dongle',
  ]),
  prompt('battery', 'Name something that runs on batteries', [
    'Phone|Cell phone|Mobile phone|Smartphone,Remote|Remote control,Flashlight|Torch,Clock,Watch,Toy,Laptop,Car',
    'Camera,Radio,Alarm clock,Mouse,Keyboard,Headphones,Earbuds,TV remote,Electric toothbrush,Calculator,Game controller|Controller,Tablet,iPad,iPhone,Electric car,Light,Drone,Speaker',
    'Smoke detector,Doorbell,Smartwatch,Wireless mouse,Wireless keyboard,Toy car,Robot,Handheld console,Walkie talkie,Hearing aid,Electric razor,Trimmer,Power bank,Game Boy,Nintendo Switch,Electric bike|E bike,Scooter,Electric scooter,Power drill,Drill,Digital camera,Digital watch,Scale,Portable fan,Fan,Microphone,Thermometer',
    'Cordless vacuum,Robot vacuum,Handheld vacuum,Shaver,Headlamp,Lantern,Wireless headphones,Bluetooth speaker,Electric skateboard,Remote control car|RC car,Door lock,Key fob,Wireless charger,Pager,Portable radio,Camping light,E reader|Kindle,Electric guitar pedal,Camera flash,Electric wheelchair,Light up shoes,Fitbit,Fitness tracker,Wireless microphone,Drone controller',
    'Bike light,Metronome,Stud finder,Multimeter,Kitchen scale,Parking meter,Portable projector,Electric screwdriver,Electric lawn mower,Digital caliper,Digital piano,Motion sensor,Garage door opener,Digital compass,Label maker,Travel clock,Electric milk frother,Handheld GPS,Solar garden light,Stylus,Digital voice recorder',
  ]),
  prompt('wheels', 'Name something with wheels', [
    'Car,Bike|Bicycle,Truck,Bus,Train,Skateboard,Motorcycle|Motorbike,Scooter,Cart',
    'Roller skates,Wheelchair,Shopping cart|Shopping trolley,Plane|Airplane|Aeroplane,Stroller|Pram,Tractor,Tricycle,Van,Taxi|Taxi cab|Cab,Rollerblades|Inline skates,Wheelbarrow,Wagon,Chair,Office chair,Boat trailer,Trailer',
    'Ambulance,Fire truck,Police car,Go kart,ATV,Unicycle,Segway,Roller coaster,Hot dog cart,Trolley,Lawn mower,Suitcase,Luggage,Skates,Shopping basket,Desk chair,Shopping buggy,Crane,Forklift|Fork truck,Wheelie bin,Garbage truck,Garbage can,Dolly,Hand truck,Pickup truck,SUV,Minivan,Jeep,Toy car',
    'Rickshaw,Tuk tuk,Golf cart,Race car,Electric bike,Tram,Subway,Locomotive,Carriage,Chariot,Truck trailer,Baby walker,Hospital bed,Gurney,Handcart,Moving cart,Toolbox,Vacuum cleaner,Floor cleaner,Kitchen cart,Rolling suitcase,Food truck,Limousine,Combine harvester,Excavator,Dump truck,Cement mixer,Roller bag,Motorhome|RV',
    'Baggage cart,Flatbed,Rolling ladder,Minecart,Wheelie chair,Caster board,Roller derby skate,Pallet jack,Rollator,Wheel dolly,Hay wagon,Airport tug,Mail cart,Shopping caddy,Log cart,Bar cart,Skate shoe,Stretcher,Stagecoach,Land yacht,Shopping carrier,Moving dolly,Room service cart',
  ]),
  prompt('rotating', 'Name something that spins', [
    'Top|Spinning top,Wheel,Fan,Earth,Ball,Fidget spinner,Tire|Tyre,Planet,Globe',
    'Washing machine,Dryer,Ceiling fan,Merry go round|Carousel,Ferris wheel,Record,Record player,Turntable,Windmill,Wind turbine,Tornado,Hula hoop,Propeller,Coin,Spinner,CD',
    'Yo yo,Frisbee,Blender,Motor,Drill,Drill bit,Bicycle wheel,Rotor,Helicopter blade,Helicopter,Galaxy,Sun,Moon,Ice skater,Figure skater,Dancer,Ballerina,Roulette wheel,Office chair,Swivel chair,Pinwheel,Turbine,Catherine wheel,DVD,Hard drive,Wheel of fortune',
    'Gyroscope,Salad spinner,Lazy Susan,Potter’s wheel,Steering wheel,Clock hand,Fan blade,Car wheel,Wheelchair wheel,Racing tire,Centrifuge,Disco ball,Turnstile,Revolving door,Spinning wheel,Tumble dryer drum,Microwave plate,Waterwheel,Basketball,Football,Baseball,Bowling ball,Hoop,Hurricane,Whirlpool,Weather vane|Wind vane',
    'Flywheel,Crankshaft,Axle,Bearing,Disk drive,Cassette reel,Fishing reel,Bobbin,Spindle,Spinning jenny,Rubik’s cube,Whirligig,Diabolo,Tornado funnel,Neutron star,Pulsar,Black hole,Space station,Comet,Asteroid,Grinding wheel,Rotisserie,Fly fishing reel,Lathe',
  ]),
]
