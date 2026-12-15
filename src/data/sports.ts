import { prompt } from '../content'

// Each row goes from a familiar answer to a harder-to-recall one.
// Share spellings across related prompts while ranking for each question.
type TierRows = [string, string, string, string, string]
const ball: TierRows = [
  'Football|Soccer|Association football,Basketball,Tennis,Baseball,American football|Gridiron|NFL football,Golf,Volleyball',
  'Cricket,Rugby|Rugby union,Table tennis|Ping pong,Softball,Bowling|Ten pin bowling,Handball|Team handball,Field hockey|Hockey,Dodgeball,Beach volleyball',
  'Lacrosse,Water polo,Pool|Billiards|Pocket billiards,Squash,Netball,Pickleball,Kickball,Polo,Snooker,Racquetball|Racketball,Mini golf|Miniature golf|Putt putt,Rugby league,Rounders',
  'Padel,Croquet,Gaelic football,Australian rules football|Aussie rules|AFL,Futsal,Bocce|Bocce ball,Floorball,Four square,Bowls|Lawn bowls,Hurling,Rugby sevens|Rugby 7s,Bandy,Stickball,Beach soccer|Beach football,Canadian football,Street hockey,Beach tennis,Streetball',
  'Sepak takraw|Kick volleyball,Korfball,Goalball,Bossaball,Pétanque,Tchoukball,Jai alai,Shinty,Teqball,Pesäpallo|Finnish baseball,Camogie,Footvolley,Underwater rugby,Fistball,Roller soccer,Kin ball,Real tennis|Court tennis,Polocrosse,Elephant polo,Water basketball',
]
const winter: TierRows = [
  'Ice hockey,Figure skating|Ice skating,Snowboarding|Snowboard,Alpine skiing|Skiing|Downhill skiing|Alpine ski',
  'Curling,Ski jumping|Ski jump,Speed skating|Long track speed skating',
  'Bobsleigh|Bobsled|Bobsledding|Bobsleighing,Cross-country skiing|Cross country ski|XC skiing|Nordic skiing,Luge',
  'Skeleton,Freestyle skiing|Freestyle ski,Biathlon',
  'Nordic combined,Short track speed skating|Short track|Short track skating',
]
const water: TierRows = [
  'Swimming|Swim,Surfing|Surf,Diving|Dive',
  'Water polo,Kayaking|Kayak,Sailing|Sail,Rowing,Canoeing|Canoe,Water skiing|Waterski|Waterskis,Scuba diving|Scuba,Snorkeling|Snorkelling',
  'Windsurfing,Paddleboarding|Stand up paddleboarding|SUP,Synchronized swimming|Synchronised swimming|Artistic swimming|Synchro,Wakeboarding,Jet skiing|Jet ski,Kitesurfing|Kiteboarding,Rafting|Whitewater rafting,Bodyboarding|Boogie boarding,Open water swimming|Marathon swimming',
  'Dragon boat racing|Dragon boating|Dragon boat,Freediving,Cliff diving,Water aerobics|Aqua aerobics,High diving,Canoe slalom|Kayak slalom,Canoe sprint|Sprint canoe|Sprint kayaking,Yacht racing|Yachting,Synchronized diving|Synchronised diving,Powerboat racing|Powerboating,Skimboarding,Sea kayaking,Slalom water skiing,Wakesurfing,Kayak polo|Canoe polo',
  'Underwater hockey|Octopush,Underwater rugby,Hydrofoil surfing|Foil surfing,Wing foiling|Wing surfing,Finswimming,Surfski|Surfski paddling,Outrigger canoeing|Outrigger racing|Va’a,Barefoot water skiing|Barefoot skiing,Wake skating,Whitewater slalom|Whitewater canoeing,Water volleyball|Pool volleyball,Aquathlon,Flowriding,Bodysurfing,Surf lifesaving|Surf rescue,Ice swimming,Riverboarding|Hydrospeed',
]

