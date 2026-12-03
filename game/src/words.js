// Ladderfall dictionary: common English words, grouped by length.
// Built from two public word lists (a spell-checker dictionary intersected
// with a 30,000-word frequency list), then pruned per length to the largest
// one-letter-difference connected component, so every word here can be
// climbed to and from. The ladder graph lives in ladder.js.

export const WORDS_3 = `
ace act add ado aft age ago aid aim air ale all alp alt amp and ant any ape arc are ark arm arr
art ash ask ate awe aye bad bag ban bar bat bay bed bee beg bet bib bid big bin bio bit boa bob
bog boo bop bow box boy bra bud bug bum bun bus but buy bye cab cad cam can cap car cat cob cod
cog col con coo cop cor cos cot cow cox coy cry cub cue cup cut dab dad dam day deb den dew did
die dig dim din dip doe dog don dot dry dub dud due dug duh dun duo dye ear eat eel eff egg ego
elf elk ell elm emo emu end era ere err eta eve eye fab fad fan far fat fay fed fee few fey fig
fin fir fit fix flu fly fob foe fog foo for fox fro fry fun fur gag gal gap gar gas gay gee gel
gem get gig gin git god goo got gum gun gut guy gym had ham hap hat haw hay hem hen hex hey hid
him hip hit hoc hoe hog hon hop hot how hub hue hug huh hum hut ice icy ill imp ink inn ion ire
ivy jab jag jam jar jaw jay jet jig job jog joy jug keg ken key kid kin kip kit lab lac lad lag
lam lap law lax lay lea lee leg lei let lid lie lip lit lob log loo lot low lug lux mac mad mag
mam man map mat may meh men met mew mic mid mil mix mob mod mom moo mop mot mow mud mug mum mun
nab nag nah nap nay nee net new nib nil nip nit nix nod nor not now nun nut oak odd ode off oft
oil old ole one opt orb orc ore our out owe owl own pad pal pan pap par pat paw pay pea pee peg
pen pep pet pew pic pie pig pin pip pit ply pod pom poo pop pot pow pox pub pug pun pup pus put
quo rad rag rah ram ran rap rat raw ray red ref rem rep rev rib rid rig rim rip rob rod roe rot
row rub rue rug rum run rut rye sac sad sag sap sat saw sax say sea see set sew she shy sim sin
sip sir sis sit six ska ski sky sob sod sol son sow soy spa spy sub sue sum sup tab tad tag tam
tan tap tar tat tau tax tea ted tee ten the tic tie til tin tip toe tom ton too top tor tot tow
toy try tub tug tum two ump van vat veg vet vie vii viz vow wad wag wan war was wax way web wee
wen wet who wig win wit wiz woe won woo wow yak yam yen yes yet yew yin yum zed zip zoo
`.trim();

