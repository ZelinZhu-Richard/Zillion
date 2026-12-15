import { prompt } from '../content'

export default [
  prompt('emotion', 'Name an emotion or feeling', [
    'Happy|Happiness,Sad|Sadness,Anger|Angry,Mad,Fear|Afraid|Scared,Love,Joy|Joyful,Excitement|Excited,Hate|Hatred',
    'Jealousy|Jealous,Anxiety|Anxious,Disgust|Disgusted,Surprise|Surprised,Worry|Worried,Nervousness|Nervous,Embarrassment|Embarrassed,Confusion|Confused,Loneliness|Lonely,Pride|Proud,Boredom|Bored,Shame,Guilt|Guilty,Calm,Stress|Stressed,Envy|Envious',
    'Awe,Hope|Hopeful,Regret,Relief|Relieved,Fury|Furious,Rage,Frustration|Frustrated,Grief,Trust,Disappointment|Disappointed,Contentment|Content,Peace|Peaceful,Gratitude|Grateful,Curiosity|Curious,Shock|Shocked,Terror|Terrified,Confidence|Confident,Annoyance|Annoyed,Despair,Interest,Empathy,Sympathy,Compassion,Nostalgia',
    'Admiration,Affection,Agony,Alarm,Amusement,Anticipation,Apathy,Bliss,Contempt,Courage,Delight,Dread,Elation,Exhaustion,Fascination,Helplessness,Horror,Humiliation,Insecurity,Irritation,Longing,Lust,Melancholy,Misery,Panic,Passion,Pity,Remorse,Resentment,Satisfaction,Serenity,Sorrow,Wonder,Yearning',
    'Adoration,Ambivalence,Anguish,Apprehension,Bewilderment,Bitterness,Chagrin,Dejection,Desolation,Devotion,Disdain,Disillusionment,Distress,Ecstasy,Enthusiasm,Euphoria,Exasperation,Exhilaration,Exuberance,Indignation,Infatuation,Jubilation,Loathing,Mortification,Optimism,Outrage,Reverence,Schadenfreude,Sentimentality,Tranquility,Trepidation,Wistfulness,Wrath',
  ]),
  prompt('greek-letter', 'Name a letter of the Greek alphabet', [
    'Alpha|α,Beta|β,Gamma|γ,Delta|δ,Pi|π,Omega|ω',
    'Sigma|σ|ς,Theta|θ,Lambda|λ,Phi|φ,Epsilon|ε',
    'Omicron|ο,Mu|μ,Zeta|ζ,Kappa|κ,Tau|τ',
    'Rho|ρ,Nu|ν,Eta|η,Chi|χ,Psi|ψ',
    'Xi|ξ,Iota|ι,Upsilon|υ',
  ]),
  prompt('punctuation', 'Spell out the name of a punctuation mark', [
    'Period|Full stop|Dot,Comma,Question mark,Exclamation mark|Exclamation point',
    'Colon,Semicolon,Quotation mark|Quote|Inverted commas|Speech marks,Apostrophe,Hyphen,Dash',
    'Parenthesis|Parentheses|Round bracket,Bracket|Square bracket,Ellipsis|Three dots,Slash|Forward slash,Double quote|Double quotation mark,Single quote|Single quotation mark',
    'Em dash,En dash,Brace|Curly bracket|Curly brace,Angle bracket,Asterisk,Backslash,Underscore,Ampersand,Interrobang,Middle dot|Interpunct,Bullet|Bullet point',
    'Guillemet,Pilcrow|Paragraph mark,Section sign,Inverted question mark,Inverted exclamation mark,Figure dash,Horizontal bar,Double hyphen,Ditto mark,Dagger,Double dagger,Prime,Double prime',
  ]),
  prompt('young-animal', 'Name a word for a baby animal', [
    'Puppy|Puppies,Kitten,Cub,Calf|Calves,Chick,Lamb,Foal,Piglet',
    'Duckling,Fawn,Joey,Tadpole,Pup,Kit,Colt,Kid,Gosling,Bunny',
    'Hatchling,Fry,Filly,Nestling,Fledgling,Owlet,Eaglet,Cygnet,Poult,Larva|Larvae,Infant,Whelp,Yearling,Piggie|Piggy,Grub,Kitty',
    'Puggle,Leveret,Hoglet,Cria,Caterpillar,Nymph,Polliwog|Pollywog,Weanling,Fingerling,Elver,Gilt,Heifer,Bullock,Porpoise calf,Lion cub,Bear cub,Squab,Buckling',
    'Eyas,Peachick,Keet,Spat,Planula,Ephyra,Alevin,Parr,Smolt,Porcupette,Snakelet,Spiderling',
  ]),
  prompt('rhyme-cat', 'Name a word that rhymes with cat', [
    'Bat,Hat,Mat|Matt,Rat,Fat,Sat,Pat',
    'Flat,Chat,That,At,Brat,Slat,Spat',
    'Gnat,Vat,Splat,Scat,Stat,Tat,Drat,Frat,Lat,Sprat',
    'Acrobat,Wildcat,Copycat,Doormat,Top hat,Baseball bat,Wombat,Combat,Format,Habitat,Bobcat,Muskrat,Tomcat,Hard hat,Rat a tat',
    'Diplomat,Aristocrat,Democrat,Autocrat,Technocrat,Bureaucrat,Dingbat,Meerkat,Cravat,Chitchat,Housecat,Thermostat,Laundromat,Concordat,Plutocrat,Aerostat,Scaredy cat',
  ]),
  prompt('animal-sound', 'Name a sound an animal makes', [
    'Moo,Bark,Woof,Meow|Miaow,Roar,Oink,Quack,Baa,Neigh',
    'Chirp,Tweet,Hiss,Howl,Growl,Purr,Buzz,Cluck,Ribbit,Chatter,Squeak,Hoot,Cock a doodle doo,Arf,Ruff,Cheep',
    'Bleat,Bray,Whinny,Gobble,Grunt,Croak,Snort,Caw,Coo,Click,Screech,Squawk,Honk,Peep,Yelp,Whistle,Snarl,Chirrup,Chirp chirp,Whoof,Whine,Whimper',
    'Bellow,Trill,Yowl,Cackle,Crow,Trumpet,Squeal,Chuff,Laugh,Cry,Warble,Shriek,Chuckle,Chitter,Churr,Rattle,Yap,Song,Call,Chomp,Bay,Wail,Birdsong,Bird call',
    'Caterwaul,Ululate,Low,Groan,Keening,Keen,Snuffle,Drum,Grumble,Chirring|Chirr,Thrumming,Whirr,Bugle,Yip,Whoop,Chortle,Crooning,Wheeze,Drumming,Nicker',
  ]),
  prompt('group-animal', 'Name a word for a group of animals', [
    'Pack|Pack of wolves,Herd|Herd of cattle,Flock|Flock of birds,School,Swarm,Pride|Pride of lions',
    'Colony,Murder|Murder of crows,Pod|Pod of dolphins,Hive,Group,Troop,Bunch,Litter,Army,Family',
    'Shoal,Gaggle,Parliament|Parliament of owls,Crash,Team,Mob,Band,Nest,Clowder,Den,Brood,Flight,Plague,Caravan,Clan,Congregation',
    'Glaring,Tower,Leap,Raft,Shiver,Charm,Company,Flamboyance,Exaltation,Kettle,Cloud,Dray,Ambush,Crowd,Convocation,Unkindness,Coalition,Skulk,Scurry,Warren,Rookery,Train',
    'Murmuration,Business,Kindle,Knot,Ostentation,Cauldron,Conspiracy,Smack,Flutter,Cackle,Sounder,Gam,Prickle,Wake,Zeal,Huddle,Quiver,Array,Siege,Bloat,Labor|Labour,Sloth,Bevy,Paddling,Dazzle,Descent,Tidings,Troupe,Romp',
  ]),
  prompt('pair', 'Name something that comes in pairs', [
    'Socks,Shoes,Eyes,Ears,Hands,Feet,Gloves,Legs,Arms,Scissors',
    'Earbuds,Headphones,Earrings,Chopsticks,Knees,Shoulders,Boots,Slippers,Mittens,Sandals,Lungs,Kidneys,Twins,Flip flops,Wings,Pants,Trousers',
    'Roller skates,Skis,Ice skates,Elbows,Ankles,Wrists,Hips,Thumbs,Eyebrows,Eyelids,Cheeks,Nostrils,Horns,Antlers,Glasses,Sunglasses,Shorts,Jeans,Cufflinks,Shoelaces,Sneakers,Tights,Stockings,Crutches,Speakers,High heels',
    'Bookends,Earplugs,Contact lenses,Kneepads,Elbow pads,Shin guards,Flippers,Fins,Paddles,Oars,Tongs,Tweezers,Pliers,Dice,Curtains,Headlights,Taillights,Pillowcases,Drumsticks,Ski poles,Boxing gloves,Sliders,Clogs,Dumbbells,Batteries,Pedals,Side mirrors',
    'Maracas,Castanets,Cymbals,Bongos,Binoculars,Shoulder pads,Collarbones,Shoulder blades,Adrenal glands,Irises,Pupils,Tonsils,Ovaries,Canines,Tusks,Fangs,Front paws,Hooves,Handlebars,Windshield wipers,Goalposts,Ice picks,Training wheels,Brake pads,Suspenders,Kettledrums',
  ]),
  prompt('family', 'Name a word for a family member', [
    'Mother|Mom|Mum|Mommy|Mama|Mummy,Father|Dad|Daddy|Papa,Brother|Bro,Sister|Sis,Aunt|Auntie|Aunty,Uncle,Cousin,Grandmother|Grandma|Gran|Nana|Granny,Grandfather|Grandpa|Grandad|Granddad',
    'Son,Daughter,Niece,Nephew,Parent,Sibling,Child|Children|Kid,Wife,Husband,Baby,Grandparent,Grandson,Granddaughter',
    'Grandchild|Grandchildren,Stepmother|Stepmom,Stepfather|Stepdad,Stepbrother,Stepsister,Mother in law,Father in law,Sister in law,Brother in law,Spouse,Partner,Twin,Godmother,Godfather,Relative,Great grandmother|Great grandma,Great grandfather|Great grandpa',
    'Great aunt|Grandaunt,Great uncle|Granduncle,Half brother,Half sister,Stepchild,Stepson,Stepdaughter,Daughter in law,Son in law,In law,Ancestor,Descendant,Guardian,Godparent,Godchild,Second cousin,First cousin,Great grandparent,Foster parent,Adoptive parent,Half sibling',
    'Great niece|Grandniece,Great nephew|Grandnephew,Nibling,Kin,Kinsman,Kinswoman,Matriarch,Patriarch,Forebear,Great grandchild,Great grandson,Great granddaughter,First cousin once removed,Cousin once removed,Stepsibling,Stepparent,Triplet,Godson,Goddaughter,Forefather,Progenitor',
  ]),
  prompt('book-section', 'Name a part of a book', [
    'Page,Cover,Chapter,Spine,Title,Back cover,Front cover,Table of contents|Contents,Introduction',
    'Index,Glossary,Prologue,Epilogue,Foreword,Preface,Title page,Blurb,Summary,Appendix|Appendices,Illustration,Paragraph,Text',
    'Dedication,Acknowledgments|Acknowledgements,Copyright page,Footnote,Endnote,Bibliography,Afterword,Author bio,Page number,Heading,Subtitle,Binding,Dust jacket,Back,Section,Part,Conclusion,References,Picture,Margin',
    'Endpaper,Front matter,Back matter,Half title,Frontispiece,Epigraph,Colophon,Subheading,Header,Footer,Caption,Chapter title,Book jacket,Bookplate,Author’s note,About the author,Notes,Flyleaf,Map,Diagram,Prefatory note,Book block',
    'Gutter,Running head,Recto,Verso,Errata,Addendum,Imprint,Credits,Endleaf,Endsheet,Fore edge,Signature,Headband,Tailband,Front flap,Back flap,Case,End matter,Text block,Plate,Provenance note,Printer’s mark',
  ]),
]