export default [
  prompt('sport', 'Name a sport', [
    ball[0] + ',Swimming,Running|Run,Boxing,Ice hockey,Skiing|Alpine skiing,Gymnastics,Track and field|Track|Athletics',
    ball[1] + ',Cycling|Biking|Bike riding,Surfing,Skateboarding|Skateboard,Skating|Ice skating,Wrestling,Badminton,Karate,Snowboarding,Figure skating,Martial arts,Diving,Dancing|Dance,Climbing|Rock climbing|Sport climbing,Rowing,Car racing|Auto racing|Motor racing|Motorsport|Racing,Formula One|Formula 1|F1,Sprinting',
    ball[2] + ',Curling,Fencing,Judo,Taekwondo,Archery,Sailing,Kayaking,Canoeing,Ballet,Cheerleading|Cheer,Horse racing,Equestrian|Horse riding|Horseback riding,Marathon|Marathon running,Weightlifting|Olympic weightlifting,Triathlon,Ski jumping,Speed skating,Darts,Chess,Ultimate frisbee|Ultimate|Frisbee,Disc golf|Frisbee golf,Mountain biking,BMX,Ice climbing,Roller skating,Tumbling,Artistic gymnastics,Rhythmic gymnastics,Esports|Competitive gaming,Mixed martial arts|MMA,Box lacrosse,Rollerblading|Inline skating,Jogging,Hiking,Windsurfing|Sailboarding',
    ball[3] + ',Roller derby,Bouldering,Parkour,Powerlifting,Bodybuilding,Sumo|Sumo wrestling,Muay Thai,Kickboxing,Kung fu,Jiu-jitsu|Jujutsu|Jujitsu,Brazilian jiu jitsu|BJJ,Cross country skiing|XC skiing|Nordic skiing,Bobsleigh|Bobsled|Bobsledding,Luge,Freestyle skiing,Trampolining|Trampoline,Long jump,High jump,Pole vault|Pole vaulting,Hurdles|Hurdling,Decathlon,Shot put,Discus|Discus throw,Karting|Go karting,Speed climbing,Dressage,Show jumping,Cross country|Cross country running,Freerunning,Kitesurfing|Kiteboarding,Artistic swimming|Synchronized swimming|Synchronised swimming,Wakeboarding,Water skiing,Skydiving,Scuba diving,Rafting|Whitewater rafting,Bodyboarding,Jet ski|Jet skiing,Paddleboarding|Stand up paddleboarding,Obstacle course racing,Speedway,Rally racing|Rallying,Breaking|Breakdancing',
    ball[4] + ',Kabaddi,Skeleton,Nordic combined,Biathlon,Roller hockey,Underwater hockey|Octopush,Dragon boat racing|Dragon boating,Speed skateboarding,Heptathlon,Race walking|Race walk,Orienteering,Duathlon,Pentathlon|Modern pentathlon,Underwater football,Freediving,Canoe slalom,Slacklining,Chess boxing,Wheelchair rugby,Capoeira,Kendo,Boccia,Blind football,Speedcubing,Skijoring,Wushu,Aikido,Cheese rolling,Trail running,Sport stacking|Cup stacking,Tricking',
  ]),
  prompt('ball-sport', 'Name a sport played with a ball', ball),
  prompt('water-sport', 'Name a sport played in or on water', water),
  prompt('winter-olympics', 'Name a Winter Olympic discipline as of 2022', winter),

  // Include historical and translated city names for the same host.
  prompt('olympic-host', 'Name an Olympic host city through 2024', [
    'Paris,London,Tokyo,Beijing|Peking,Los Angeles|LA|Los Angeles CA,Athens',
    'Sydney,Rio de Janeiro|Rio,Barcelona,Rome|Roma,Berlin,Vancouver,Atlanta,Salt Lake City|SLC',
    'Seoul,Moscow|Moskva,Montreal,Mexico City|Ciudad de México|CDMX,Munich|München,Melbourne,Stockholm,Amsterdam,Sochi,Calgary,Oslo',
    'PyeongChang|Pyeongchang county|Pyeongchang South Korea,Turin|Torino,Nagano,St Louis|Saint Louis,Helsinki,Sapporo,Lake Placid,Antwerp|Antwerpen|Anvers,Sarajevo,Lillehammer',
    "Innsbruck,Albertville,Chamonix|Chamonix Mont Blanc,St Moritz|Saint Moritz,Grenoble,Cortina d’Ampezzo|Cortina,Garmisch-Partenkirchen|Garmisch|Ga Pa,Squaw Valley|Olympic Valley",
  ]),
  prompt('world-cup-host', "Name a men's FIFA World Cup host through 2022", [
    'Brazil|Brasil,Qatar,United States|USA|US|America|United States of America,Germany|West Germany|Deutschland',
    'France,Mexico,South Africa|RSA,Russia,England|UK|United Kingdom|Britain',
    'Italy|Italia,Spain|España,Japan|Nippon,Argentina,South Korea|Korea Republic|Republic of Korea|Korea',
    'Uruguay,Chile',
    'Switzerland|Schweiz|Suisse,Sweden|Sverige',
  ]),
  prompt('nba-team', 'Name an NBA team', [
    'Los Angeles Lakers|Lakers|LA Lakers,Chicago Bulls|Bulls|Chicago,Golden State Warriors|Warriors|GSW|Golden State|Dubs,Boston Celtics|Celtics|Boston,Miami Heat|Heat|Miami',
    'New York Knicks|Knicks|New York|NY Knicks,Los Angeles Clippers|Clippers|LA Clippers,Toronto Raptors|Raptors|Toronto,Dallas Mavericks|Mavericks|Mavs|Dallas,Phoenix Suns|Suns|Phoenix,Milwaukee Bucks|Bucks|Milwaukee',
    'Brooklyn Nets|Nets|Brooklyn,Houston Rockets|Rockets|Houston,Denver Nuggets|Nuggets|Denver,Cleveland Cavaliers|Cavaliers|Cavs|Cleveland,Philadelphia 76ers|76ers|Sixers|Philly|Philadelphia|Philadelphia Sixers|Philly Sixers,San Antonio Spurs|Spurs|San Antonio,Oklahoma City Thunder|Thunder|OKC|Oklahoma City|OKC Thunder',
    'Atlanta Hawks|Hawks|Atlanta,Minnesota Timberwolves|Timberwolves|Wolves|Minnesota,Detroit Pistons|Pistons|Detroit,Sacramento Kings|Kings|Sacramento,Indiana Pacers|Pacers|Indiana,Orlando Magic|Magic|Orlando,Utah Jazz|Jazz|Utah',
    'New Orleans Pelicans|Pelicans|New Orleans|Pels,Memphis Grizzlies|Grizzlies|Grizz|Memphis,Charlotte Hornets|Hornets|Charlotte,Portland Trail Blazers|Blazers|Trail Blazers|Portland|Portland Blazers,Washington Wizards|Wizards|Washington|Washington DC',
  ]),
  prompt('premier-league', 'Name a Premier League club from 1992 to 2025', [
    'Manchester United|Man United|Man Utd|Manchester Utd|Man U|MUFC|United,Manchester City|Man City|MCFC|City,Arsenal|Gunners|Arsenal FC,Liverpool|Liverpool FC|LFC,Chelsea|Chelsea FC|CFC',
    'Tottenham Hotspur|Tottenham|Spurs|Tottenham Hotspurs,Newcastle United|Newcastle|Newcastle Utd|NUFC,Everton|Everton FC,Aston Villa|Villa|AVFC,Leicester City|Leicester,West Ham United|West Ham|West Ham Utd',
    'Leeds United|Leeds|Leeds Utd,Fulham|Fulham FC,Brighton & Hove Albion|Brighton and Hove Albion|Brighton,Crystal Palace|Palace|CPFC,Wolverhampton Wanderers|Wolves|Wolverhampton,Southampton|Saints,Nottingham Forest|Forest|Nottm Forest,Brentford|Brentford FC,Bournemouth|AFC Bournemouth,Burnley|Burnley FC,Sunderland|Sunderland AFC',
    'Sheffield United|Sheffield Utd,Blackburn Rovers|Blackburn,Norwich City|Norwich,Watford|Watford FC,West Bromwich Albion|West Brom|WBA,Stoke City|Stoke,Bolton Wanderers|Bolton,Ipswich Town|Ipswich,Hull City|Hull,Cardiff City|Cardiff,Swansea City|Swansea,Queens Park Rangers|QPR,Middlesbrough|Boro,Portsmouth|Pompey,Luton Town|Luton,Birmingham City|Birmingham,Derby County|Derby,Wigan Athletic|Wigan',
    'Sheffield Wednesday|Sheff Wed,Oldham Athletic|Oldham,Swindon Town|Swindon,Blackpool|Blackpool FC,Barnsley|Barnsley FC,Coventry City|Coventry,Reading|Reading FC,Wimbledon|Wimbledon FC,Bradford City|Bradford,Huddersfield Town|Huddersfield,Charlton Athletic|Charlton',
  ]),

  prompt('athletics-event', 'Name an event in track and field', [
    '100m|100|100 meters|100 metres|100m sprint|100 meter dash|100 metre dash|100m dash|Sprint|Sprinting,Long jump|Broad jump,High jump,200m|200|200 meters|200 metres|200m dash|200 meter dash|200 metre dash,Marathon',
    '400m|400|400 meters|400 metres|400m dash|400 meter dash|400 metre dash,800m|800|800 meters|800 metres,Relay|Relay race,Hurdles|Hurdling,Pole vault|Pole vaulting,Shot put',
    '1500m|1500|1500 meters|1500 metres,5000m|5000|5k|5km|5000 meters|5000 metres|5 kilometers,10000m|10000|10k|10km|10000 meters|10000 metres|10 kilometers,Discus throw|Discus,Triple jump|Hop skip and jump,Javelin throw|Javelin,Hammer throw|Hammer,4x100m relay|4x100|4x100m|4x100 relay|4 by 100,4x400m relay|4x400|4x400m|4x400 relay|4 by 400,Mile run|Mile|1 mile,Race walking|Race walk|Speed walking',
    'Decathlon,Heptathlon,Steeplechase|3000m steeplechase,100m hurdles|100 meter hurdles|100 metre hurdles,110m hurdles|110 meter hurdles|110 metre hurdles,400m hurdles|400 meter hurdles|400 metre hurdles,60m|60 meters|60 metres|60m dash,3000m|3000|3k|3km,20km race walk|20km walk|20k walk|20k race walk,Half marathon,Two mile run|2 mile|2 mile run|Two mile,1600m|1600,3200m|3200',
    '60m hurdles|60 meter hurdles|60 metre hurdles,Indoor pentathlon|Pentathlon,Distance medley relay|Distance medley|DMR,Sprint medley relay|Sprint medley|SMR,4x800m relay|4x800|4x800m|4x800 relay,4x200m relay|4x200|4x200m|4x200 relay,Mixed 4x400m relay|Mixed relay|Mixed 4x400,50km race walk|50k walk|50km walk,35km race walk|35km walk,Marathon race walk mixed relay|Race walk relay,Weight throw,1000m|1000|1km,600m|600,2000m|2000|2km',
  ]),
  prompt('tennis-term', 'Name a tennis shot or scoring term', [
    'Serve|Service,Ace,Love|Zero,Deuce,Forehand,Backhand,Volley,Point,Game,Set,Match',
    'Advantage|Ad,Fault,Double fault,Smash|Overhead smash|Overhead,Lob,Drop shot,Slice,Backhand volley,Match point,Game point,Set point,Tiebreak|Tiebreaker,Break point,Return|Return of serve',
    'Topspin,Winner,Let,Groundstroke,Passing shot,Forehand volley,Forehand slice,Backhand slice,Fifteen|15,Thirty|30,Forty|40,Love all|0 all|0 0,Double bagel,Bagel|6 0,Break|Service break|Break of serve,Hold|Hold serve,First serve,Second serve,Foot fault,Flat serve,Half volley',
    'Ad in,Ad out,Chip,Chip and charge,Backspin|Underspin,Down the line,Cross court,Inside out forehand,Kick serve,Slice serve,Underarm serve|Underhand serve,Drop volley,Approach shot,Two handed backhand|Double handed backhand,One handed backhand|Single handed backhand,Defensive lob,Tweener,Unforced error,Forced error,Mini break,Super tiebreak|Match tiebreak,Golden set,Breadstick|6 1',
    'Buggy whip forehand|Buggy whip,Drive volley|Swinging volley,Topspin lob,No ad|No ad scoring,Golden point|Deciding point,Squash shot,American twist serve|Twist serve,Half volley lob,Inside in forehand,Reverse forehand,Sneak attack by Roger|SABR,Skyhook,Shank,Body serve,Off forehand,Can opener serve',
  ]),

  prompt('board-game', 'Name a board game', [
    'Monopoly,Chess,Checkers|Draughts,Scrabble,Clue|Cluedo,Snakes and Ladders|Chutes and Ladders|Snakes & Ladders|Chutes & Ladders,Sorry|Sorry game,Battleship',
    'Risk,The Game of Life|Game of Life|Life,Catan|Settlers of Catan|The Settlers of Catan,Connect Four|Connect 4,Candy Land,Guess Who,Ludo,Backgammon,Operation,Pictionary,Trivial Pursuit,Mouse Trap,Trouble,Go,Chinese checkers|Chinese chequers',
    'Ticket to Ride,Carcassonne,Pandemic,Sequence,Parcheesi|Pachisi,Reversi|Othello,Mancala,Boggle,Yahtzee,Cribbage,Cranium,Balderdash,Taboo,Codenames,Blokus,The Game of the Goose|Game of the Goose,Mastermind,Stratego,Mahjong,Scotland Yard,The Resistance,Scattergories,Articulate,Aggravation,Clank,Shogi,Xiangqi|Chinese chess',
    'Wingspan,Azul,King of Tokyo,Dixit,Splendor,7 Wonders|Seven Wonders,Puerto Rico,Agricola,Terraforming Mars,Root,Cascadia,The Castles of Burgundy|Castles of Burgundy,Power Grid,Scythe,Small World,Axis and Allies|Axis & Allies,Twilight Imperium,Gloomhaven,Spirit Island,Betrayal at House on the Hill|Betrayal,Forbidden Island,Kingdomino,Evergreen,Everdell,Quoridor,Qwirkle,Patchwork,Labyrinth,Carrom,Rummikub,Hive,The Game of Scotland Yard Junior|Scotland Yard Junior,Carcassonne Junior,Ticket to Ride Europe,Railroad Ink,Sorry Sliders,Acquire,The Crew,Monopoly Junior',
    "Crokinole,Nine men's morris|Mills,Hnefatafl,Tafl,Senet,The Royal Game of Ur|Royal Game of Ur,Brass Birmingham|Brass,Brass Lancashire,Concordia,Viticulture,Great Western Trail,El Grande,Through the Ages,Ark Nova,Terra Mystica,Gaia Project,Food Chain Magnate,A Feast for Odin,Wyrmspan,Cathedral,The Red Cathedral,The Isle of Cats|Isle of Cats,The Quest for El Dorado|Quest for El Dorado,Lost Ruins of Arnak,Heat Pedal to the Metal|Heat,Klask,Tigris and Euphrates|Tigris & Euphrates,Tsuro,Mysterium,Chess960|Fischer random chess,Abalone,Quarto,Hex",
  ]),
  prompt('card-game', 'Name a card game', [
    'Poker,Uno,Go Fish|Fish,Blackjack|21|Twenty one,Solitaire|Patience,War',
    "Crazy Eights|Crazy 8s|Crazy 8,Hearts,Spades,Rummy,Gin rummy|Gin,Old Maid,Bridge|Contract bridge,Texas hold’em|Hold em|Texas poker,Snap,Memory|Concentration|Pairs,President,Exploding Kittens",
    'Euchre,Cribbage|Crib,Speed,Spoons,Slapjack,Cheat|Bluff|I doubt it,Canasta,FreeCell,Spider Solitaire|Spider,Omaha|Omaha poker,Five card draw|5 card draw,Seven card stud|7 card stud,Whist,Solitaire Klondike|Klondike,Magic the Gathering|Magic|MTG,Pokémon TCG|Pokemon cards|Pokemon trading card game,Yu Gi Oh|Yu Gi Oh TCG,Dominion,Phase 10|Phase Ten,Skip Bo,The Game,Set,Dobble|Spot It,Happy Families,Apples to Apples,The Mind,Sushi Go,Monopoly Deal,Love Letter,Thirty one|31,Cheating Moth',
    'Pinochle,Baccarat,Sevens|7s|Fan Tan,Durak,Scopa,Briscola,Mau Mau,Big Two|Big 2,Oh Hell,Palace,Trash|Garbage,Golf,Spit,Chemin de Fer,Pitch|Setback,500|Five Hundred,Egyptian Ratscrew|Egyptian Rat Slap|ERS,Rummy 500|500 Rummy,Indian rummy,Coup,Hanabi,The Crew,Fluxx,Munchkin,Bang,The Great Dalmuti,Gloom,Unstable Unicorns,Saboteur,Forty Thieves,Pyramid Solitaire|Pyramid,Double solitaire,French tarot|Tarot,Kings in the corner|Kings Corners,Regicide',
    'Piquet,Écarté,Bezique,Skat,Doppelkopf,Schafkopf,Schnapsen,Sheepshead,Sheng Ji,Tichu,Haggis,Belote,Preferans,Klaverjas,Mus,Truco,Escoba,Teen Patti|Three cards,Daifugō,Dou dizhu|Fight the landlord,Koi Koi,Cassino|Casino,Kalooki,Chase the Ace,Cat in the Box,The Fox in the Forest|Fox in the Forest,Scout,Lost Cities,Jaipur,Arboretum,Star Realms,Race for the Galaxy,6 nimmt|Take 5,No Thanks,The Bottle Imp,Innovation,Bohnanza,Skull King',
  ]),
  prompt('playground-game', 'Name a game kids play at recess', [
    'Tag|It|Tig,Catch,Hide and seek|Hide n seek|Hide & seek,Hopscotch,Football|Soccer,Basketball,Dodgeball,Jump rope|Skipping|Skipping rope|Rope skipping',
    'Four square|4 square,Kickball,Red light green light|Green light red light,Red Rover,Freeze tag|Stuck in the mud|Statues tag,Duck duck goose|Duck duck grey duck,Tetherball,Capture the flag|CTF,Simon says,Tug of war,Handball,Wall ball,Marbles,Rock paper scissors|Rock scissors paper|Roshambo,Chase|Chasey,Baseball,American football|Touch football,Cricket',
    "Kick the can,Double Dutch,Hula hoop|Hula hooping,Sharks and minnows|Sharks & minnows,Follow the leader,Hot potato,Flag football,King of the hill,Leapfrog,Monkey in the middle|Piggy in the middle,Frisbee,Stickball,Rounders,Volleyball,Running races|Running|Racing|Races|Foot race,Cops and robbers|Cops & robbers,Cat and mouse,What’s the time Mr Wolf|What time is it Mr Wolf|What time is it Mr Fox,Scavenger hunt,The floor is lava|Floor is lava|Hot lava,Thumb war|Thumb wrestling,Clapping games|Hand clapping,Musical chairs,I spy,Jacks,Marco Polo,Rock tag,Patty cake|Pat a cake",
    'Sardines,Blob tag,Shadow tag,Chain tag,Toilet tag,Infection|Infection tag,Zombie tag,Octopus|Octopus tag,Queen of the court,Two square|2 square,Line tag,Heads up seven up|Heads up 7 up|Seven up,Steal the bacon,Chinese jump rope|Elastics|French skipping,Mother may I,Statues|Musical statues|Freeze dance,London Bridge|London Bridge is falling down,Telephone|Broken telephone,Skipping stones,Three legged race,Sack race,Wheelbarrow race,Knockout|Lightning,Hand tennis,Lava monster,Four corners|4 corners,Box ball,Keep away,Miss Mary Mack,Horse|Horse basketball',
    "Spud,Downball,GaGa ball|GaGa,Pom pom pullaway,Stoopball,Skully|Skellies,Elbow tag,Hospital tag,Band aid tag,TV tag,Tunnel tag,Flashlight tag,Guard the castle,Bullrush|British bulldog,Amoeba tag,Kick the wicket,Tinikling,Kho kho,Kabaddi,Seven stones|Lagori,Hop the river,Stella Ella Ola,Cat’s cradle,Wallie,Poison ball,Forty forty|40 40",
  ]),
  prompt('sports-gear', 'Name a piece of sports equipment', [
    'Ball,Bat,Helmet,Racket|Racquet,Glove|Gloves,Football|Soccer ball,Basketball,Tennis ball,Baseball,Net,Goal,Baseball bat,Tennis racket|Tennis racquet,Shoes|Trainers|Sneakers',
    'Golf club|Club,Hockey stick,Golf ball,Soccer cleats|Football boots|Cleats,Basketball hoop|Hoop|Basket,Shin guards|Shin pads,Skates|Ice skates,Skis,Bike|Bicycle,Volleyball,Goggles|Swim goggles|Swimming goggles,Baseball glove|Baseball mitt|Mitt,Puck|Hockey puck,Boxing gloves,Badminton racket|Badminton racquet,Cricket bat,Cricket ball,Skateboard,American football,Dumbbells|Dumbbell|Weights,Yoga mat|Mat',
    'Mouthguard|Mouthpiece|Gum shield,Pads,Knee pads,Elbow pads,Shoulder pads,Water bottle,Whistle,Stopwatch,Jump rope|Skipping rope,Treadmill,Barbell,Shuttlecock|Birdie,Table tennis paddle|Ping pong paddle|Table tennis bat|Ping pong bat,Ping pong ball|Table tennis ball,Surfboard,Snowboard,Swimming cap|Swim cap,Frisbee|Flying disc,Jersey,Softball,Rugby ball,Lacrosse stick,Roller skates,Rollerblades|Inline skates,Bowling ball,Bowling pins,Pool cue|Cue|Billiard cue,Pool ball|Billiard ball,Base,Goalpost,Hurdle,Paddle,Rowing oar|Oar,Diving board,Badminton net,Tennis net,Ski poles,Climbing rope|Rope,Trampoline,Cones|Cone',
    'Putter,Driver,Iron,Wedge,Golf tee|Tee|Tees,Catcher’s mitt,Catcher’s mask,Batting gloves,Batting tee,Goalie gloves|Goalkeeper gloves,Hockey mask,Crossbar,Backboard,Scoreboard,Scorecard,Resistance band,Kettlebell,Medicine ball,Exercise ball|Stability ball,Pull up bar,Weight bench,Rowing machine,Curling stone|Curling rock,Curling broom,Disc golf disc,Handball,Squash racket|Squash racquet,Water polo ball,Polo mallet,Croquet mallet,Croquet ball,Pickleball paddle,Pickleball,Fins|Flippers,Snorkel,Climbing harness|Harness,Chalk,Running spikes|Spikes,Starting blocks|Starting block,Relay baton|Baton,Discus,Shot put,Kayak,Canoe,Sled,Balance beam,Parallel bars,Uneven bars,Rings|Gymnastic rings,Punching bag|Heavy bag,Saddle,Pool table,Table tennis table|Ping pong table,Padding,Headband,Sweatband',
    'Pommel horse,Vaulting table,Springboard,Horizontal bar,Climbing carabiner|Carabiner,Climbing holds,Chalk bag,Belay device,Crash pad,Foam roller,Agility ladder,Ab wheel,Plyo box|Plyometric box,Starting gate,Balance board,Ankle weights,Battle ropes,Speed bag,Boundary flag,Corner flag,Scrum cap,Cricket stumps|Stumps,Wicket,Bails,Boundary rope,Squash ball,Bocce ball,Jack,Hand paddle,Pull buoy,Kickboard,Monofin,Bodyboard,Tow rope,Bobsleigh|Bobsled,Goalie blocker,Goalball,Shuttle tube,Volleyball antenna,Dressage saddle,Stirrup,Clap skate,Snooker cue,Ski binding,Down marker',
  ]),
]