export const WORDS_4 = `
acid ahem aide akin alum amid anew area aria arid atom atop aunt avid away babe baby back bail bait bake bald bale ball
balm band bane bang bank barb bard bare bark barn base bash bass bath bead beak beam bean bear beat beau beck beef been
beep beer beet bell belt bend bent best beta bike bile bill bind bird bite blew blip blob bloc blog blot blow blue blur
boar boat bode body boil bold bolt bomb bond bone bong bony book boom boon boot bore born boss both bout bowl brad brag
bran brat bray bred brew brie brig brim brow buck buff bulb bulk bull bump bunk buoy burn burr bury bush bust busy butt
byte cafe cage cake calf call calm came camp cane cant cape capt card care carp cart case cash cask cast cave cell cent
cert chad chap char chat chef chem chew chic chin chip chit chop chow chum cite city clad clam clan clap claw clay clip
clog clot club clue coal coat coca coco code coil coin coke cola cold coll colt coma comb come comm comp cone cons cont
cook cool coop cope copy cord core cork corn corp cost cote coup cove cozy crab cram cray crew crib crop crow cube cuff
cult curb cure curl curt cute cyst czar daft dale dame damp dang dank dare dark darn dart dash data date dawn dead deaf
deal dean dear debt deck deed deem deep deer defy deli dell demo dent deny desk dial dice diet diff dill dime dine ding
dire dirk dirt disc dish disk diva dive dock dole doll dome done dong doom door dope dork dorm dory dose dove down drab
drag draw drew drip drop drug drum dual duck duct dude duel duet duff duke dull duly dumb dump dune dung dunk dusk dust
duty dyer each earl earn ease east easy econ else face fact fade fail fair fake fall fame fang fare farm fart fast fate
faux fave fawn fear feat feed feel feet fell felt fend fest feud fiat fife file fill film find fine fink fire firm fish
fist five flag flak flap flat flaw flax flea flee flew flex flip flop flow flux foam foil fold folk fond font food fool
foot ford fore fork form fort foul four fowl frat fray free fret frog from fuel full fund funk fury fuse fuss gaga gain
gait gala gale gall game gang garb gasp gate gave gaze gear geek gene gent germ gift gill gilt girl giro gist give glad
glam glee glen glow glue goal goat gold golf gone gong good goof goon gore gory gosh gout govt gown grab grad gram gran
gray grew grid grim grin grip grit grow grub gulf gull gust hack hail hair hale half hall halo halt hand hang hank hard
hare harm harp hart hash hast hate haul have hawk haze hazy head heal heap hear heat heck heed heel heir held helm help
hemp herb herd here hero hide hike hill hind hint hire hiss hive hold hole holy home hone hood hoof hook hoop hoot hope
horn hose host hour hove howl huff hula hulk hull hump hung hunk hunt hurt hush hype icon iron item jack jade jail java
jean jeep jeez jerk jest jive jock john join joke jolt josh jump junk jury just kale kart keel keen keep kept khan kick
kill kiln kilo kind king kink kiss kite knee knew knit knob knot know lace lack lacy lady laid lair lake lama lamb lame
lamp land lane lard lark lash lass last late lava lawn lazy lead leaf leak lean leap left lend lens lent less lewd lice
lick lied lien lieu life lift like limb lime limo limp line ling link lint lion lisp list lite live load loaf loan lobe
lock loco loft logo lone long look loom loon loop loot lord lore lose loss lost loud love lube luck lull lulu lump lung
lure lurk lush lust mace mach made mage maid mail main make male mall malt mama mane many mare mark mart mash mask mass
mast mate maze mead meal mean meat meek meet mega melt meme memo mend menu mere mesa mesh mess meta mica mice mick midi
mike mild mile milf milk mill mime mind mine mini mink mint miss mist mite mitt moan moat mock mode mold mole monk mono
mood moon moor moot more morn moss most moth move much muck mule muse mush musk must mute myth nail name nave navy near
neat neck need neon nerd nest news newt next nice nick nine node none nook noon nope norm nose note noun nous nude nuke
null numb oath oats ouch pace pack pact page paid pain pair pale palm pane pang pant papa para park part pass past path
pave pawn peak pear peat peck peek peel peep peer perk perm peso pest phew pick pier pike pile pill pimp pine ping pink
pint pipe pita pity plan plat play plea plot plow ploy plug plum plus poem poet poke pole poll polo poly pond pong pony
pooh pool poop poor pope pore pork porn port pose posh post pour pray prep pres prey prod prof prom prop puck puff puke
pull pulp puma pump punk punt pure push puss putt quad quay quid quit quiz quot race rack raft rage raid rail rain rake
ramp rand rang rank rant rape rare rash rate rave read real reap rear reef reel rein rent rest rice rich rick ride rife
riff rift ring rink riot ripe rise risk rite road roam roar robe rock rode role roll roof rook room root rope rose rosy
rout roux rude ruff ruin rule rump rune rung ruse rush rust sack safe saga sage said sail sake sale salt same sand sane
sang sank sans sash sass save scam scan scar scum seal seam seat sect seed seek seem seen seer self sell send sent sewn
shag shah sham shay shed shin ship shiv shoe shop shot show shun shut sick side sift silk sill silo sine sing sink sire
site situ size skew skid skim skin skip skit slab slag slam slap slay sled slew slid slim slip slit slot slow slug slum
slur smog smug snag snap snow snug soak soap soar sock soda sofa soft soil sold sole solo some song soon soot sore sort
soul soup sour spam span spar spat spec sped spin spit spot spun spur stab stag star stat stay stem step stew stir stop
stow stub stud stun such suck suit sung sunk supt sure surf swag swam swan swap swat sway swim tack taco tact tail take
tale talk tall tame tang tank tape tarp tart task teal team tear teen tell temp tend tent term test text than that thaw
thee them then they thin this thug thus tick tide tidy tier tiff tile till tilt time ting tint tiny tire toad toil told
toll tomb tome tone tong tony took tool toot tore torn tort toss tote tour tout town tram trap tray tree trek trey trim
trio trip tron trot troy true tube tuck tuna tune turd turf turn twas twat twig twin type typo vain vale vane vape vary
vase vast veal veer veil vein vent verb vert very vest vial vibe vice vile vine visa vita viva volt vote wade wage wait
wake walk wall wand want ward ware warm warn warp wary wash wasp watt wave wavy weak wear weed week weep weir weld well
went wept were west what when whew whey whim whip whit whoa whom wick wide wife wild will wilt wind wine wing wink wipe
wire wise wish with wits woke wolf womb wont wood woof wool word wore work worm worn wrap wren writ yang yank yard yarn
yawn yeah year yell yelp yoke yolk your yuck zeal zero zest zeta zone zoom
`.trim();

export const WORDS_5 = `
acorn adder adobe adore adorn alder alone along altar alter among anime anise apace arise arose aster atone aural badge baked baker baldy bally
balmy banal bandy barge barre basal basic basil basin basis baste batch batty bawdy beach beady beast beaut beech being belay belie belle belly
bench bendy berry betel bevel bezel biker bilge billy binge bingo biter bitty black blade blame bland blank blare blast blaze bleak bleed bleep
blend blind blink block bloke blond blood bloom bloop blown blunt blurb blurt blush boast bongo bonny boost booze boozy borer botch bough bowed
bowel bower boxer brace braid brain brake brand brash brass brave bravo brawl brawn bread break bream breed bribe brick bride brill brine bring
brink brisk broad broke brood brook broom brown bruin brunt brush budge build built bulge bulky bully bunch bunny burly busby bushy busty butch
cabal canal candy canny caper carer cargo carry carve caste catch cater catty cause cease cello chafe chaff champ chant chard charm chart chase
chasm cheap cheat check cheek cheep cheer chess chest chick child chili chill chime chimp china chine chino chirp chock choke chomp chord chore
chose chuck chump chunk cider cinch clack clamp clang clank clash clasp class click cling clink cloak clock clone close clove clown clump clung
coach coast coder codex coley comet conch coral couch cough coven cover covet covey cower crack craft cramp crane crank craps crash crass crate
crave crawl craze crazy creak cream creed creek creel creep creme crepe crept cress crest crick crier crime crimp crisp croak crock croft crone
crony crook cross crowd crown crude cruel crush crust crypt curia curie curio curly curry curse curve curvy cushy cutie daddy daily dairy daisy
dally dandy decaf decal decay decor decoy decry delay dense dilly dinar diner dingo dingy dinky dirty ditch ditto ditty diver doing dolly dotty
dough douse dower draft drain drake drank drape drawl drawn dread dream dregs dress drier drift drill drink drive droll drone drool droop drove
drown drunk dryer duchy ducky dusky dusty dutch dwell dwelt dying eager eaten eater elder elope enter ester faint fairy faith faker fancy fanny
farce fatal fatty favor feast fecal feint fence feral ferry fetal fever fiber filer filet filly finch fixed fixer flack flail flair flake flaky
flame flank flare flash flask fleck fleet flesh flick fling flint flirt flock flood floor floss flour flown fluke flume flung flush flute focal
folly footy foray force forge forgo forte forty foyer frack frail frame franc frank freak fresh frisk frock frown fryer fudge fully funky funny
furry gauge gaunt gauze gavel giant given giver glade gland glans glare glass glaze glide glint globe gloom gloss glove godly going golly goner
goods goody gooey goofy goose gorge gouge grace grade graft grail grain grand grant grape graph grasp grass grate grave gravy graze great greed
green greet grill grime grimy grind gripe grist groan groin groom grope gross grove growl grown gruel grunt guide guild guile guilt guise gulch
gully guppy gusto gusty hairy handy happy hardy harpy harry harsh haste hasty hatch hater haunt haven heady heave heavy hello hence hiker hilly
hinge hippo hippy hitch hokey holly homer homey honey hooch horde horse hotel house hover hunch hunky hurry husky hutch intel inter irate irony
jaunt jello jelly jenny jetty joint joker jokey jolly judge kinky kitty knack knock krill krone lager larch large largo laser latch laugh layer
leach leapt lease leash least leave leech legal leper levee level lever liege lifer liken lined linen liner lingo liter liven liver local lolly
loner loose lorry loser lough louse lousy loved lover lovey lower lowly loyal lucky lunch lurch lusty lying mafia magic major maker manga mange
mango mania manic manna manor manse manta march marge maria marry marsh match maven mayor medal mercy merge merry metal miler milky mince miner
minor minty miser misty mixed mixer modal model modem moldy molly money mooch moody moose moped moral moray morel mores motel mouse moved mover
mower mulch munch mural murky mushy musky musty naked named nanny nappy nasal nasty natal natty naval navel needy nerdy nerve never nodal noise
noisy nonce noose notch novel nudge nurse nutty oasis pacer pacey paddy pager paint palsy panic pansy paper pappy parry parse party pasha passe
pasta paste pasty patch patsy patty pause paved payed payer peace peach pedal penal pence penny peony peppy perch petal petty phage phase phone
phony pinch piper pitch place plaid plain plait plane plank plant plate plumb plume plump plush poach point poise poker pokey ponce pooch poppa
poppy porch poser posse potty pouch power prank prawn press price prick pride prime print prize probe prone prong prose prove prowl prude prune
pulse punch puppy puree purge purse pushy putty quell quiet quill quilt quint quite quota quote racer rally randy range ratty ravel raven reach
react ready rebel reedy regal relax relay renal repel revel rhino rhyme rider ripen risen riser river rivet roach roast roger roman roost roper
rouge rough rouse route rover rowan rower royal runny rural rusty saber saint saith sally salty sandy sappy sarge saved saver savor savoy savvy
scale scalp scaly scant scare scarf scary scene scent scone scoop scoot scope score scorn scour scout scrap scrim scrip scrub scrum seedy seine
seize semen sense serge serum serve servo seven sever sewer shack shade shady shaft shake shaky shale shall shalt shame shank shape shard share
shark sharp shave shawl sheaf shear sheen sheep sheer sheet shelf shell shift shill shine shiny shire shirk shirt shock shone shook shoot shore
short shout shove shrub shrug shunt shush siege sieve silky silly since singe skate skeet skill skint skirt skull skunk slack slain slang slant
slash slate slave sleek sleep sleet slept slice slick slide slime slimy sling sloop slope slump slung slurp slush smack small smart smash smear
smell smelt smile smirk smite smith smock smoke smoky snack snail snake snare snark snarl sneak sneer snide snipe snoop snore snort snout sober
sonny sooty sorry space spade spake spank spare spark spate speak spear speck specs speed spell spend spent spice spicy spiel spike spiky spill
spine spiny spire spite spoil spoke spoof spook spool spoon spore sport spout spray spunk spurt stack stage staid stain stair stake stale stalk
stall stamp stand stank staph stare stark start stash state stave stead steak steal steam steed steel steep steer stein stent stern stick still
sting stink stint stock stoke stole stomp stone stony stood stool stoop store stork storm story stout stove strap straw stray strep strip strum
strut stuck stump stung stunt style suave suite sully sunny surge surly swain swami swamp swank swear sweat sweep sweet swell swept swift swine
swing swipe swirl swoon swoop sword swore sworn swung taint taken taker tally tamed tamer tango tangy taper tardy tarry taser taste tasty tater
taunt teach teary tease telly tense terry terse testy thane thank theme there these thick thine thing think thong those thumb thump thunk thyme
tiger timer tinge titty toast token toner torch touch tough towel tower trace track tract trade trail train trait tramp trash trawl tread treat
trend triad trial tribe trice trick tried trier trike trill tripe trite troll troop trope trove truce truck trump trunk truss trust tryst tuber
tuner twain tweed tween tweet twice twill twine twink twirl tying urine verge versa verse verso verve viper vocab vocal vouch vowel vying wafer
waged wager waist wally wanna waste watch water waver weary weave wench whack whale wheat where while whine whiny whisk whist white whole whose
willy wince winch wiper witch witty woman women woods woody woozy wordy worry worse worst woven wreak wreck wrest wring wrist write wrong wrote
yeast yucky zesty zippy
`.trim();
