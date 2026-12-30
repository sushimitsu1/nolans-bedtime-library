const stories = [
{
  id: 'ra-ratata',
  title: 'Ra the Ratata and the Rocky Road',
  category: 'Construction Vehicles',
  description: 'Ra uses his noisy breaker and teamwork to clear the road to a new playground.',
  keywords: ['ra','ratata','excavator','breaker','jackhammer','hydraulic','rock','road','construction','playground','teamwork'],
  cover: 'assets/books/ra-ratata/cover.webp',
  pages: Array.from({length:15},(_,i)=>`assets/books/ra-ratata/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Ra was a little yellow excavator who worked at the Sunny Hill Construction Yard. Everyone called him Ra the Ratata.",
  "Ra did not have a digging bucket today. He had a long, strong breaker that went: “Ra-ta-ta-ta! Ra-ta-ta-ta!”",
  "One morning, Mo the Motor Grader rolled into the yard. “The road to the new playground is covered with big rocks!” said Mo.",
  "Ra lifted his breaker. “I can help!” he said. Ra and Mo drove toward the rocky road.",
  "Soon they found a giant gray rock sitting right in the middle of the road. “No one can get past,” said Mo.",
  "Ra moved slowly toward the rock. He planted his tracks firmly on the ground.",
  "Ra lowered his breaker. Then he began: “Ra-ta-ta-ta! Ra-ta-ta-ta!”",
  "The big rock cracked into three smaller rocks. “Great work, Ra!” cheered Mo.",
  "But the smaller rocks were still too heavy for Ra to move alone. “I need a little help,” Ra said.",
  "Lou the Loader scooped up the first rock. Dan the Dump Truck carried away the second.",
  "Ra broke the last rock into tiny pieces. “Ra-ta-ta-ta! Ra-ta-ta-ta!”",
  "Mo smoothed the road. Ro the Roller rolled it flat. Now the road was safe and smooth.",
  "The little vehicles drove down the finished road. They delivered swings, slides, and a bright red seesaw.",
  "“Thank you, Ra!” everyone cheered. Ra smiled. “We built it together.”",
  "That evening, Ra returned to the quiet construction yard. He rested his breaker, closed his sleepy eyes, and whispered: “Goodnight. Ra-ta-ta.”"
],
speechText: [
  null,
  null,
  null,
  "Ra lifted his breaker. “Eye can help!” he said. Ra and Mo drove toward the rocky road."
]
},
{
  id: 'po-police-pickup',
  title: 'Po the Police Pickup and the Lost Little Duck',
  category: 'Emergency Vehicles',
  description: 'Po and his emergency-vehicle friends help Pip the duckling find Mama Duck at Sunny Park.',
  keywords: ['po','police','pickup','truck','duck','duckling','pip','mama duck','park','ambulance','helicopter','rescue','teamwork','emergency'],
  cover: 'assets/books/po-police-pickup/cover.webp',
  pages: Array.from({length:15},(_,i)=>`assets/books/po-police-pickup/page-${String(i+1).padStart(2,'0')}.webp`),
  narration: [
    "Po the Police Pickup began his morning patrol around Sunny Park. He liked helping everyone feel safe.",
    "Po drove slowly past the swings, the pond, and the flower garden. “Good morning!” he called.",
    "Near the park path, Po heard a tiny sound. “Peep! Peep! Peep!”",
    "A little yellow duckling stood alone beside a bench. “My name is Pip,” he sniffled. “I can’t find Mama.”",
    "“Don’t worry, Pip,” said Po gently. “We will find her together.”",
    "Po switched on his little flashing lights. He helped bicycles and scooters slow down safely.",
    "Amy the Ambulance arrived. She checked Pip and gave him a warm little blanket.",
    "Po looked near the playground. Amy searched beside the flower garden. But Mama Duck was not there.",
    "Then Po called Heli the Police Helicopter. “Can you look from high above?” he asked.",
    "Heli flew over the trees, the paths, and the sparkling pond. Soon he spotted a worried duck near the reeds.",
    "“I found Mama Duck!” called Heli. “She is waiting beside the pond!”",
    "Po carried Pip safely along the quiet park path. Amy and Heli followed nearby.",
    "“Pip!” quacked Mama Duck. “Mama!” peeped Pip. They hurried toward each other.",
    "“Thank you, Po,” said Mama Duck. Po smiled. “Everyone helped.”",
    "That evening, Po returned to the quiet police station. He dimmed his lights and whispered, ‘Goodnight, little duck.’"
  ]
},
{
  id: 'mo-motor-grader',
  title: 'Mo the Motor Grader and the Bumpy Road',
  category: 'Construction Vehicles',
  description: 'Mo and his road-crew friends smooth a bumpy country road so everyone can travel safely.',
  keywords: ['mo','motor grader','grader','bumpy road','road crew','roller','dump truck','apple grove','construction','teamwork'],
  cover: 'assets/books/mo-motor-grader/cover.webp',
  pages: Array.from({length:15},(_,i)=>`assets/books/mo-motor-grader/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Mo the Motor Grader woke up early at the Sunny Hill Road Crew. He loved making roads smooth and safe.",
  "One morning, Dan the Dump Truck bounced down the lane. ‘The road to Apple Grove is full of bumps!’ he said.",
  "Mo rolled out to take a look. “Bump, bump, bump!” went the little delivery carts.",
  "‘We can fix it,’ said Mo kindly. He lowered his long blade.",
  "Mo scraped the high spots off the road. ‘Swish, scrape, swish!’ went the grader blade.",
  "But some loose dirt still covered the path. “We need a little help,” said Mo.",
  "Dan brought fresh gravel in his dump bed. “Here comes the road rock!” he cheered.",
  "Mo spread the gravel nice and flat. His blade made the road smoother and smoother.",
  "Then Ro the Roller rolled over the road. ‘Rumble, roll!’ Now the path felt almost ready.",
  "The little delivery carts rolled down the road again. ‘No more bump, bump, bump!’ they cheered.",
  "The road to Apple Grove felt smooth and safe. Everyone could travel easily now.",
  "Dan drove over the road with a happy grin. ‘This is the smoothest ride ever!’ he said.",
  "‘Thank you, Mo!’ said Dan and Ro. Mo smiled. ‘Teamwork makes roads better.’",
  "As the sun began to set, Mo looked at the smooth road. He felt proud of the helpful day.",
  "That night, Mo parked at the Sunny Hill yard. ‘Goodnight, smooth road,’ he whispered."
]
},
{
  id: 'dan-dump-truck',
  title: 'Dan the Dump Truck and the Busy Bridge',
  category: 'Construction Vehicles',
  description: 'Dan delivers gravel, beams, and one final load to help his friends finish a little bridge.',
  keywords: ['dan','dump truck','bridge','gravel','stones','crane truck','motor grader','roller','construction','teamwork'],
  cover: 'assets/books/dan-dump-truck/cover.webp',
  pages: Array.from({length:15},(_,i)=>`assets/books/dan-dump-truck/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Dan the Dump Truck woke up early at the Sunny Hill Yard. He loved carrying big, helpful loads.",
  "One morning, Mo rolled over. “The little bridge at Pebble Creek needs fixing,” he said.",
  "Dan drove to the bridge with wood beams and gravel in his bed. His wheels rumbled happily down the road.",
  "‘I can help!’ said Dan. He carefully backed up to the busy bridge site.",
  "Dan dumped the gravel. ‘Rumble, tumble!’ went the load.",
  "Cora the Crane Truck lifted strong beams into place. Dan watched with a big smile.",
  "But one last pile of smooth stones was still missing. The bridge was not quite ready yet.",
  "Dan hurried back to the yard for one more careful load. ‘I’ll be right back!’ he said.",
  "Dan came back with the final load. “Here come the smooth stones!” he cheered.",
  "Dan tipped his bed very slowly. The smooth stones tumbled out right where they were needed.",
  "Mo spread the stones nice and even. Ro rolled them smooth and flat.",
  "Soon the little bridge was ready. The small cars rolled across with happy smiles.",
  "‘Thank you, Dan!’ said Mo and Ro. Dan beamed. ‘We built it together!’",
  "As the sun began to set, Dan looked at the strong little bridge. He felt proud of the helpful day.",
  "That night, Dan parked at the Sunny Hill Yard. ‘Goodnight, little bridge,’ he whispered."
]
},
{
  id: 'bella-bulldozer',
  title: 'Bella the Bulldozer and the Muddy Path',
  category: 'Construction Vehicles',
  description: 'Bella and her friends clear and strengthen a muddy woodland path for the animals.',
  keywords: ['bella','bulldozer','mud','muddy path','woodland','animals','dump truck','roller','construction','teamwork'],
  cover: 'assets/books/bella-bulldozer/cover.webp',
  pages: Array.from({length:15},(_,i)=>`assets/books/bella-bulldozer/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "After the rain, the path in the woodland was very muddy. The animals could not walk through.",
  "Bella the Bulldozer saw the animals. “I will help!” she said.",
  "Bella pushed the heavy mud to the side. Push, push, push! The mud moved away.",
  "The path was starting to look better! ‘Thank you, Bella!’ said the animals.",
  "Dan the Dump Truck arrived with gravel. “Let’s make the path strong!”",
  "A road roller pressed the gravel flat. ‘Rumble, rumble, rumble!’",
  "The animals tried the path. It felt better, but it was not finished yet.",
  "The sun went down, and Bella smiled at her friends. Tomorrow they would keep working.",
  "The animals stepped carefully onto the new path. It felt firm beneath their feet.",
  "Bella pushed the last muddy pile away. Now the little path looked much cleaner.",
  "Dan the Dump Truck brought little stones. They helped make the path strong.",
  "Ro rolled the stones smooth and flat. Rumble, rumble went the roller.",
  "The animals tried the path. It was safe, smooth, and ready to use!",
  "“Thank you, Bella!” cheered the animals. Bella smiled. “We all helped together.”",
  "That night, Bella rested at the Sunny Hill Yard. “Goodnight, muddy path,” she whispered."
]
},
{
  id: 'grave-digger', title: 'Grave Digger and the Moonlight Mud Track', category: 'Monster Jam',
  description: 'Grave Digger finds a safe path through a giant muddy puddle so the moonlight ride can begin.',
  keywords: ['grave digger','monster jam','monster truck','moonlight','mud','mud track','night ride','teamwork'],
  cover: 'assets/books/grave-digger/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/grave-digger/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Grave Digger loved the moonlight mud track. It was muddy, bumpy, and full of fun.",
  "One evening, Grave Digger rolled out under the bright moon. His green lights twinkled in the night.",
  "Soon he saw his friends waiting by the track. “Let’s take a moonlight ride!” they cheered.",
  "But the middle of the track was covered by a giant muddy puddle. Splash!",
  "‘We need a safe way through,’ said Grave Digger. He looked carefully at the mud.",
  "Slowly, he rolled into the squishy mud. Squish, squash went his giant tires.",
  "Grave Digger found a firm path around the deepest puddle. ‘Follow me!’ he called.",
  "One by one, the trucks followed Grave Digger. No one got stuck.",
  "‘Great job, Grave Digger!’ said the little crowd. The moonlight ride could begin.",
  "Grave Digger rolled beneath the starting arch, and the moonlight ride began. His friends followed the firm path behind him.",
  "At the lantern bend, silver puddles shimmered across the track. Grave Digger slowed so every truck could see the safe turn.",
  "A purple flag had slipped onto the road. Grave Digger stopped, and the little bulldozer gently pushed it clear.",
  "One by one, the friends crossed a shallow splash and climbed the soft hill. Their lights twinkled in a cheerful line.",
  "Back at the starting arch, the little crowd waved and cheered. “You led a safe and wonderful ride!”",
  "Later, Grave Digger rested in his quiet garage beneath the moon. “Goodnight, mud track,” he whispered with a sleepy smile."
]
},
{
  id: 'el-toro-loco', title: 'El Toro Loco and the Big Red Jump', category: 'Monster Jam',
  description: 'El Toro Loco tackles the big red jump and helps repair the track so everyone can keep racing.',
  keywords: ['el toro loco','monster jam','monster truck','bull','red jump','ramp','race','teamwork'],
  cover: 'assets/books/el-toro-loco/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/el-toro-loco/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "El Toro Loco rolled into Red Canyon Arena. He smiled at the giant Big Red Jump.",
  "Tonight was Jump Night. El Toro Loco loved to race, spin, and soar.",
  "But near the ramp, he spotted a bumpy crack. “Oh no,” said El Toro Loco.",
  "‘We should fix it first,’ he said. ‘I want everyone to jump safely.’",
  "A little loader brought fresh dirt. A roller packed the track nice and smooth.",
  "‘Gracias, friends!’ cheered El Toro Loco. Soon the landing path looked strong again.",
  "El Toro Loco backed up to the start line. ‘Now I am ready,’ he said.",
  "Vroom! He raced up the Big Red Jump. Then he sailed through the air!",
  "Thump! El Toro Loco landed softly. ‘The track is perfect!’ everyone cheered.",
  "Soon the line moved again. One by one, the monster trucks took their turns.",
  "Now it was El Toro Loco’s turn. He rolled up the big red ramp with a happy grin.",
  "Then El Toro Loco flew high over the Big Air ramp. Dirt sparkled as he soared under the moon.",
  "The crowd clapped and cheered. “Hooray for El Toro Loco!” shouted his friends.",
  "El Toro Loco smiled at his helpers. “We fixed the track together!” he said.",
  "That night, El Toro Loco rested quietly. “Goodnight, big red jump,” he whispered."
]
},
{
  id: 'monster-mutt', title: 'Monster Mutt and the Lost Bone Parade', category: 'Monster Jam',
  description: 'Monster Mutt follows his nose and works with his friends to rescue the missing Bone Parade float.',
  keywords: ['monster mutt','monster jam','monster truck','dog','bone parade','lost bone','parade','teamwork'],
  cover: 'assets/books/monster-mutt/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/monster-mutt/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Monster Mutt loved the Sunny Town Bone Parade. Every year he led the way with a happy bark.",
  "He rolled to the parade path with a wag-wag smile. His doggy ears bounced in the breeze.",
  "But something was missing. The big parade bone was gone!",
  "‘Oh no!’ said Monster Mutt. ‘We need the bone for the parade.’",
  "He sniffed the air. Sniff, sniff! He smelled it near the park.",
  "Monster Mutt followed the smell down a twisty road. His friends rolled behind him.",
  "Soon he found the giant bone float by a muddy hill. It had rolled away and got stuck.",
  "‘We can pull it out together,’ said Monster Mutt. He tugged gently with a rope.",
  "Little by little, the bone float came free. ‘Hooray!’ barked Monster Mutt.",
  "Monster Mutt and his friends rolled the big bone float back to town. Everyone cheered, ‘You found it!’",
  "Then the Bone Parade began. Monster Mutt led the way with a happy bark-bark!",
  "Children waved and laughed. The shiny bone float made the whole town smile.",
  "At the end of the parade, Monster Mutt parked beside his friends. ‘We found it together!’ he said.",
  "‘Thank you, Monster Mutt!’ everyone cheered. Monster Mutt wagged his tail and grinned.",
  "That night Monster Mutt rolled home sleepy and proud. ‘Goodnight, Bone Parade,’ he whispered."
]
},
{
  id: 'megalodon', title: 'Megalodon and the Splashy Shortcut', category: 'Monster Jam',
  description: 'Megalodon discovers loose bridge boards and helps repair the splashy shortcut before the beach parade.',
  keywords: ['megalodon','monster jam','monster truck','shark','beach','splash','shortcut','bridge','parade'],
  cover: 'assets/books/megalodon/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/megalodon/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Megalodon loved racing by the splashy seaside track. He was fast, friendly, and full of big watery smiles.",
  "One sunny day, Megalodon rolled to the beach with his monster-truck friends. They were ready for a fun parade by the water.",
  "Soon Megalodon saw a little bridge covered by a big puddle. No one knew if the shortcut road was safe.",
  "‘I can check the splashy shortcut!’ said Megalodon. He rolled forward with a brave grin.",
  "Splash! Megalodon rolled through the puddle. Water sparkled all around his giant tires.",
  "Under the puddle, Megalodon found some loose boards on the tiny bridge. ‘We should fix this first,’ he said.",
  "His friends brought planks, pebbles, and tools. Together they made the little bridge strong again.",
  "Then Megalodon tried the shortcut again. This time the bridge felt safe, smooth, and splashy-fun.",
  "‘Hooray for Megalodon!’ the trucks cheered. Now everyone could reach the beach parade on time.",
  "At the beach parade, Megalodon splashed past shells, flags, and smiling friends. Everyone waved and cheered for him.",
  "His monster-truck friends rolled beside him with the big beach banner. The parade was splashy, silly, and full of fun.",
  "When the parade was done, everyone thanked Megalodon. ‘You helped us get here safe and on time!’ they said.",
  "Megalodon smiled as he rolled by the gentle waves. The ocean sparkled, and the sky turned soft gold and pink.",
  "Back at his cozy seaside garage, Megalodon washed off the mud and sand. He felt proud of his splashy day.",
  "That night, Megalodon closed his sleepy eyes and listened to the waves. ‘Goodnight, ocean,’ he whispered."
]
},
{
id: 'monster-mutt-dalmatian', title: 'Monster Mutt Dalmatian and the Firehouse Race', category: 'Monster Jam',
description: 'Monster Mutt Dalmatian helps prepare the firehouse track, races safely, and stops to help a friend.',
keywords: ['monster mutt dalmatian','monster jam','monster truck','dalmatian','firehouse','race','fire truck','teamwork'],
cover: 'assets/books/monster-mutt-dalmatian/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/monster-mutt-dalmatian/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Monster Mutt Dalmatian woke up at the firehouse with a waggy smile. Today was the Firehouse Race.",
  "He rolled past shiny red doors and friendly firefighters. Everyone waved and cheered.",
  "At the race track, bright cones and little ramps waited. But one hose bridge was still not ready.",
  "‘I can help!’ barked Monster Mutt Dalmatian. He hurried to the practice lane.",
  "He carried a bundle of soft race flags to the starting line. The track began to look ready.",
  "Then he helped move a light water barrel beside the hose bridge. Splash! It made everyone giggle.",
  "A little red fire cart brought the final safety cones. Monster Mutt Dalmatian lined them up carefully.",
  "Friends and families clapped under the Firehouse Race banner. Monster Mutt Dalmatian smiled and waited at the line.",
  "He took one practice zoom over the hose bridge. He felt fast, brave, and happy.",
  "Then he rolled back to the start in his red helmet. He held the soft flags while everyone got ready.",
  "The Firehouse Race began with a happy cheer. Monster Mutt Dalmatian rolled off fast, safe, and steady.",
  "Next came the splash lane. Water sparkled as he drove through with a joyful whoosh!",
  "A little friend got stuck near the track. Monster Mutt Dalmatian stopped to help, and then they rolled on together.",
  "At the finish line, everyone clapped and barked. Monster Mutt Dalmatian won with teamwork and a big smile.",
  "That night, he rested at the cozy firehouse. ‘Goodnight, little champion,’ whispered the quiet garage."
]
},
{
id: 'zombie-sleepy-stadium', title: 'Zombie and the Sleepy Stadium', category: 'Monster Jam',
description: 'Zombie and his friends prepare the quiet stadium for a gentle nighttime roll under the stars.',
keywords: ['zombie','monster truck','sleepy stadium','stadium','nighttime','flags','little fans','teamwork','bedtime'],
cover: 'assets/books/zombie-sleepy-stadium/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/zombie-sleepy-stadium/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Zombie the monster truck loved the little stadium. Every evening, he took one gentle lap before bed.",
  "Tonight the big stadium felt quiet and calm. Zombie was getting ready for the Sleepy Stadium Roll.",
  "“Ready, Zombie?” called Tilly the tow truck. Zombie gave a cheerful rumble-rumble.",
  "But near the first turn, Zombie saw some loose paper flags. They had blown onto the track after a breezy day.",
  "Zombie slowed down right away. “These flags could block someone’s view,” he said kindly.",
  "Tilly brought colorful flags to the track. Together, the friends made the stadium look cheerful and safe.",
  "Zombie and his friends worked side by side. Together, they clipped the flags into a neat line.",
  "The first slow lap began under the stars. Zombie rolled carefully, and the little fans clapped.",
  "Zombie tested the corner with a slow, safe roll. “It feels perfect now!” he said.",
  "At the next turn, a banner came loose in the breeze. Zombie stopped so everyone could help.",
  "Tilly held the banner steady while Zombie lifted it gently. Soon the sleepy stadium looked perfect again.",
  "Now the friends rolled side by side around the track. No one raced too fast, and everyone smiled.",
  "The little fans waved good night from the stands. Zombie gave a happy rumble and a gentle grin.",
  "The moon shone over the quiet stadium. The lights grew soft as the trucks parked together.",
  "Soon the stadium grew quiet and still. Zombie smiled good night and rolled home for a cozy sleep."
]
},
{
id: 'towie-stuck-little-van', title: 'Towie the Tow Truck and the Stuck Little Van', category: 'Construction Vehicles',
description: 'Towie makes a careful plan to help Willow out of the mud and bring her safely home.',
keywords: ['towie','tow truck','willow','little van','stuck','mud','cozy corner','rescue','construction','teamwork'],
cover: 'assets/books/towie-stuck-little-van/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/towie-stuck-little-van/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "One quiet evening, Towie rolled along the road through Cozy Corner. The sky was glowing gold, and the village felt calm and sleepy.",
  "Towie loved helping friends big and small. He always kept a kind eye on the road ahead.",
  "At the bend near Cozy Corner, Towie heard a tiny call. A little van named Willow was stuck in the mud.",
  "Willow’s wheels slipped and spun in the squishy patch. ‘Don’t worry,’ said Towie. ‘I can help you.’",
  "Towie backed up carefully and got his tow hook ready. He made sure everything was safe and snug.",
  "Willow took a deep breath and waited very still. Towie gave a gentle tug to start the rescue.",
  "Slowly, slowly, the mud began to loosen. Willow wiggled this way and that.",
  "The muddy patch let go a little more. ‘That’s it!’ cheered Towie with a happy smile.",
  "With one careful pull, Willow rolled free. ‘Thank you, Towie!’ she said with a happy beep.",
  "Willow was free, but still muddy. Towie gave her a careful check. “You are safe,” he said.",
  "Towie guided Willow to a dry, safe spot. The village friends clapped and smiled.",
  "At the little garage, Towie checked Willow’s wheels. ‘All safe and sound!’ he said.",
  "Willow drove slowly beside Towie through Willow Vale. The sky turned soft and golden.",
  "Back in the village square, everyone waved good night. Willow felt brave and happy again.",
  "‘Helping friends is the best part of the day,’ said Towie. Then he rolled home for a cozy sleep."
]
},
{
id: 'cranky-wobbly-sign', title: 'Cranky the Crane Truck and the Wobbly Sign', category: 'Construction Vehicles',
description: 'Cranky and his friends work carefully together to make the bakery sign straight and steady again.',
keywords: ['cranky','crane truck','wobbly sign','bright meadow','bakery','bella','construction','repair','teamwork'],
cover: 'assets/books/cranky-wobbly-sign/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/cranky-wobbly-sign/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Cranky the Crane Truck loved helping his town friends every day.",
  "One morning, he noticed the bakery’s big sign wobbling in the wind.",
  "Cranky rolled over to take a careful look. The bakery sign wobbled this way and that.",
  "Cranky smiled. “Don’t worry, Bella. I’ll fix it nice and tall!”",
  "He parked carefully and set his boom up high.",
  "Cranky lifted the sign with a strong and steady hug.",
  "He held the sign up straight and checked the first bolts.",
  "Bella clapped her little hands. “It looks better already!” she said.",
  "Cranky waved with a smile. “We can finish it together,” he said.",
  "Slowly and carefully, Cranky set the sign in just the right place. The chains held it nice and straight.",
  "Bella tightened the last little bolts while Cranky stayed close. Soon the wobbly sign was safe and strong again.",
  "The neighbors smiled when they saw the bakery sign standing tall. “Hooray for Cranky!” they cheered.",
  "The sign stood straight and steady at last. Everyone cheered, and Bella brought out a sweet surprise.",
  "As the sky turned golden, the bakery sign glowed in the evening light. Cranky and his friends waved goodnight to Bright Meadow.",
  "Cranky felt proud of the safe, steady sign. Then the sleepy crane truck rolled off for a cozy night’s rest."
]
},
{
id: 'lila-rooftop-balloon', title: 'Lila the Ladder Truck and the Rooftop Balloon', category: 'Emergency Vehicles',
description: 'Lila raises her ladder slowly and safely to rescue a little red balloon from the bakery roof.',
keywords: ['lila','ladder truck','fire truck','rooftop balloon','red balloon','sunnyville','bakery','rescue','emergency','teamwork'],
cover: 'assets/books/lila-rooftop-balloon/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/lila-rooftop-balloon/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Lila the red ladder truck loved helping in Sunny Town. She always watched for little jobs up high.",
  "One warm evening, the town bakery was getting ready for a tiny party. Bright balloons bobbed in the soft sunset breeze.",
  "Then Lila spotted a red balloon on the bakery roof. “We should help before the wind blows it away,” she said.",
  "The balloon landed on the bakery rooftop near the chimney. It wiggled in the breeze and would not come down.",
  "Lila carefully raised her ladder up, up, up. She moved slowly so the balloon would not pop.",
  "Lila’s hook came close to the red balloon. She moved slowly and carefully.",
  "Friends gathered on the street and watched quietly. Lila held her ladder very still.",
  "Then a little gust of wind pushed the balloon farther along the roof. “Almost,” whispered Lila, staying calm and careful.",
  "“Please keep the street clear,” Lila said to her friends. Then she stretched her ladder a little farther toward the balloon.",
  "The little girl held her balloon tight. “Thank you, Lila!” she said with a smile.",
  "Everyone clapped in Sunnyville Bakery square. Lila gave a happy little beep.",
  "The baker said, ‘Thank you, Lila.’ He shared a sweet treat with all the friends.",
  "Then Lila lowered her ladder, slow and steady. “Safe jobs are the very best jobs,” she said.",
  "Soon the moon rose over Sunnyville. Lila rolled home feeling proud and calm.",
  "At the fire station, Lila whispered, ‘Good night.’ Then the helpful ladder truck rested for bed."
]
},
{
id: 'chev-camaro', title: 'Chev the Camaro and the Sleepy Speedway', category: 'Monster Jam',
description: 'Chev and his friends make the little speedway smooth and safe for a gentle moonlight roll before bed.',
keywords: ['chev','camaro','race car','race cars','speedway','moonlight','safe driving','teamwork','bedtime'],
cover: 'assets/books/chev-camaro/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/chev-camaro/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Tonight the sun was setting at Sleepy Speedway. Chev was ready for a calm evening cruise.",
  "Gentle lights glowed around the track. Chev smiled at his good friends.",
  "They had a special plan for the evening. Tonight was the Sleepy Speedway Parade.",
  "Soon a few little fans arrived to watch. They sat quietly and smiled.",
  "Chev slowed down right away. ‘Pebbles can make our wheels slip,’ he said gently.",
  "Tilly brought a little brush. Milo the road roller came to help smooth the track.",
  "Chev rolled slowly past the flags and lights. He felt proud of the glowing track.",
  "Chev and his friends lined up on the smooth track. The little fans smiled from the glowing stands.",
  "Chev checked the turn with a slow, safe roll. ‘It feels perfect now!’ he said.",
  "The little fans clapped as Chev rolled by. He gave a happy beep and smiled.",
  "Then Chev and his friends rolled side by side. Their sleepy parade made everyone feel cozy.",
  "At the finish line, the friends parked in a neat row. The speedway twinkled softly in the moonlight.",
  "One by one, the little fans waved good night. The sleepy speedway grew calm and quiet.",
  "The moon rose higher over the quiet stands. Chev and his friends shared one last soft smile.",
  "‘Good teamwork made tonight special,’ Chev whispered. Then the bright yellow race car rolled home for a cozy sleep."
]
},
{
id: 'dragon-glowing-cave-trail', title: 'Dragon and the Glowing Cave Trail', category: 'Monster Jam',
description: 'Dragon and his friends follow a glowing crystal trail, help one another, and find a peaceful cave.',
keywords: ['dragon','monster truck','glowing cave','crystals','blue thunder','earth shaker','trail','teamwork','bedtime'],
cover: 'assets/books/dragon-glowing-cave-trail/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/dragon-glowing-cave-trail/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Dragon loved exploring near the mountain trail. One evening, he spotted a soft blue glow by the cave.",
  "Blue Thunder rolled up with a curious smile. ‘Should we go see what is glowing?’ he asked.",
  "Earth Shaker rumbled over with his bright lights on. ‘I’ll come too,’ he said in a calm, steady voice.",
  "The three friends followed the glowing cave trail. Tiny blue stones sparkled beside the path.",
  "A family of little bats fluttered near the cave roof. Dragon slowed down so they would not be scared.",
  "Inside the cave, the glow came from shiny crystal rocks. They lit the trail like sleepy stars.",
  "Blue Thunder noticed a small pile of stones in the way. The friends worked together to clear a safe path.",
  "Soon they reached a quiet pool deep in the cave. The glowing crystals twinkled in the water.",
  "Dragon smiled at the peaceful shining trail. “This is a lovely place for a gentle night ride,” he said.",
  "Blue Thunder watched the crystal water shimmer. ‘It feels quiet and cozy in here,’ he whispered.",
  "Earth Shaker carefully moved one last little stone. The trail was smooth and safe for everyone now.",
  "Dragon, Blue Thunder, and Earth Shaker smiled together. They knew they had found a special place.",
  "Soon they turned around and followed the shining trail back. The cave felt calm and friendly all the way.",
  "Outside, the moon hung over the quiet mountains. “What a lovely adventure,” said Dragon.",
  "Then the friends rolled home under the sleepy stars. They felt cozy, peaceful, and ready for bed."
]
},
{
id: 'max-d-twisty-training-track', title: 'Max-D and the Twisty Training Track', category: 'Monster Jam',
description: 'Max-D practices careful turns and helps his friends make the twisty training track safe and ready.',
keywords: ['max-d','max d','monster truck','twisty track','training track','practice','flags','turns','teamwork','bedtime'],
cover: 'assets/books/max-d-twisty-training-track/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/max-d-twisty-training-track/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "One quiet evening, Max-D rolled to the twisty training track. He was ready to practice slow and careful turns.",
  "The track curved left, then right, then round again. Little cones and flags showed Max-D where to go.",
  "‘I can do this one step at a time,’ said Max-D. He took the first bend with a steady smile.",
  "Max-D rumbled gently between the bright orange cones. He made each turn a little smoother than the last.",
  "At the next corner, a small practice flag tipped sideways in the breeze. Max-D stopped so the track would stay neat and safe.",
  "With a careful nudge, Max-D helped the flag stand tall again. Then he rolled on down the track.",
  "Soon a few little truck friends came to watch. They cheered quietly from beside the rail.",
  "Under the glowing lights, Max-D made his smoothest lap yet. Around the twisty turns he rolled with calm, proud care.",
  "The moon peeked over the hills as practice came to an end. Max-D felt happy and ready for one last gentle ride.",
  "Soon Max-D practiced one more careful turn. The little training track glowed softly all around.",
  "A checkered flag leaned sideways in the breeze. Max-D and his friends made it stand up straight again.",
  "Then the friends parked side by side to rest. They listened to the quiet sounds of the night.",
  "From the stands, the little fans waved good night. Max-D gave a happy rumble and a gentle smile.",
  "The stars twinkled over the twisty training track. Everyone felt proud of the smooth, careful practice.",
  "At last the sleepy track grew still and calm. Max-D rolled home ready for a cozy sleep."
]
},
{
id: 'eddie-buried-water-pipe', title: 'Eddie the Excavator and the Buried Water Pipe', category: 'Construction Vehicles',
description: 'Eddie discovers a leaking buried pipe and works carefully with Rory and the construction crew to fix it.',
keywords: ['eddie','excavator','buried water pipe','rory','repair truck','construction','leak','digging','teamwork','bedtime'],
cover: 'assets/books/eddie-buried-water-pipe/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/eddie-buried-water-pipe/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "This morning, Eddie saw a puddle by the work path. ‘That water should not be there,’ he said.",
  "Eddie listened very carefully. He heard a tiny gurgle under the ground.",
  "‘A buried water pipe might be leaking!’ Eddie knew he had to dig with care.",
  "Scoop by scoop, Eddie moved the dirt aside. Soon a blue pipe peeked out below.",
  "Oh dear! The pipe had a crack. Little drops splashed into the puddle.",
  "Eddie called Rory the Repair Truck. Rory rolled over with a cheerful beep.",
  "They set out cones and made the spot safe. Then they looked closely at the broken pipe.",
  "Eddie dug a little wider around the pipe. Now Rory had room to work.",
  "Rory brought a shiny new pipe piece. ‘We can fix it together!’ he said.",
  "Eddie watched a helper truck tip smooth stones beside the pipe. The stones made a soft bed for Rory's new piece.",
  "Eddie held the space open, steady and wide. The broken pipe was fixed right inside.",
  "Then the dripping water finally stopped. ‘Hooray!’ cheered the friends at the site.",
  "Eddie gently tucked the earth back into place. Soon the ground looked neat and smooth again.",
  "The sun went down on the quiet work site. Everyone smiled at the safe little road.",
  "‘Good teamwork fixed the buried pipe,’ said Eddie. Then he rolled home for a cozy sleep."
]
},
{
id: 'freddy-smoky-campfire', title: 'Freddy the Fire Engine and the Smoky Campfire', category: 'Emergency Vehicles',
description: 'Freddy and his friends carefully cool a smoky campfire so Pinecone Park can settle down safely for the night.',
keywords: ['freddy','fire engine','fire truck','smoky campfire','pinecone park','camping','fire safety','emergency','teamwork','bedtime'],
cover: 'assets/books/freddy-smoky-campfire/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/freddy-smoky-campfire/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "At Pinecone Park, a campfire was still making smoky puffs. The sleepy campsite needed a little help.",
  "Freddy the Fire Engine saw the smoke. “I can help make it safe,” he said.",
  "Freddy rolled down the forest road. His lights glowed softly in the evening.",
  "At the campsite, Freddy saw dry leaves near the fire ring. “We should cool this campfire down,” he said.",
  "Ranger Robin came to help right away. Together, the friends made a careful plan.",
  "Freddy sprayed a gentle shower of water. The smoky puffs began to fade away.",
  "Ranger Robin moved the camping bucket and rake to the side. The campsite started to look neat and safe.",
  "Soon the campfire was out, and the stones felt cool. The forest smelled fresh and clean again.",
  "Fireflies twinkled as Freddy checked the quiet campsite. Everything was safe for a cozy night.",
  "Soon the smoke was gone, and the campfire was safe. Everyone thanked Freddy for helping so quickly.",
  "The campers poured water one more time. Then they covered the fire until it was cool.",
  "Freddy smiled as Pinecone Park grew calm again. The tall pine trees swayed softly in the night breeze.",
  "The little campers waved good night. They promised to always be careful with campfires.",
  "Freddy rolled slowly past the quiet tents and glowing lanterns. Pinecone Park felt peaceful and cozy once more.",
  "Under the stars, Freddy headed home with a happy heart. Helping friends stay safe made bedtime feel just right."
]
},
{
id: 'tess-quiet-night-drive', title: 'Tess the Tesla and the Quiet Night Drive', category: 'Monster Jam',
description: 'Tess enjoys a peaceful evening drive and helps Ollie find his way home through the softly glowing town.',
keywords: ['tess','tesla','electric car','race cars','quiet night drive','ollie','lantern lane','charging','helping','bedtime'],
cover: 'assets/books/tess-quiet-night-drive/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/tess-quiet-night-drive/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "As the sky turned pink and purple, Tess got ready for a quiet night drive. She loved the peaceful roads and the twinkling lights.",
  "Tess rolled softly through Sunnyville. Her electric wheels were smooth and quiet.",
  "Near Moonbeam Park, Tess saw a little car named Ollie. ‘I cannot find Lantern Lane,’ he said.",
  "Tess smiled kindly. ‘You can drive with me,’ she said. ‘My lights will show the way.’",
  "The two friends drove slowly past the quiet shops. Warm windows glowed in the gentle night.",
  "At the top of Lantern Hill, Tess paused for a moment. The town below sparkled like tiny stars.",
  "Soon they reached Lantern Lane. Ollie gave a happy beep when he saw his house lights.",
  "‘Thank you, Tess!’ said Ollie. Tess felt warm and proud as she continued her gentle drive.",
  "Then Tess drove to the hilltop charger for a short rest. The moon rose high above the quiet town.",
  "After her short rest, Tess unplugged and rolled on. The quiet road curved gently beneath the stars.",
  "Tess drove past sleepy trees and tiny fireflies twinkling like stars. Everything was peaceful and still.",
  "From the hill, Tess looked down at the twinkling town. ‘Good night, everyone,’ she whispered.",
  "A little fog rolled in, but Tess’s bright lights helped her see. She drove slow and safe.",
  "Tess arrived home and rolled in for a cozy rest. ‘What a quiet, wonderful night,’ she said.",
  "Tess closed her headlights and dreamed of tomorrow’s adventures. Good night, little driver. Sleep tight!"
]
},
{
id: 'earth-shaker-wobbly-dirt-bridge', title: 'Earth Shaker and the Wobbly Dirt Bridge', category: 'Monster Jam',
description: 'Earth Shaker helps two rabbits make a wobbly forest bridge strong, steady, and safe.',
keywords: ['earth shaker','monster truck','dirt bridge','forest','rabbits','clover meadow','teamwork','helping'],
cover: 'assets/books/earth-shaker-wobbly-dirt-bridge/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/earth-shaker-wobbly-dirt-bridge/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Earth Shaker rumbled along Sunny Forest Trail. He loved helping friends in the woods.",
  "By the creek, he saw a little dirt bridge wobble. Two rabbits waited on the path.",
  "The rabbits wanted to cross to Clover Meadow. ‘The bridge feels too shaky,’ they said.",
  "Earth Shaker looked very carefully. “I can help make it strong,” he said.",
  "First, he pressed the loose dirt flat with his big tires. Pat, pat, pat went the ground.",
  "Then he rolled small stones into the soft spots. The bridge started to feel steadier.",
  "Next, Earth Shaker nudged a sturdy log beside the edge. It helped hold the dirt in place.",
  "Earth Shaker tested the bridge one more time. Wobble, wobble... then it felt much better!",
  "The rabbits stepped onto the bridge very slowly. ‘It feels safe now!’ they cheered.",
  "The little rabbits hopped onto the bridge once more. This time it felt strong, steady, and safe.",
  "One by one, the rabbits crossed to the other side. Earth Shaker smiled as he watched them go.",
  "‘Thank you, Earth Shaker!’ the rabbits cheered. They brought him wildflowers from the meadow.",
  "As the sun began to set, Earth Shaker looked at the bridge. It was no longer wobbly at all.",
  "Earth Shaker rumbled slowly home through the quiet forest. The sky turned soft and golden above the trees.",
  "‘Helping friends feels wonderful,’ said Earth Shaker. Then he rested for the night beneath the twinkling stars."
]
},
{
id: 'son-uva-digger-moonlit-hill-climb', title: 'Son-uva Digger and the Moonlit Hill Climb', category: 'Monster Jam',
description: 'Son-uva Digger takes a calm, careful climb up Moonbeam Hill beneath the silver moon.',
keywords: ['son-uva digger','monster truck','moonlit hill','moonbeam hill','hill climb','night','bravery','careful'],
cover: 'assets/books/son-uva-digger-moonlit-hill-climb/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/son-uva-digger-moonlit-hill-climb/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "One calm evening, Son-uva Digger rolled to Moonbeam Hill. He was ready for a careful hill climb.",
  "The hill looked tall beneath the silver moon. ‘Slow and steady,’ Son-uva Digger said.",
  "At the first bump, the loose dirt wiggled. Son-uva Digger kept his wheels straight.",
  "Higher and higher he climbed. The little lights below began to twinkle.",
  "A few pebbles rolled down the path. Son-uva Digger stayed calm and did not rush.",
  "His friends cheered from the bottom of the hill. ‘You can do it!’ they called.",
  "Son-uva Digger found a smooth line up the slope. Grip, grip, grip went his big tires.",
  "Near the top, the moon shone bright. Son-uva Digger felt brave and strong.",
  "He stopped at a high lookout. He smiled at the sparkling town below and rested.",
  "Near the top, Son-uva Digger slowed down and took a careful breath. ‘Almost there,’ he whispered.",
  "At last he reached the hilltop. The moon shone bright above him.",
  "Below him, the little lights of the town twinkled softly.",
  "He looked at the moonlit path behind him. ‘I did it,’ he said happily.",
  "Then he rolled gently down the sleepy hill. The night air felt calm and cool.",
  "Back home, Son-uva Digger felt brave and proud. Good night, Moonbeam Hill."
]
},
{
id: 'benny-backhoe-little-garden-pond', title: 'Benny the Backhoe and the Little Garden Pond', category: 'Construction Vehicles',
description: 'Benny clears and shapes a muddy garden pond so the ducklings, frog, and flowers can enjoy it.',
keywords: ['benny','backhoe','garden pond','ducklings','frog','lily pads','construction','helping'],
cover: 'assets/books/benny-backhoe-little-garden-pond/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/benny-backhoe-little-garden-pond/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "One sunny morning, Benny saw a little garden pond. The water was muddy after the rain.",
  "The ducklings could not splash. The frog had nowhere to sit.",
  "‘I can help!’ said Benny. He scooped the heavy mud away.",
  "Then Benny used his backhoe arm. He shaped the pond nice and round.",
  "Benny placed smooth stones all around. The little pond looked tidy and strong.",
  "Fresh water shimmered in the sun. Pink lilies floated on top.",
  "The ducklings swam, and the frog found a lily pad.",
  "The flowers drank the pond water. The whole garden seemed to smile.",
  "‘What a lovely little pond,’ said Benny. Then he rested in the golden glow.",
  "Soon, little ducks came to visit the pond. They paddled in circles and gave happy quacks.",
  "Benny placed a few smooth stones by the side. Now the pond was easy to reach.",
  "The flowers leaned close to see the shining water. The little garden looked beautiful and new.",
  "As the sun began to set, the garden friends smiled. Everyone loved the little pond.",
  "Soon, fireflies twinkled over the quiet pond. Benny felt proud of his careful work.",
  "‘Good night, little pond,’ Benny whispered softly. Then he rolled home for a cozy sleep."
]
},
{
id: 'finn-fireboat-drifting-sailboat', title: 'Finn the Fireboat and the Drifting Sailboat', category: 'Emergency Vehicles',
description: 'Finn calmly guides a worried little sailboat away from the rocks and safely back to Seabreeze Harbor.',
keywords: ['finn','fireboat','sailboat','seabreeze harbor','harbor','rescue','emergency','helping'],
cover: 'assets/books/finn-fireboat-drifting-sailboat/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/finn-fireboat-drifting-sailboat/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Finn the Fireboat began his morning patrol in Seabreeze Harbor. He liked helping everyone feel safe.",
  "One breezy morning, Finn spotted a little sailboat. It was drifting away from the dock.",
  "The little sailboat looked worried. ‘Oh dear,’ it said. ‘I can't get back by myself.’",
  "Finn floated closer and smiled. ‘Don't worry. I will help you,’ he said.",
  "Finn gently led the sailboat away from the rocks. He kept his line nice and steady.",
  "The breeze puffed, and the water wobbled. But Finn stayed calm and careful.",
  "Soon they turned back toward Seabreeze Harbor. The little sailboat felt much better.",
  "At the dock, harbor friends waved and cheered. “Hooray for Finn!” they called.",
  "Finn smiled as the little sailboat came safely in. The warm sunset made the harbor glow.",
  "Finn held the tow line snug beside the dock. The little sailboat stayed close and safe.",
  "The little sailboat smiled. “Thank you, Finn,” he said. “I’m glad to be back at the dock.”",
  "Finn kept the line gentle while they rested by the dock. The water shimmered softly in the evening light.",
  "At the dock, harbor friends waved good night. Everyone felt safe and happy again.",
  "Finn made one last calm patrol past the lighthouse. Seabreeze Harbor was peaceful and still.",
  "Then Finn rested by the dock and watched the moon. Good night, Finn. Sleep tight!"
]
},
{
id: 'cody-cement-mixer-cracked-sidewalk', title: 'Cody the Cement Mixer and the Cracked Sidewalk', category: 'Construction Vehicles',
description: 'Cody repairs a cracked sidewalk on Maple Lane so all the neighborhood animals can travel safely.',
keywords: ['cody','cement mixer','cracked sidewalk','maple lane','construction','cement','animals','helping'],
cover: 'assets/books/cody-cement-mixer-cracked-sidewalk/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/cody-cement-mixer-cracked-sidewalk/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "One sunny morning, Cody the Cement Mixer rolled down Maple Lane. He noticed a sidewalk with a long, bumpy crack.",
  "A bunny, a duck, and a little squirrel had to tiptoe around it. “This sidewalk needs some help,” said Cody.",
  "‘I can fix it!’ said Cody with a smile. He parked beside the path and got ready to work.",
  "First, Cody helped clear the broken pieces away. Soon the sidewalk was clean and ready.",
  "Then Cody mixed fresh, smooth cement in his turning drum. Swish, swish, swish went the mixer.",
  "Cody carefully poured the cement into the cracked sidewalk. He filled the long crack from end to end.",
  "Next, he smoothed the cement so it looked flat and neat. The little animals watched quietly.",
  "The new sidewalk looked better already. “It is strong and smooth!” cheered the animals.",
  "But the cement still needed time to dry. Cody placed bright cones nearby and waited patiently.",
  "The fresh sidewalk dried nice and smooth. “Now Maple Lane is safe again!” said Cody.",
  "Neighbors came to see the new path. They walked, skipped, and smiled.",
  "Cody cleaned the last little mess. Maple Lane looked neat and bright.",
  "Everyone thanked Cody for helping. He felt proud of his careful work.",
  "As the sun went down, Cody rolled home. The new sidewalk glowed in the evening light.",
  "Cody rested with a happy yawn. He dreamed of helping again tomorrow."
]
},
{
id: 'amy-ambulance-sleepy-kitten', title: 'Amy the Ambulance and the Sleepy Kitten', category: 'Emergency Vehicles',
description: 'Amy gives a very sleepy kitten a calm ride home through a gentle evening shower.',
keywords: ['amy','ambulance','kitten','miso','willow lane','rain','cozy ride','helping','bedtime','emergency vehicle'],
cover: 'assets/books/amy-ambulance-sleepy-kitten/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/amy-ambulance-sleepy-kitten/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "One warm evening, Amy the Ambulance finished her gentle check around Willow Lane. Her amber lights glowed softly.",
  "Near the library garden, Amy heard a tiny yawn. A ginger kitten sat beneath a bench, blinking his sleepy green eyes.",
  "“I’m Miso,” the kitten murmured. “But I played too long, and now I’m too tired to walk home.”",
  "“I can help you get there safely,” said Amy. She checked the quiet road toward Miso’s little blue cottage.",
  "A cool breeze rustled the willow leaves. Plip, plip—two raindrops landed on Amy’s shiny hood.",
  "Amy opened her rear door and lowered the little ramp. Inside waited a soft lavender blanket.",
  "Miso padded up the ramp and curled onto the blanket. “This feels cozy,” he purred.",
  "Amy rolled slowly along the lantern path. The gentle rain made tiny silver circles in the puddles.",
  "At the duck pond, a fallen branch blocked the lane. Amy stopped with plenty of room to spare.",
  "Amy spotted a smooth path around the pond. “We can take the quiet way,” she said.",
  "Around the pond they went, past sleepy ducks and shining reeds. Miso’s purr became a soft little rumble.",
  "Soon the little blue cottage appeared beyond the willow trees. Its yellow porch light shone like a star.",
  "Miso’s mama hurried onto the porch. “You brought my sleepy kitten home,” she said with a grateful smile.",
  "Miso carried the lavender blanket to his basket by the window. “Thank you for the cozy ride, Amy.”",
  "That night, Amy rested beneath the quiet moon. In the blue cottage, Miso dreamed warm and snug. Goodnight, Amy, and goodnight, Miso."
]
},
{
id: 'heli-rescue-helicopter-mountain-picnic', title: 'Heli the Rescue Helicopter and the Mountain Picnic', category: 'Emergency Vehicles',
description: 'Heli carries a picnic basket over a blocked mountain trail and finds a calm path through the mist.',
keywords: ['heli','rescue helicopter','mountain picnic','piper','park ranger pickup','lookout meadow','goat','rabbit','waterfall','mist','emergency vehicle'],
cover: 'assets/books/heli-rescue-helicopter-mountain-picnic/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/heli-rescue-helicopter-mountain-picnic/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Early one sunny morning, Heli the Rescue Helicopter woke at the Sunrise Valley rescue pad. His yellow body gleamed.",
  "Piper the Park Ranger Pickup rolled in with a picnic basket. “The meadow trail is blocked, and our mountain friends need help,” she said.",
  "Heli looked toward the high green meadow. “I can carry the picnic safely over the rocks,” he promised.",
  "First, Heli checked the breeze, his rotor, and the clear blue sky. Everything was ready for a gentle flight.",
  "Piper fastened the basket into Heli’s blue cargo sling. Heli lifted it smoothly above the soft grass.",
  "Up Heli flew above the pine forest. The little basket swayed as softly as a sleepy swing.",
  "Near the mountain, a ribbon of pearly mist drifted across Heli’s usual route. Heli slowed and hovered.",
  "Heli listened for the little waterfall beside Lookout Meadow. Splash and sparkle showed him a clearer way.",
  "Heli followed the waterfall around the misty ridge. Beyond the last pine tree, warm sunlight opened ahead.",
  "There was Lookout Meadow, bright with purple flowers. The little goat and rabbit waved from a clear landing spot.",
  "Heli lowered the basket onto the meadow together with one careful hover. The picnic arrived safe and snug.",
  "The goat opened the basket while the rabbit spread the coral picnic cloth. Sweet berries and tiny sandwiches were ready to share.",
  "Piper reached the meadow by the newly cleared trail. Everyone cheered for Heli’s calm and clever flight.",
  "As the sun turned peach and gold, Heli flew home above the quiet pines. Lookout Meadow glowed behind him.",
  "That night, Heli rested beneath a silver moon. “Goodnight, mountain friends,” he whispered, and closed his sleepy eyes."
]
},
{
id: 'cora-crane-truck-wobbly-sign', title: 'Cora the Crane Truck and the Wobbly Sign', category: 'Construction Vehicles',
description: 'Cora learns how to carry a swinging woodland sign safely through an evening breeze.',
keywords: ['cora','crane truck','wobbly sign','lantern yard','pinecone reading nook','pippa','tuck','guide ropes','construction vehicle','teamwork'],
cover: 'assets/books/cora-crane-truck-wobbly-sign/cover.webp', pages: Array.from({length:15},(_,i)=>`assets/books/cora-crane-truck-wobbly-sign/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "One sunny afternoon, Cora the Crane Truck polished her silver hook at Lantern Yard. She was ready for a careful delivery.",
  "Pippa arrived with a new wooden sign for the Pinecone Reading Nook. An open-book picture gleamed on its front.",
  "A playful hilltop breeze fluttered the marigolds. When Cora tested the lift, the wide sign grew wobbly.",
  "Cora lowered the sign at once. “A safe load should feel calm and steady,” she said.",
  "Cora shortened her boom and turned her truck toward the breeze. The next tiny lift wobbled much less.",
  "Tuck rolled over with two soft guide ropes on his hitch. “These can help the sign stay straight,” he said.",
  "Pippa clipped one guide rope to each lower corner. Tuck held both ropes gently with his sturdy hitch.",
  "Cora lifted again, slow and smooth. The sign stayed straight while Tuck rolled one small step beside it.",
  "Together they left Lantern Yard along the smooth pine path. Cora carried the steady sign low and close.",
  "At the first bend, the same breeze slipped between the pine trees. Cora stopped before the sign could sway.",
  "A thick hedge made a quiet windbreak beside the path. The friends waited there until the pine needles grew still.",
  "Soon the lanterns of the reading nook twinkled ahead. Cora carried the sign through the last quiet turn.",
  "Cora lowered the sign into its prepared base. Tuck kept the guide ropes steady until it stood safely on its own.",
  "The new sign stood straight beside the cozy books. “Slow, low, and steady worked,” Cora said with a proud smile.",
  "That night, Cora folded her boom beneath the quiet moon. She closed her sleepy hazel eyes and dreamed of steady, gentle lifts."
]
},
{
id: "blue-thunder-rainy-lantern-trail", title: "Blue Thunder and the Rainy Lantern Trail", category: "Monster Jam",
description: "After a summer shower washes away the markers for a lakeside lantern parade, Blue Thunder and a little lantern cart rebuild a safe, shining trail.",
keywords: ["blue thunder", "monster truck", "rain", "lantern trail", "silver lake", "storm", "teamwork"],
cover: "assets/books/blue-thunder-rainy-lantern-trail/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/blue-thunder-rainy-lantern-trail/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Blue Thunder loved rolling beside Silver Lake when the evening clouds turned blue.",
  "Tonight, the town prepared for the Moonlight Lantern Parade. Tiny silver stars marked the safe path.",
  "A quick summer shower splashed across the track. When it ended, the star markers had washed into puddles.",
  "Blue Thunder checked the first puddle carefully. “We can find every star,” he said.",
  "Luma shone over the wet ground. Three silver stars sparkled near the reeds.",
  "Blue Thunder nudged them onto dry stones, one by one. His big tires moved as softly as pillows.",
  "At the hill, a muddy stream covered the next part of the path. A family of ducks waited nearby.",
  "Blue Thunder and Luma placed flat stepping stones across the stream. The ducks waddled over, and another star appeared beneath a leaf.",
  "At the old wooden arch, they found the final box of markers tipped on its side. The parade would begin soon.",
  "Blue Thunder braced the box while Luma lifted the lid. Together, they counted every glowing star.",
  "They placed the stars along the dry, winding path. Each one reflected Blue Thunder’s gentle blue light.",
  "The lantern parade rolled slowly beside the lake. No one slipped, and no duck was disturbed.",
  "Mayor Maple thanked Blue Thunder and Luma. “You turned a rainy track into a shining trail.”",
  "Blue Thunder watched the lanterns fade into the quiet town. The clouds opened to reveal the moon.",
  "He parked beneath a willow tree, listening to soft drops fall. Blue Thunder closed his headlights and rested."
],
speechText: [
  "Blue Thunder loved rolling beside Silver Lake when the evening clouds turned blue.",
  "Tonight, the town prepared for the Moonlight Lantern Parade. Tiny silver stars marked the safe path.",
  "A quick summer shower splashed across the track. When it ended, the star markers had washed into puddles.",
  "Blue Thunder checked the first puddle carefully. “We can find every star,” he said.",
  "Luma shone over the wet ground. Three silver stars sparkled near the reeds.",
  "Blue Thunder nudged them onto dry stones, one by one. His big tires moved as softly as pillows.",
  "At the hill, a muddy stream covered the next part of the path. A family of ducks waited nearby.",
  "Blue Thunder and Luma placed flat stepping stones across the stream. The ducks waddled over, and another star appeared beneath a leaf.",
  "At the old wooden arch, they found the final box of markers tipped on its side. The parade would begin soon.",
  "Blue Thunder braced the box while Luma lifted the lid. Together, they counted every glowing star.",
  "They placed the stars along the dry, winding path. Each one reflected Blue Thunder’s gentle blue light.",
  "The lantern parade rolled slowly beside the lake. No one slipped, and no duck was disturbed.",
  "Mayor Maple thanked Blue Thunder and Luma. “You turned a rainy track into a shining trail.”",
  "Blue Thunder watched the lanterns fade into the quiet town. The clouds opened to reveal the moon.",
  "He parked beneath a willow tree, listening to soft drops fall. Blue Thunder closed his headlights and rested."
]
},
{
id: "pirates-curse-foggy-lighthouse", title: "Pirate’s Curse and the Foggy Lighthouse", category: "Monster Jam",
description: "When a lighthouse lens cart becomes stuck in wet sand and fog hides the hill path, Pirate’s Curse uses patience, clues, and teamwork to bring the golden light home.",
keywords: ["pirate's curse", "pirates curse", "monster truck", "fog", "lighthouse", "coral cove", "boats"],
cover: "assets/books/pirates-curse-foggy-lighthouse/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/pirates-curse-foggy-lighthouse/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Pirate’s Curse rolled along Coral Cove, where waves whispered beside a tall lighthouse.",
  "Keeper Marina was preparing the lighthouse for the evening boats. A new golden lens waited in a wooden cart.",
  "A thick fog drifted over the beach. The cart’s small wheels sank deep into the wet sand.",
  "Pirate’s Curse lowered his golden anchor hook. “A pirate never leaves treasure stuck,” he said.",
  "He pulled gently, but the cart wobbled toward a tide pool. Tiny crabs raised their claws.",
  "Marina placed wide boards under the wheels. Pirate’s Curse tried again, slow and straight.",
  "The cart rolled free, but the fog hid the path up the lighthouse hill. Even the bell sounded far away.",
  "Pip the seal splashed beside a line of bright shells. The shells curved toward the stone steps.",
  "They followed the shell trail until a fallen driftwood branch blocked the last turn.",
  "Pirate’s Curse rolled the branch safely aside. The golden lens cart climbed the clear path behind him.",
  "At the lighthouse, Marina fitted the lens into the lamp. Warm light swept across the fog.",
  "The evening boats saw the golden beam and followed it home. Their little horns tooted thanks.",
  "Marina gave Pirate’s Curse a shiny shell badge. It glimmered like buried treasure.",
  "The fog thinned, and the sea became smooth and silver. Pirate’s Curse watched the boats settle at the dock.",
  "He parked beside the lighthouse and listened to the slow waves. His engine hummed a quiet pirate lullaby."
],
speechText: [
  "Pirate’s Curse rolled along Coral Cove, where waves whispered beside a tall lighthouse.",
  "Keeper Marina was preparing the lighthouse for the evening boats. A new golden lens waited in a wooden cart.",
  "A thick fog drifted over the beach. The cart’s small wheels sank deep into the wet sand.",
  "Pirate’s Curse lowered his golden anchor hook. “A pirate never leaves treasure stuck,” he said.",
  "He pulled gently, but the cart wobbled toward a tide pool. Tiny crabs raised their claws.",
  "Marina placed wide boards under the wheels. Pirate’s Curse tried again, slow and straight.",
  "The cart rolled free, but the fog hid the path up the lighthouse hill. Even the bell sounded far away.",
  "Pip the seal splashed beside a line of bright shells. The shells curved toward the stone steps.",
  "They followed the shell trail until a fallen driftwood branch blocked the last turn.",
  "Pirate’s Curse rolled the branch safely aside. The golden lens cart climbed the clear path behind him.",
  "At the lighthouse, Marina fitted the lens into the lamp. Warm light swept across the fog.",
  "The evening boats saw the golden beam and followed it home. Their little horns sounded a gentle thank-you.",
  "Marina gave Pirate’s Curse a shiny shell badge. It glimmered like buried treasure.",
  "The fog thinned, and the sea became smooth and silver. Pirate’s Curse watched the boats settle at the dock.",
  "He parked beside the lighthouse and listened to the slow waves. His engine hummed a quiet pirate lullaby."
]
},
{
id: "thunderroarus-lost-fossil-trail", title: "ThunderROARus and the Lost Fossil Trail", category: "Monster Jam",
description: "A warm canyon wind scatters the signs for a children’s fossil walk, so ThunderROARus uses real tracks, careful observation, and sturdy stone bases to rebuild the trail.",
keywords: ["thunderroarus", "monster truck", "dinosaur", "fossil trail", "sunset fossil park", "map", "teamwork"],
cover: "assets/books/thunderroarus-lost-fossil-trail/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/thunderroarus-lost-fossil-trail/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "ThunderROARus loved Sunset Fossil Park, where red rocks looked like sleeping dinosaurs.",
  "Tonight, Ranger Tessa planned a gentle fossil walk for the young campers. Wooden footprint signs marked the trail.",
  "A warm wind whooshed through the canyon. It spun the signs around and scattered the little trail map.",
  "ThunderROARus studied the sandy ground. “Real tracks can help us rebuild the trail,” he said.",
  "Near the first rock, he found a tiny three-toed fossil print. Ranger Tessa matched it to the first sign.",
  "Farther on, a long curved mark led beneath a stone arch. A sleepy lizard watched from the shade.",
  "One footprint sign had landed on a low ledge. ThunderROARus climbed the gentle slope and nudged it down.",
  "At the canyon fork, two trails looked alike. Round pebble marks led toward the fossil shelter.",
  "Inside the shelter, the missing map was pinned beneath a flat red stone. One corner still fluttered in the wind.",
  "ThunderROARus held the stone steady while Tessa unfolded the map. The correct path curled around the canyon, not through the deep sand.",
  "They reset every sign in a heavy stone base. Now each footprint pointed the right way.",
  "The campers followed the trail and found a huge fossil rib glowing in the sunset. Everyone whispered, “Wow.”",
  "Ranger Tessa thanked ThunderROARus for using careful eyes, not just a mighty roar.",
  "The campers returned to their tents as the first stars appeared. The red rocks turned purple and calm.",
  "ThunderROARus rested beside the fossil shelter. His engine gave one tiny rumble, then grew still."
],
speechText: [
  "ThunderROARus loved Sunset Fossil Park, where red rocks looked like sleeping dinosaurs.",
  "Tonight, Ranger Tessa planned a gentle fossil walk for the young campers. Wooden footprint signs marked the trail.",
  "A warm wind rushed through the canyon. It spun the signs around and scattered the little trail map.",
  "ThunderROARus studied the sandy ground. “Real tracks can help us rebuild the trail,” he said.",
  "Near the first rock, he found a tiny three-toed fossil print. Ranger Tessa matched it to the first sign.",
  "Farther on, a long curved mark led beneath a stone arch. A sleepy lizard watched from the shade.",
  "One footprint sign had landed on a low ledge. ThunderROARus climbed the gentle slope and nudged it down.",
  "At the canyon fork, two trails looked alike. Round pebble marks led toward the fossil shelter.",
  "Inside the shelter, the missing map was pinned beneath a flat red stone. One corner still fluttered in the wind.",
  "ThunderROARus held the stone steady while Tessa unfolded the map. The correct path curled around the canyon, not through the deep sand.",
  "They reset every sign in a heavy stone base. Now each footprint pointed the right way.",
  "The campers followed the trail and found a huge fossil rib glowing in the sunset. Everyone whispered, “Wow.”",
  "Ranger Tessa thanked ThunderROARus for using careful eyes, not just a mighty roar.",
  "The campers returned to their tents as the first stars appeared. The red rocks turned purple and calm.",
  "ThunderROARus rested beside the fossil shelter. His engine made one tiny sound, then grew still."
]
},
{
id: "sparkle-smash-firefly-parade", title: "Sparkle Smash and the Firefly Parade", category: "Monster Jam",
description: "When bright lanterns and a noisy parade scare the meadow fireflies into hiding, Sparkle Smash helps create a softer celebration where every little light can shine.",
keywords: ["sparkle smash", "monster truck", "firefly parade", "starflower meadow", "sparkles", "teamwork"],
cover: "assets/books/sparkle-smash-firefly-parade/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/sparkle-smash-firefly-parade/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Sparkle Smash arrived at Starflower Meadow with pink wheels and a trail of tiny sparkles.",
  "The town was building a twilight parade for the meadow fireflies. Crystal lanterns hung from every little float.",
  "When all the lanterns switched on, the meadow became bright as noon. The fireflies hid beneath the flowers.",
  "Sparkle Smash dimmed her headlights. “Maybe the smallest lights need a gentler welcome.”",
  "She and Twinkle covered the crystal lanterns with soft paper stars. The glare became a warm glow.",
  "They moved the loud drum float to the far end of the field. A quiet bell cart took its place.",
  "One shy firefly blinked above a daisy. Then two more blinked near Sparkle Smash’s sparkling hood.",
  "A breeze tangled the ribbon arch across the parade path. Sparkle Smash stopped before touching it.",
  "Twinkle loosened the ribbons while Sparkle Smash held the arch steady. A clear, softly lit opening appeared.",
  "The first fireflies floated through the opening. Their tiny lights joined the star lanterns one by one.",
  "Sparkle Smash led the parade at a slow, smooth roll. No horns blared and no wheels rushed.",
  "Soon the whole meadow shimmered with pink, gold, and green lights. The fireflies danced safely above the flowers.",
  "The townsfolk thanked Sparkle Smash for making the celebration soft enough for everyone.",
  "The parade ended beside a quiet pond. The lanterns went dark, but the fireflies kept glowing.",
  "Sparkle Smash rested beneath the ribbon arch. Her last sparkle winked like a bedtime star."
],
speechText: [
  "Sparkle Smash arrived at Starflower Meadow with pink wheels and a trail of tiny sparkles.",
  "The town was building a twilight parade for the meadow fireflies. Crystal lanterns hung from every little float.",
  "When all the lanterns switched on, the meadow became bright as noon. The fireflies hid beneath the flowers.",
  "Sparkle Smash dimmed her headlights. “Maybe the smallest lights need a gentler welcome.”",
  "She and Twinkle covered the crystal lanterns with soft paper stars. The glare became a warm glow.",
  "They moved the loud drum float to the far end of the field. A quiet bell cart took its place.",
  "One shy firefly blinked above a daisy. Then two more blinked near Sparkle Smash’s sparkling hood.",
  "A breeze tangled the ribbon arch across the parade path. Sparkle Smash stopped before touching it.",
  "Twinkle loosened the ribbons while Sparkle Smash held the arch steady. A clear, softly lit opening appeared.",
  "The first fireflies floated through the opening. Their tiny lights joined the star lanterns one by one.",
  "Sparkle Smash led the parade at a slow, smooth roll. No horns blared and no wheels rushed.",
  "Soon the whole meadow shimmered with pink, gold, and green lights. The fireflies danced safely above the flowers.",
  "The townsfolk thanked Sparkle Smash for making the celebration soft enough for everyone.",
  "The parade ended beside a quiet pond. The lanterns went dark, but the fireflies kept glowing.",
  "Sparkle Smash rested beneath the ribbon arch. Her last sparkle winked like a bedtime star."
]
},
{
  "id": "wally-street-sweeper-windy-leaf-parade",
  "title": "Wally the Street Sweeper and the Windy Leaf Parade",
  "category": "City Service Vehicles",
  "description": "Wally follows a windblown ribbon of autumn leaves and turns it into a cheerful parade path through Starleaf Square.",
  "keywords": [
    "wally",
    "street sweeper",
    "leaf parade",
    "starleaf square",
    "autumn",
    "city service vehicle"
  ],
  "cover": "assets/books/wally-street-sweeper-windy-leaf-parade/cover.webp",
  "pages": [
    "assets/books/wally-street-sweeper-windy-leaf-parade/page-01.webp",
    "assets/books/wally-street-sweeper-windy-leaf-parade/page-02.webp",
    "assets/books/wally-street-sweeper-windy-leaf-parade/page-03.webp",
    "assets/books/wally-street-sweeper-windy-leaf-parade/page-04.webp",
    "assets/books/wally-street-sweeper-windy-leaf-parade/page-05.webp",
    "assets/books/wally-street-sweeper-windy-leaf-parade/page-06.webp",
    "assets/books/wally-street-sweeper-windy-leaf-parade/page-07.webp",
    "assets/books/wally-street-sweeper-windy-leaf-parade/page-08.webp",
    "assets/books/wally-street-sweeper-windy-leaf-parade/page-09.webp",
    "assets/books/wally-street-sweeper-windy-leaf-parade/page-10.webp",
    "assets/books/wally-street-sweeper-windy-leaf-parade/page-11.webp",
    "assets/books/wally-street-sweeper-windy-leaf-parade/page-12.webp",
    "assets/books/wally-street-sweeper-windy-leaf-parade/page-13.webp",
    "assets/books/wally-street-sweeper-windy-leaf-parade/page-14.webp",
    "assets/books/wally-street-sweeper-windy-leaf-parade/page-15.webp"
  ],
  "narration": [
    "Wally loved sweeping Starleaf Square at sunset. Red, yellow, and orange leaves danced around his wheels.",
    "Tonight was the Leaf Parade in town. Colorful flags fluttered all around the gazebo.",
    "Then a windy WHOOSH rushed through the square. Leaves swirled down every little street.",
    "“Oh dear,” said Wally. “The leaf path blew away!” He switched on his whirry brushes.",
    "Wally followed a ribbon of leaves past the bakery. He swept them into one neat, curly line.",
    "At the fountain, leaves splashed into the water. Wally gently brushed them back onto the path.",
    "By the little bridge, leaves hid behind benches and flower pots. Wally swept every leaf into the growing trail.",
    "Soon the leaf trail twirled back toward the square. It looked like a bright, windy ribbon.",
    "Wally reached the parade arch as the breeze grew soft. The leaf path was almost ready for everyone to follow.",
    "The first families followed the leaf path beneath the arch. Wally rolled beside them at a slow, careful pace.",
    "Wally swept a few stray leaves back into line. The parade path stayed neat and bright.",
    "The leaf path curled around the fountain in a bright, happy ribbon. Everyone smiled as the parade rolled on.",
    "The whole square followed the glowing leaf trail. Wally felt proud of his careful work.",
    "When the parade was done, Wally gave one last tidy sweep. Starleaf Square looked cozy, calm, and clean.",
    "The lanterns twinkled softly as Wally parked by the gazebo. Goodnight, Wally. Goodnight, Windy Leaf Parade."
  ],
  "speechText": [
    "Wally loved sweeping Starleaf Square at sunset. Red, yellow, and orange leaves danced around his wheels.",
    "Tonight was the Leaf Parade in town. Colorful flags fluttered all around the gazebo.",
    "Then a windy whoosh rushed through the square. Leaves swirled down every little street.",
    "“Oh dear,” said Wally. “The leaf path blew away!” He switched on his whirry brushes.",
    "Wally followed a ribbon of leaves past the bakery. He swept them into one neat, curly line.",
    "At the fountain, leaves splashed into the water. Wally gently brushed them back onto the path.",
    "By the little bridge, leaves hid behind benches and flower pots. Wally swept every leaf into the growing trail.",
    "Soon the leaf trail twirled back toward the square. It looked like a bright, windy ribbon.",
    "Wally reached the parade arch as the breeze grew soft. The leaf path was almost ready for everyone to follow.",
    "The first families followed the leaf path beneath the arch. Wally rolled beside them at a slow, careful pace.",
    "Wally swept a few stray leaves back into line. The parade path stayed neat and bright.",
    "The leaf path curled around the fountain in a bright, happy ribbon. Everyone smiled as the parade rolled on.",
    "The whole square followed the glowing leaf trail. Wally felt proud of his careful work.",
    "When the parade was done, Wally gave one last tidy sweep. Starleaf Square looked cozy, calm, and clean.",
    "The lanterns twinkled softly as Wally parked by the gazebo. Goodnight, Wally. Goodnight, Windy Leaf Parade."
  ]
},
{
  "id": "ra-ratata-cracked-playground-path",
  "title": "Ra the Ratata and the Cracked Playground Path",
  "category": "Construction Vehicles",
  "description": "Ra and Didi carefully replace a cracked path so Pebble Park is smooth, safe, and ready for play.",
  "keywords": [
    "ra the ratata",
    "ra",
    "excavator",
    "didi",
    "dump truck",
    "playground",
    "cracked path",
    "pebble park"
  ],
  "cover": "assets/books/ra-ratata-cracked-playground-path/cover.webp",
  "pages": [
    "assets/books/ra-ratata-cracked-playground-path/page-01.webp",
    "assets/books/ra-ratata-cracked-playground-path/page-02.webp",
    "assets/books/ra-ratata-cracked-playground-path/page-03.webp",
    "assets/books/ra-ratata-cracked-playground-path/page-04.webp",
    "assets/books/ra-ratata-cracked-playground-path/page-05.webp",
    "assets/books/ra-ratata-cracked-playground-path/page-06.webp",
    "assets/books/ra-ratata-cracked-playground-path/page-07.webp",
    "assets/books/ra-ratata-cracked-playground-path/page-08.webp",
    "assets/books/ra-ratata-cracked-playground-path/page-09.webp",
    "assets/books/ra-ratata-cracked-playground-path/page-10.webp",
    "assets/books/ra-ratata-cracked-playground-path/page-11.webp",
    "assets/books/ra-ratata-cracked-playground-path/page-12.webp",
    "assets/books/ra-ratata-cracked-playground-path/page-13.webp",
    "assets/books/ra-ratata-cracked-playground-path/page-14.webp",
    "assets/books/ra-ratata-cracked-playground-path/page-15.webp"
  ],
  "narration": [
    "Ra the Ratata loved helping at Pebble Park. His breaker said, “Ra-ta-ta! Ra-ta-ta!”",
    "One morning, Ra saw a cracked path by the playground. It was bumpy and wiggly.",
    "“This path needs a smooth new start,” said Ra. He looked at the swings and slide.",
    "Ra tapped the first crack very gently. “Ra-ta-ta! Ra-ta-ta!” Pebbles hopped into a neat little pile.",
    "Didi the dump truck rolled over to help. She carried the broken pieces away one careful load at a time.",
    "Ra worked slowly near the sandbox and flowers. He made room for a safe, wide path.",
    "Soon the old path was gone. A clean, ready space curved past the playground.",
    "Then the crew spread fresh stone for the new path. Ra checked each spot with a careful smile.",
    "At sunset, one last cracked corner still needed help. Ra lifted his breaker for the final gentle taps.",
    "Ra gave the last cracked corner three gentle taps. “Ra-ta-ta! Ra-ta-ta! Ra-ta-ta!”",
    "Didi carried the last broken pieces away. Ra smiled when the corner looked neat again.",
    "Then fresh stone filled the last little space. Ra and Didi checked that the path was smooth.",
    "The smooth new path curved safely by the playground. Everyone smiled when they saw it was ready.",
    "Soon little feet could skip along the new path. Pebble Park looked ready for tomorrow’s play.",
    "At quiet twilight, Ra and Didi rested by the smooth new path. Goodnight, Pebble Park. Goodnight, Ra-ta-ta."
  ],
  "speechText": [
    "Ra the Ratata loved helping at Pebble Park. His breaker said, “Rah-tah-tah! Rah-tah-tah!”",
    "One morning, Ra saw a cracked path by the playground. It was bumpy and wiggly.",
    "“This path needs a smooth new start,” said Ra. He looked at the swings and slide.",
    "Ra tapped the first crack very gently. “Rah-tah-tah! Rah-tah-tah!” Pebbles hopped into a neat little pile.",
    "Didi the dump truck rolled over to help. She carried the broken pieces away one careful load at a time.",
    "Ra worked slowly near the sandbox and flowers. He made room for a safe, wide path.",
    "Soon the old path was gone. A clean, ready space curved past the playground.",
    "Then the crew spread fresh stone for the new path. Ra checked each spot with a careful smile.",
    "At sunset, one last cracked corner still needed help. Ra lifted his breaker for the final gentle taps.",
    "Ra gave the last cracked corner three gentle taps. “Rah-tah-tah! Rah-tah-tah! Rah-tah-tah!”",
    "Didi carried the last broken pieces away. Ra smiled when the corner looked neat again.",
    "Then fresh stone filled the last little space. Ra and Didi checked that the path was smooth.",
    "The smooth new path curved safely by the playground. Everyone smiled when they saw it was ready.",
    "Soon little feet could skip along the new path. Pebble Park looked ready for tomorrow’s play.",
    "At quiet twilight, Ra and Didi rested by the smooth new path. Goodnight, Pebble Park. Goodnight, Rah-tah-tah."
  ]
},
{
  "id": "ra-ratata-moonlight-tunnel",
  "title": "Ra the Ratata and the Moonlight Tunnel",
  "category": "Construction Vehicles",
  "description": "Ra and Didi clear a moonlit stone tunnel and open a smooth, lantern-lit bike path through the hillside.",
  "keywords": [
    "ra the ratata",
    "ra",
    "excavator",
    "didi",
    "dump truck",
    "moonlight tunnel",
    "bike path",
    "construction"
  ],
  "cover": "assets/books/ra-ratata-moonlight-tunnel/cover.webp",
  "pages": [
    "assets/books/ra-ratata-moonlight-tunnel/page-01.webp",
    "assets/books/ra-ratata-moonlight-tunnel/page-02.webp",
    "assets/books/ra-ratata-moonlight-tunnel/page-03.webp",
    "assets/books/ra-ratata-moonlight-tunnel/page-04.webp",
    "assets/books/ra-ratata-moonlight-tunnel/page-05.webp",
    "assets/books/ra-ratata-moonlight-tunnel/page-06.webp",
    "assets/books/ra-ratata-moonlight-tunnel/page-07.webp",
    "assets/books/ra-ratata-moonlight-tunnel/page-08.webp",
    "assets/books/ra-ratata-moonlight-tunnel/page-09.webp",
    "assets/books/ra-ratata-moonlight-tunnel/page-10.webp",
    "assets/books/ra-ratata-moonlight-tunnel/page-11.webp",
    "assets/books/ra-ratata-moonlight-tunnel/page-12.webp",
    "assets/books/ra-ratata-moonlight-tunnel/page-13.webp",
    "assets/books/ra-ratata-moonlight-tunnel/page-14.webp",
    "assets/books/ra-ratata-moonlight-tunnel/page-15.webp"
  ],
  "narration": [
    "Ra and Didi drove to Moonlight Tunnel. The tunnel was for a new bike path.",
    "But big rocks were in the way. Ra said, “I can clear them safely.”",
    "Ra lowered his breaker and tapped. “Ra-ta-ta! Ra-ta-ta!”",
    "The large rocks cracked into smaller pieces. Didi rolled close to load them.",
    "Didi carried the loose rocks away. Back and forth the friends worked together.",
    "The tunnel path opened a little more each trip. Warm lanterns glowed along the wall.",
    "At the deepest bend, one flat stone stayed stuck. Ra gave it three careful taps.",
    "The last stone slid free from the path. Cool moonlight reached into the tunnel.",
    "Ra and Didi smiled at the open way. The moonlit tunnel was safe and bright.",
    "They rolled through the tunnel together. The new path felt smooth and clear.",
    "At the far end, cool moonlight shone. The bike path curved softly outside.",
    "Didi moved the last small cone away. Ra smiled. “Ra-ta-ta! All done tonight!”",
    "They looked back through the tunnel. Every lantern glowed warm and golden.",
    "The friends parked beside the path. They felt proud of the safe new way.",
    "Moonlight Tunnel grew quiet and still. Ra and Didi said, “Good night.”"
  ],
  "speechText": [
    "Ra and Didi drove to Moonlight Tunnel. The tunnel was for a new bike path.",
    "But big rocks were in the way. Ra said, “I can clear them safely.”",
    "Ra lowered his breaker and tapped. “Rah-tah-tah! Rah-tah-tah!”",
    "The large rocks cracked into smaller pieces. Didi rolled close to load them.",
    "Didi carried the loose rocks away. Back and forth the friends worked together.",
    "The tunnel path opened a little more each trip. Warm lanterns glowed along the wall.",
    "At the deepest bend, one flat stone stayed stuck. Ra gave it three careful taps.",
    "The last stone slid free from the path. Cool moonlight reached into the tunnel.",
    "Ra and Didi smiled at the open way. The moonlit tunnel was safe and bright.",
    "They rolled through the tunnel together. The new path felt smooth and clear.",
    "At the far end, cool moonlight shone. The bike path curved softly outside.",
    "Didi moved the last small cone away. Ra smiled. “Rah-tah-tah! All done tonight!”",
    "They looked back through the tunnel. Every lantern glowed warm and golden.",
    "The friends parked beside the path. They felt proud of the safe new way.",
    "Moonlight Tunnel grew quiet and still. Ra and Didi said, “Good night.”"
  ]
},
{
  "id": "ra-ratata-wobbly-fountain-base",
  "title": "Ra the Ratata and the Wobbly Fountain Base",
  "category": "Construction Vehicles",
  "description": "Ra and Didi carefully replace a cracked fountain base while protecting the flowers and keeping the fountain bowl safe.",
  "keywords": [
    "ra the ratata",
    "ra",
    "didi",
    "excavator",
    "dump truck",
    "fountain",
    "wobbly base",
    "town square"
  ],
  "cover": "assets/books/ra-ratata-wobbly-fountain-base/cover.webp",
  "pages": [
    "assets/books/ra-ratata-wobbly-fountain-base/page-01.webp",
    "assets/books/ra-ratata-wobbly-fountain-base/page-02.webp",
    "assets/books/ra-ratata-wobbly-fountain-base/page-03.webp",
    "assets/books/ra-ratata-wobbly-fountain-base/page-04.webp",
    "assets/books/ra-ratata-wobbly-fountain-base/page-05.webp",
    "assets/books/ra-ratata-wobbly-fountain-base/page-06.webp",
    "assets/books/ra-ratata-wobbly-fountain-base/page-07.webp",
    "assets/books/ra-ratata-wobbly-fountain-base/page-08.webp",
    "assets/books/ra-ratata-wobbly-fountain-base/page-09.webp",
    "assets/books/ra-ratata-wobbly-fountain-base/page-10.webp",
    "assets/books/ra-ratata-wobbly-fountain-base/page-11.webp",
    "assets/books/ra-ratata-wobbly-fountain-base/page-12.webp",
    "assets/books/ra-ratata-wobbly-fountain-base/page-13.webp",
    "assets/books/ra-ratata-wobbly-fountain-base/page-14.webp",
    "assets/books/ra-ratata-wobbly-fountain-base/page-15.webp"
  ],
  "narration": [
    "Ra rolled to the town fountain one bright afternoon. The fountain base gave a little wobble.",
    "The old stones under the bowl were cracked and weak. Ra said, “We need to fix the base with care.”",
    "Flowers bloomed all around the fountain ring. Ra smiled. “I will keep every petal safe.”",
    "Didi brought cones and a little rubble cart. The two friends got ready to help.",
    "Ra lowered his breaker with extra care. “Ra-ta-ta,” he tapped the loose edge.",
    "Tiny pieces of old concrete popped free. Didi scooped them up and carried them away.",
    "Ra worked slowly around the flower bed. Not one soft petal got bumped.",
    "Soon only one cracked piece was left below. Strong braces held the fountain bowl up high.",
    "At last the old base slid free. A clean round space waited for a new strong base.",
    "Ra and Didi brought smooth new stones to build a strong, round fountain base.",
    "Ra tapped each stone into place. Didi helped line them up just right.",
    "Soon the new base was ready. The fountain bowl sat steady and still.",
    "Fresh water splashed again. The flowers stayed safe and bright.",
    "Neighbors came to see the fountain. Everyone cheered for Ra and Didi.",
    "Ra parked by the steady fountain. Goodnight, Ra. Goodnight, cozy town square."
  ],
  "speechText": [
    "Ra rolled to the town fountain one bright afternoon. The fountain base gave a little wobble.",
    "The old stones under the bowl were cracked and weak. Ra said, “We need to fix the base with care.”",
    "Flowers bloomed all around the fountain ring. Ra smiled. “I will keep every petal safe.”",
    "Didi brought cones and a little rubble cart. The two friends got ready to help.",
    "Ra lowered his breaker with extra care. “Rah-tah-tah,” he tapped the loose edge.",
    "Tiny pieces of old concrete popped free. Didi scooped them up and carried them away.",
    "Ra worked slowly around the flower bed. Not one soft petal got bumped.",
    "Soon only one cracked piece was left below. Strong braces held the fountain bowl up high.",
    "At last the old base slid free. A clean round space waited for a new strong base.",
    "Ra and Didi brought smooth new stones to build a strong, round fountain base.",
    "Ra tapped each stone into place. Didi helped line them up just right.",
    "Soon the new base was ready. The fountain bowl sat steady and still.",
    "Fresh water splashed again. The flowers stayed safe and bright.",
    "Neighbors came to see the fountain. Everyone cheered for Ra and Didi.",
    "Ra parked by the steady fountain. Goodnight, Ra. Goodnight, cozy town square."
  ]
},
{
  "id": "ra-ratata-sleepy-quarry-echo",
  "title": "Ra the Ratata and the Sleepy Quarry Echo",
  "category": "Construction Vehicles",
  "description": "Ra and his quarry friends learn to use gentle little taps so the nighttime echo stays small and nearby animals can sleep.",
  "keywords": [
    "ra the ratata",
    "ra",
    "didi",
    "excavator",
    "dump truck",
    "quarry",
    "echo",
    "sleepy animals"
  ],
  "cover": "assets/books/ra-ratata-sleepy-quarry-echo/cover.webp",
  "pages": [
    "assets/books/ra-ratata-sleepy-quarry-echo/page-01.webp",
    "assets/books/ra-ratata-sleepy-quarry-echo/page-02.webp",
    "assets/books/ra-ratata-sleepy-quarry-echo/page-03.webp",
    "assets/books/ra-ratata-sleepy-quarry-echo/page-04.webp",
    "assets/books/ra-ratata-sleepy-quarry-echo/page-05.webp",
    "assets/books/ra-ratata-sleepy-quarry-echo/page-06.webp",
    "assets/books/ra-ratata-sleepy-quarry-echo/page-07.webp",
    "assets/books/ra-ratata-sleepy-quarry-echo/page-08.webp",
    "assets/books/ra-ratata-sleepy-quarry-echo/page-09.webp",
    "assets/books/ra-ratata-sleepy-quarry-echo/page-10.webp",
    "assets/books/ra-ratata-sleepy-quarry-echo/page-11.webp",
    "assets/books/ra-ratata-sleepy-quarry-echo/page-12.webp",
    "assets/books/ra-ratata-sleepy-quarry-echo/page-13.webp",
    "assets/books/ra-ratata-sleepy-quarry-echo/page-14.webp",
    "assets/books/ra-ratata-sleepy-quarry-echo/page-15.webp"
  ],
  "narration": [
    "Ra and Didi rolled into Sleepy Quarry at sunset. A stone path needed one last tidy fix.",
    "Ra looked at the rocky path and smiled. “I can help,” he said with a happy hum.",
    "He tried a big “RA-TA-TA!” on a loose stone. The sound bounced all around the quarry.",
    "Echoes skipped from hill to hill. Nearby animals blinked in surprise.",
    "Didi whispered, “The animals are getting sleepy.” “Let’s work softly now.”",
    "Ra nodded and lowered his breaker with care. “Ra-ta-ta,” he tapped in a tiny voice.",
    "The little taps cracked the stone just right. Didi carried the pebbles away.",
    "Soon the path grew smooth and safe. The quarry sounded calm again.",
    "The moon rose over the quiet quarry. Only one small pile was left to tidy.",
    "Ra looked around and saw sleepy friends in the trees and on the rocks. He didn’t want to be too noisy.",
    "Ra and Didi smiled with their helpers. Everyone stayed very still and quiet.",
    "Ra finished the last little pile with tiny taps. Tap, tap, tap. The echo stayed small.",
    "A helper sprayed a little water so the dust could sleep. Another friend rolled by, slow and steady.",
    "They finished just as the night wrapped the quarry in quiet. “Good work, Didi,” smiled Ra.",
    "The quarry was calm. The animals slept. Ra smiled. “Night, sleepy friends. Night, Didi.”"
  ],
  "speechText": [
    "Ra and Didi rolled into Sleepy Quarry at sunset. A stone path needed one last tidy fix.",
    "Ra looked at the rocky path and smiled. “I can help,” he said with a happy hum.",
    "He tried a big “RAH-TAH-TAH!” on a loose stone. The sound bounced all around the quarry.",
    "Echoes skipped from hill to hill. Nearby animals blinked in surprise.",
    "Didi whispered, “The animals are getting sleepy.” “Let’s work softly now.”",
    "Ra nodded and lowered his breaker with care. “Rah-tah-tah,” he tapped in a tiny voice.",
    "The little taps cracked the stone just right. Didi carried the pebbles away.",
    "Soon the path grew smooth and safe. The quarry sounded calm again.",
    "The moon rose over the quiet quarry. Only one small pile was left to tidy.",
    "Ra looked around and saw sleepy friends in the trees and on the rocks. He didn’t want to be too noisy.",
    "Ra and Didi smiled with their helpers. Everyone stayed very still and quiet.",
    "Ra finished the last little pile with tiny taps. Tap, tap, tap. The echo stayed small.",
    "A helper sprayed a little water so the dust could sleep. Another friend rolled by, slow and steady.",
    "They finished just as the night wrapped the quarry in quiet. “Good work, Didi,” smiled Ra.",
    "The quarry was calm. The animals slept. Ra smiled. “Night, sleepy friends. Night, Didi.”"
  ]
},
{
  "id": "tilly-tractor-moonlit-pumpkin-patch",
  "title": "Tilly the Tractor and the Moonlit Pumpkin Patch",
  "category": "Farm Vehicles",
  "description": "Tilly follows lanterns through a moonlit pumpkin patch, gathers the final pumpkins, and brings a glowing moon pumpkin safely to the barn.",
  "keywords": [
    "tilly",
    "tractor",
    "pumpkin patch",
    "moonlight",
    "farmer june",
    "farm",
    "pumpkin"
  ],
  "cover": "assets/books/tilly-tractor-moonlit-pumpkin-patch/cover.webp",
  "pages": [
    "assets/books/tilly-tractor-moonlit-pumpkin-patch/page-01.webp",
    "assets/books/tilly-tractor-moonlit-pumpkin-patch/page-02.webp",
    "assets/books/tilly-tractor-moonlit-pumpkin-patch/page-03.webp",
    "assets/books/tilly-tractor-moonlit-pumpkin-patch/page-04.webp",
    "assets/books/tilly-tractor-moonlit-pumpkin-patch/page-05.webp",
    "assets/books/tilly-tractor-moonlit-pumpkin-patch/page-06.webp",
    "assets/books/tilly-tractor-moonlit-pumpkin-patch/page-07.webp",
    "assets/books/tilly-tractor-moonlit-pumpkin-patch/page-08.webp",
    "assets/books/tilly-tractor-moonlit-pumpkin-patch/page-09.webp",
    "assets/books/tilly-tractor-moonlit-pumpkin-patch/page-10.webp",
    "assets/books/tilly-tractor-moonlit-pumpkin-patch/page-11.webp",
    "assets/books/tilly-tractor-moonlit-pumpkin-patch/page-12.webp",
    "assets/books/tilly-tractor-moonlit-pumpkin-patch/page-13.webp",
    "assets/books/tilly-tractor-moonlit-pumpkin-patch/page-14.webp",
    "assets/books/tilly-tractor-moonlit-pumpkin-patch/page-15.webp"
  ],
  "narration": [
    "Tilly the Tractor rolled into the pumpkin patch at moonrise. The round pumpkins glowed softly in the silver light.",
    "Farmer June waved from the gate. “Let’s gather the pumpkins before the dew gets too chilly,” she said.",
    "Tilly followed the lantern path between the vines. She moved slowly so the little flowers would not bend.",
    "Near the old fence, a wobbling basket tipped in the dirt. Tilly nudged it upright with a careful push.",
    "One by one, the pumpkins rolled into Tilly’s cart. Plop, plop, plop! The patch smelled sweet and cozy.",
    "A sleepy bunny peeked from the leaves. Tilly dimmed her lights and whispered with a gentle putter.",
    "Pip the scarecrow pointed toward the far row. A few bright pumpkins were still waiting by the moonflowers.",
    "Tilly carried the last little pumpkins toward the barn. Fireflies twinkled around her like tiny lanterns.",
    "Soon only one big pumpkin was left in the patch. It sat by the gate, glowing round and gold in the moonlight.",
    "Tilly rolled to the gate with a soft little hum. The last pumpkin glowed like a moonlit lantern.",
    "Farmer June gave the pumpkin a careful pat. It was the roundest pumpkin in the whole patch.",
    "Tilly backed her cart close to the gate. With a gentle nudge, the moon pumpkin rolled aboard.",
    "Tilly carried the moon pumpkin down the lantern path. Fireflies twinkled softly all around.",
    "At the barn, the pumpkins rested in a cozy row. The whole patch looked tidy, quiet, and ready for sleep.",
    "Tilly parked by the barn and watched the moon glow high. Goodnight, Tilly. Goodnight, moonlit pumpkin patch."
  ]
},
{
  "id": "niko-snowplow-sleepy-mountain-road",
  "title": "Niko the Snowplow and the Sleepy Mountain Road",
  "category": "Service Vehicles",
  "description": "Niko clears a soft snowy mountain road so cars and families can reach the warm lodge safely before bedtime.",
  "keywords": [
    "niko",
    "snowplow",
    "snow",
    "mountain road",
    "pine peak",
    "winter",
    "service vehicle"
  ],
  "cover": "assets/books/niko-snowplow-sleepy-mountain-road/cover.webp",
  "pages": [
    "assets/books/niko-snowplow-sleepy-mountain-road/page-01.webp",
    "assets/books/niko-snowplow-sleepy-mountain-road/page-02.webp",
    "assets/books/niko-snowplow-sleepy-mountain-road/page-03.webp",
    "assets/books/niko-snowplow-sleepy-mountain-road/page-04.webp",
    "assets/books/niko-snowplow-sleepy-mountain-road/page-05.webp",
    "assets/books/niko-snowplow-sleepy-mountain-road/page-06.webp",
    "assets/books/niko-snowplow-sleepy-mountain-road/page-07.webp",
    "assets/books/niko-snowplow-sleepy-mountain-road/page-08.webp",
    "assets/books/niko-snowplow-sleepy-mountain-road/page-09.webp",
    "assets/books/niko-snowplow-sleepy-mountain-road/page-10.webp",
    "assets/books/niko-snowplow-sleepy-mountain-road/page-11.webp",
    "assets/books/niko-snowplow-sleepy-mountain-road/page-12.webp",
    "assets/books/niko-snowplow-sleepy-mountain-road/page-13.webp",
    "assets/books/niko-snowplow-sleepy-mountain-road/page-14.webp",
    "assets/books/niko-snowplow-sleepy-mountain-road/page-15.webp"
  ],
  "narration": [
    "Snowy evening came to Pine Peak Road. Niko the Snowplow blinked his lights and smiled.",
    "Soft snow drifted down. The mountain road grew quiet, twisty, and white.",
    "Niko saw little tracks in the snow. Cars and friends would need a safe path home.",
    "He lowered his plow and pushed the first fluffy drift. Scrrrape–swish! The road peeked through.",
    "Around the bend he cleared a curvy lane. Warm cabin lights twinkled below.",
    "A tiny red car waited by the hill. “Thank you, Niko!” it beeped.",
    "Niko brushed snow from the bridge rails and the signs. He worked slowly and carefully.",
    "At the highest turn, a big sleepy drift lay across the road. Niko took a deep, brave breath.",
    "With one gentle, steady push, he opened the last bend. The road to the mountain lodge glowed ahead.",
    "Niko pushed the last big pile and looked up the road. The lodge was almost there!",
    "Soon the road was clear and smooth. Warm lodge lights twinkled through the snow.",
    "A family waved from the porch. “Thank you, Niko!” they called with happy smiles.",
    "Niko made one more careful pass. He wanted every turn to be safe and neat.",
    "Then Niko parked by the lodge as soft snowflakes floated down. The mountain road was peaceful again.",
    "The stars twinkled above the sleepy mountain road. Goodnight, Niko. Goodnight, snowy night."
  ]
},
{
  "id": "benny-harbor-tug-drifting-star-buoy",
  "title": "Benny the Harbor Tug and the Drifting Star Buoy",
  "category": "Boats",
  "description": "Benny follows a drifting star-shaped buoy through the moonlit harbor and gently guides it back to its safe dock post.",
  "keywords": [
    "benny",
    "harbor tug",
    "tugboat",
    "star buoy",
    "harbor",
    "boat",
    "lighthouse"
  ],
  "cover": "assets/books/benny-harbor-tug-drifting-star-buoy/cover.webp",
  "pages": [
    "assets/books/benny-harbor-tug-drifting-star-buoy/page-01.webp",
    "assets/books/benny-harbor-tug-drifting-star-buoy/page-02.webp",
    "assets/books/benny-harbor-tug-drifting-star-buoy/page-03.webp",
    "assets/books/benny-harbor-tug-drifting-star-buoy/page-04.webp",
    "assets/books/benny-harbor-tug-drifting-star-buoy/page-05.webp",
    "assets/books/benny-harbor-tug-drifting-star-buoy/page-06.webp",
    "assets/books/benny-harbor-tug-drifting-star-buoy/page-07.webp",
    "assets/books/benny-harbor-tug-drifting-star-buoy/page-08.webp",
    "assets/books/benny-harbor-tug-drifting-star-buoy/page-09.webp",
    "assets/books/benny-harbor-tug-drifting-star-buoy/page-10.webp",
    "assets/books/benny-harbor-tug-drifting-star-buoy/page-11.webp",
    "assets/books/benny-harbor-tug-drifting-star-buoy/page-12.webp",
    "assets/books/benny-harbor-tug-drifting-star-buoy/page-13.webp",
    "assets/books/benny-harbor-tug-drifting-star-buoy/page-14.webp",
    "assets/books/benny-harbor-tug-drifting-star-buoy/page-15.webp"
  ],
  "narration": [
    "Benny the harbor tug puffed along the sleepy dock. The evening water shimmered blue.",
    "Then Benny saw a little buoy shaped like a star. It was drifting all alone.",
    "“Oh dear,” said Benny. “You should not float away by yourself at night.”",
    "A gentle breeze pushed the star buoy past the pier lights. Benny followed with a careful chug.",
    "Benny nudged the buoy softly. Bump, bob, splash. The star turned back toward shore.",
    "But the tide wiggled the buoy toward the reeds. Benny called for a little help.",
    "Pip the patrol boat came to help. Together they guided the buoy through the narrow channel.",
    "The harbor lights twinkled gold as the star buoy floated home. Benny smiled a big warm smile.",
    "At last they reached the quiet cove. The star buoy waited by its post. One little job was left to do.",
    "Benny led Star Buoy toward a cozy dock. The harbor lights shimmered on the sleepy water.",
    "Gently, Benny brought Star Buoy right beside the post. ‘You are safe here,’ he said.",
    "Star Buoy bobbed in a safe little spot. Benny smiled as the warm dock lights twinkled.",
    "Star Buoy shone a golden path across the quiet harbor. Benny felt proud of his gentle help.",
    "Benny gave a happy little toot. Star Buoy twinkled back in the calm night.",
    "The harbor grew quiet as Benny rested by the dock. Goodnight, Benny. Goodnight, Star Buoy."
  ]
},
{
  "id": "hazel-the-harvester-and-the-windy-wheat-field",
  "title": "Hazel the Harvester and the Windy Wheat Field",
  "category": "Farm Vehicles",
  "description": "Hazel races a growing wind to bring in the golden wheat before the rain, with a little help from her friends Toby and Wren.",
  "keywords": [
    "hazel",
    "harvester",
    "wheat field",
    "farm",
    "wind",
    "toby the tractor",
    "harvest"
  ],
  "cover": "assets/books/hazel-the-harvester-and-the-windy-wheat-field/cover.webp",
  "pages": [
    "assets/books/hazel-the-harvester-and-the-windy-wheat-field/page-01.webp",
    "assets/books/hazel-the-harvester-and-the-windy-wheat-field/page-02.webp",
    "assets/books/hazel-the-harvester-and-the-windy-wheat-field/page-03.webp",
    "assets/books/hazel-the-harvester-and-the-windy-wheat-field/page-04.webp",
    "assets/books/hazel-the-harvester-and-the-windy-wheat-field/page-05.webp",
    "assets/books/hazel-the-harvester-and-the-windy-wheat-field/page-06.webp",
    "assets/books/hazel-the-harvester-and-the-windy-wheat-field/page-07.webp",
    "assets/books/hazel-the-harvester-and-the-windy-wheat-field/page-08.webp",
    "assets/books/hazel-the-harvester-and-the-windy-wheat-field/page-09.webp",
    "assets/books/hazel-the-harvester-and-the-windy-wheat-field/page-10.webp",
    "assets/books/hazel-the-harvester-and-the-windy-wheat-field/page-11.webp",
    "assets/books/hazel-the-harvester-and-the-windy-wheat-field/page-12.webp",
    "assets/books/hazel-the-harvester-and-the-windy-wheat-field/page-13.webp",
    "assets/books/hazel-the-harvester-and-the-windy-wheat-field/page-14.webp",
    "assets/books/hazel-the-harvester-and-the-windy-wheat-field/page-15.webp"
  ],
  "narration": [
    "One bright morning, Hazel the Harvester rolled to the golden wheat field. A gentle breeze swished through every tall stalk.",
    "Hazel smiled as the wheat danced in the wind. \"What a busy, breezy day!\" she said.",
    "Soon the breeze grew stronger and stronger. The wheat waved wildly from side to side.",
    "A little sparrow fluttered down beside Hazel. ‘The field is getting too windy!’ it chirped.",
    "Hazel looked across the ripening rows. ‘I will help before the wind blows even more,’ she said.",
    "Carefully, Hazel began to harvest the first tall rows. The golden wheat rustled softly around her.",
    "Into her grain bin went the fresh, crunchy wheat. Nearby, the sparrow watched with happy eyes.",
    "Hazel worked slowly and neatly through the breezy field. Row by row, the waving wheat became safe and tidy.",
    "By afternoon, only one far corner still swirled in the wind. Hazel rolled closer, ready to help the last patch.",
    "Just then Toby the little green tractor rolled up beside her. He brought Wren the grain wagon to help with the last windy patch.",
    "With Toby beside her, Hazel worked through the gusty last corner. Side by side, they moved forward again.",
    "Toby kept Wren steady while Hazel gathered the final rows. Together they worked with Hazel's golden header, neat and smooth.",
    "As the final grain tumbled into Wren, the gentle rain began to patter across the empty field.",
    "They hurried just enough to reach the barn, then parked beneath its wide, dry roof. \"Perfect timing,\" laughed Toby.",
    "Hazel listened to the rain on the roof. “Goodnight, friends,” she said, and the barn grew sleepy."
  ]
},
{
  "id": "bailey-the-bucket-truck-and-the-flickering-streetlamp",
  "title": "Bailey the Bucket Truck and the Flickering Streetlamp",
  "category": "City Service Vehicles",
  "description": "Bailey climbs high above Clover Lane to fix a flickering streetlamp and bring warm, steady light back to the neighborhood.",
  "keywords": [
    "bailey",
    "bucket truck",
    "streetlamp",
    "clover lane",
    "city service vehicle",
    "repair",
    "neighborhood"
  ],
  "cover": "assets/books/bailey-the-bucket-truck-and-the-flickering-streetlamp/cover.webp",
  "pages": [
    "assets/books/bailey-the-bucket-truck-and-the-flickering-streetlamp/page-01.webp",
    "assets/books/bailey-the-bucket-truck-and-the-flickering-streetlamp/page-02.webp",
    "assets/books/bailey-the-bucket-truck-and-the-flickering-streetlamp/page-03.webp",
    "assets/books/bailey-the-bucket-truck-and-the-flickering-streetlamp/page-04.webp",
    "assets/books/bailey-the-bucket-truck-and-the-flickering-streetlamp/page-05.webp",
    "assets/books/bailey-the-bucket-truck-and-the-flickering-streetlamp/page-06.webp",
    "assets/books/bailey-the-bucket-truck-and-the-flickering-streetlamp/page-07.webp",
    "assets/books/bailey-the-bucket-truck-and-the-flickering-streetlamp/page-08.webp",
    "assets/books/bailey-the-bucket-truck-and-the-flickering-streetlamp/page-09.webp",
    "assets/books/bailey-the-bucket-truck-and-the-flickering-streetlamp/page-10.webp",
    "assets/books/bailey-the-bucket-truck-and-the-flickering-streetlamp/page-11.webp",
    "assets/books/bailey-the-bucket-truck-and-the-flickering-streetlamp/page-12.webp",
    "assets/books/bailey-the-bucket-truck-and-the-flickering-streetlamp/page-13.webp",
    "assets/books/bailey-the-bucket-truck-and-the-flickering-streetlamp/page-14.webp",
    "assets/books/bailey-the-bucket-truck-and-the-flickering-streetlamp/page-15.webp"
  ],
  "narration": [
    "One windy evening, Bailey the Bucket Truck rolled down Clover Lane. At the corner, a tall streetlamp flickered on and off.",
    "The sidewalk grew dim. A little bunny and a striped cat looked up with worried eyes.",
    "“Don't worry,” said Bailey. “I can help the streetlamp shine again.”",
    "Bailey lifted his bucket high into the breezy sky. He took a close look at the lamp.",
    "Inside the glass, the bulb was loose and dusty. The wind made the shaky light blink even more.",
    "Bailey carefully tightened the bulb. Then he wiped the glass until it sparkled.",
    "For a moment, the streetlamp glowed bright. But then it started flickering again!",
    "Bailey checked the little panel at the base. A tiny fuse inside looked old and tired.",
    "Bailey gently placed a new fuse in the panel. “Now let's try one more time,” he said.",
    "Bailey closed the panel and tested the lamp again. This time, the streetlamp glowed steady and warm.",
    "Golden light spilled across Clover Lane. The bunny and the striped cat smiled from ear to ear.",
    "Neighbors peeked out and gave a happy cheer. “Hooray for Bailey! The lamp is shining clear!”",
    "Bailey lowered his bucket with a gentle grin. No more flicker blinked from the lamp above him.",
    "“Thank you, Bailey!” said the bunny and the cat. “Now Clover Lane feels bright and cozy again.”",
    "Bailey smiled as the warm light filled the lane. “Goodnight, Clover Lane,” he said, and the street grew sleepy."
  ]
},
{
  "id": "luna-the-lunar-rover-and-the-quiet-crater-camp",
  "title": "Luna the Lunar Rover and the Quiet Crater Camp",
  "category": "Space Vehicles",
  "description": "Luna helps her little robot friend Comet set up a cozy camp inside Quiet Crater, then helps a moon-bird find its lost blanket.",
  "keywords": [
    "luna",
    "lunar rover",
    "quiet crater",
    "comet",
    "moon",
    "space vehicle",
    "camp"
  ],
  "cover": "assets/books/luna-the-lunar-rover-and-the-quiet-crater-camp/cover.webp",
  "pages": [
    "assets/books/luna-the-lunar-rover-and-the-quiet-crater-camp/page-01.webp",
    "assets/books/luna-the-lunar-rover-and-the-quiet-crater-camp/page-02.webp",
    "assets/books/luna-the-lunar-rover-and-the-quiet-crater-camp/page-03.webp",
    "assets/books/luna-the-lunar-rover-and-the-quiet-crater-camp/page-04.webp",
    "assets/books/luna-the-lunar-rover-and-the-quiet-crater-camp/page-05.webp",
    "assets/books/luna-the-lunar-rover-and-the-quiet-crater-camp/page-06.webp",
    "assets/books/luna-the-lunar-rover-and-the-quiet-crater-camp/page-07.webp",
    "assets/books/luna-the-lunar-rover-and-the-quiet-crater-camp/page-08.webp",
    "assets/books/luna-the-lunar-rover-and-the-quiet-crater-camp/page-09.webp",
    "assets/books/luna-the-lunar-rover-and-the-quiet-crater-camp/page-10.webp",
    "assets/books/luna-the-lunar-rover-and-the-quiet-crater-camp/page-11.webp",
    "assets/books/luna-the-lunar-rover-and-the-quiet-crater-camp/page-12.webp",
    "assets/books/luna-the-lunar-rover-and-the-quiet-crater-camp/page-13.webp",
    "assets/books/luna-the-lunar-rover-and-the-quiet-crater-camp/page-14.webp",
    "assets/books/luna-the-lunar-rover-and-the-quiet-crater-camp/page-15.webp"
  ],
  "narration": [
    "One gentle moon-night, Luna the Lunar Rover rolled beside Quiet Crater. She saw little Comet looking for a place to camp.",
    "Comet beeped softly. \"My tent keeps sliding on the dusty ground.\" Luna promised to help.",
    "Luna looked down into the crater. There was plenty of room, but the floor was bumpy with little moon rocks.",
    "Very slowly, Luna drove in a careful circle. Her wheels pressed the dust flat and smooth.",
    "Then Luna used her small arm to move the loose rocks aside. A round camping spot began to appear.",
    "Comet set up a silver tent and a tiny lantern. The quiet crater camp was starting to look cozy.",
    "Just then, a supply box tipped and rolled across the dust. Luna gently stopped it before it bumped the tent.",
    "Next, Luna arranged moon stones in a neat ring. Now the tent, lantern, and box could stay in place.",
    "Soon the camp was calm and ready. Luna and Comet smiled as blue Earth glowed above them.",
    "Then a tiny chirp came from a moon rock nearby. A little moon-bird had lost its cozy blanket.",
    "Luna shone her lamps while Comet looked carefully. They found the blanket tucked under a smooth gray stone.",
    "Using her gentle arm, Luna lifted the stone just enough. Comet pulled the sparkly blanket out of the silver dust.",
    "Together they carried the blanket to the sleepy moon-bird's nest. The tiny camper gave a happy little chirp.",
    "Back at camp, the lantern glowed warm and calm. Luna and Comet watched a shooting star sail over Quiet Crater.",
    "Soon the tent was snug, and the moon grew extra quiet. Luna and Comet whispered, \"Goodnight,\" and drifted to sleep."
  ]
},
{
  "id": "marley-the-mail-truck-and-the-moonlight-mix-up",
  "title": "Marley the Mail Truck and the Moonlight Mix-Up",
  "category": "Delivery Vehicles",
  "description": "A breeze scatters Marley's bedtime letters, and with the help of Olive the owl he sorts every one back to its right home on Moonberry Lane.",
  "keywords": [
    "marley",
    "mail truck",
    "moonberry lane",
    "olive the owl",
    "delivery vehicle",
    "letters",
    "moonlight"
  ],
  "cover": "assets/books/marley-the-mail-truck-and-the-moonlight-mix-up/cover.webp",
  "pages": [
    "assets/books/marley-the-mail-truck-and-the-moonlight-mix-up/page-01.webp",
    "assets/books/marley-the-mail-truck-and-the-moonlight-mix-up/page-02.webp",
    "assets/books/marley-the-mail-truck-and-the-moonlight-mix-up/page-03.webp",
    "assets/books/marley-the-mail-truck-and-the-moonlight-mix-up/page-04.webp",
    "assets/books/marley-the-mail-truck-and-the-moonlight-mix-up/page-05.webp",
    "assets/books/marley-the-mail-truck-and-the-moonlight-mix-up/page-06.webp",
    "assets/books/marley-the-mail-truck-and-the-moonlight-mix-up/page-07.webp",
    "assets/books/marley-the-mail-truck-and-the-moonlight-mix-up/page-08.webp",
    "assets/books/marley-the-mail-truck-and-the-moonlight-mix-up/page-09.webp",
    "assets/books/marley-the-mail-truck-and-the-moonlight-mix-up/page-10.webp",
    "assets/books/marley-the-mail-truck-and-the-moonlight-mix-up/page-11.webp",
    "assets/books/marley-the-mail-truck-and-the-moonlight-mix-up/page-12.webp",
    "assets/books/marley-the-mail-truck-and-the-moonlight-mix-up/page-13.webp",
    "assets/books/marley-the-mail-truck-and-the-moonlight-mix-up/page-14.webp",
    "assets/books/marley-the-mail-truck-and-the-moonlight-mix-up/page-15.webp"
  ],
  "narration": [
    "One calm night, Marley the Mail Truck rolled down Moonberry Lane. He carried bedtime letters beneath the silver moon.",
    "A soft breeze fluttered the envelopes in his back tray. Some letters slipped into the wrong piles.",
    "Marley blinked at the mix-up. ‘Oh dear,’ he said. ‘These moonlight letters are all jumbled.’",
    "A wise little owl named Olive flew down to help. ‘We can sort them together,’ she hooted.",
    "They read each address by the glow of a porch lamp. The blue cottage letter belonged to Maple House.",
    "Next came a card for the yellow house with the moon mailbox. Marley rolled carefully over the quiet street.",
    "One parcel was for the baker on Cherry Corner. Olive spotted the red door right away.",
    "Soon only one last letter remained. Marley checked the silver star stamp and smiled.",
    "Marley and Olive checked one more mailbox. One letter was still left to sort.",
    "Olive checked the last letter and gave a gentle hoot. ‘This one belongs across Moonberry Lane,’ she said.",
    "The door opened with a creak, and a sleepy bunny smiled wide. ‘That missing letter is for me!’ he cheered.",
    "Olive spotted one more envelope tucked beside Marley's seat. ‘Let's make one more stop,’ she said with a grin.",
    "At Cherry Corner Bakery, the last little letter found its place. The fox baker thanked Marley with a happy wave.",
    "Soon every letter was safe, and every mailbox was right. Moonberry Lane glowed softly in the gentle moonlight.",
    "‘Good night, Moonberry Lane,’ whispered Marley with a sleepy smile. Olive gave a soft hoot as the stars twinkled above."
  ]
},
{
  "id": "piper-the-airport-tug-and-the-sleepy-little-jet",
  "title": "Piper the Airport Tug and the Sleepy Little Jet",
  "category": "Airport Vehicles",
  "description": "Piper guides a tired little jet across the glowing evening airport and helps him find his moon-marked hangar.",
  "keywords": [
    "piper",
    "airport tug",
    "sleepy little jet",
    "airport",
    "taxiway",
    "hangar three",
    "airplane"
  ],
  "cover": "assets/books/piper-the-airport-tug-and-the-sleepy-little-jet/cover.webp",
  "pages": [
    "assets/books/piper-the-airport-tug-and-the-sleepy-little-jet/page-01.webp",
    "assets/books/piper-the-airport-tug-and-the-sleepy-little-jet/page-02.webp",
    "assets/books/piper-the-airport-tug-and-the-sleepy-little-jet/page-03.webp",
    "assets/books/piper-the-airport-tug-and-the-sleepy-little-jet/page-04.webp",
    "assets/books/piper-the-airport-tug-and-the-sleepy-little-jet/page-05.webp",
    "assets/books/piper-the-airport-tug-and-the-sleepy-little-jet/page-06.webp",
    "assets/books/piper-the-airport-tug-and-the-sleepy-little-jet/page-07.webp",
    "assets/books/piper-the-airport-tug-and-the-sleepy-little-jet/page-08.webp",
    "assets/books/piper-the-airport-tug-and-the-sleepy-little-jet/page-09.webp",
    "assets/books/piper-the-airport-tug-and-the-sleepy-little-jet/page-10.webp",
    "assets/books/piper-the-airport-tug-and-the-sleepy-little-jet/page-11.webp",
    "assets/books/piper-the-airport-tug-and-the-sleepy-little-jet/page-12.webp",
    "assets/books/piper-the-airport-tug-and-the-sleepy-little-jet/page-13.webp",
    "assets/books/piper-the-airport-tug-and-the-sleepy-little-jet/page-14.webp",
    "assets/books/piper-the-airport-tug-and-the-sleepy-little-jet/page-15.webp"
  ],
  "narration": [
    "As the sun slipped behind the airport, Piper the tug began her final evening round. One by one, the runway lights twinkled awake.",
    "Piper checked the gates, waved to the baggage carts, and made sure every airplane was resting in the right place.",
    "Then Piper heard a long, tired yawn from the quiet end of the taxiway.",
    "A little white-and-blue jet blinked his heavy eyes. “I flew all day,’ he said, ‘and now I cannot remember which hangar is mine.”",
    "‘That is all right,’ said Piper. ‘We will find it together. Do you remember anything about your hangar?’",
    "The little jet thought very hard. ‘There was a moon above the door—and the number three.’",
    "Piper looked at the glowing airport signs. ‘Follow my amber light, and stay behind the green taxiway line.’",
    "They stopped when the control tower light turned red. A cargo plane rolled safely past, and then the tower light changed to green.",
    "At the next turn, Piper spotted a tiny silver moon painted on a sign. Beneath it was an arrow pointing toward Hangar Three.",
    "“That is it!” cried the little jet. Piper followed the arrow around the terminal and beneath a row of sparkling lights.",
    "Soon they found a blue hangar with a silver moon above its door. But the tall door was still closed.",
    "Piper pressed the glowing call button. With a gentle rumble, the hangar door slowly rolled open.",
    "Inside waited a clean parking space, a fuel cart, and a soft yellow safety light. “My hangar!” cheered the little jet.",
    "Piper carefully guided him into place. “Thank you,” whispered the jet. “I knew I could stay calm when you were beside me.”",
    "“Good night, little flyer,” said Piper. Beneath a blanket of stars, the airport grew quiet, and every vehicle rested exactly where it belonged."
  ]
},
{
  "id": "buzz-the-honeybee-and-the-moonlight-meadow",
  "title": "Buzz the HoneyBee and the Moonlight Meadow",
  "category": "Animal Friends",
  "description": "Buzz follows a trail of friendly fireflies through the evening fog and safely finds his cozy hive.",
  "keywords": [
    "buzz",
    "honeybee",
    "moonlight meadow",
    "fireflies",
    "fog",
    "flowers",
    "hive"
  ],
  "cover": "assets/books/buzz-the-honeybee-and-the-moonlight-meadow/cover.webp",
  "pages": [
    "assets/books/buzz-the-honeybee-and-the-moonlight-meadow/page-01.webp",
    "assets/books/buzz-the-honeybee-and-the-moonlight-meadow/page-02.webp",
    "assets/books/buzz-the-honeybee-and-the-moonlight-meadow/page-03.webp",
    "assets/books/buzz-the-honeybee-and-the-moonlight-meadow/page-04.webp",
    "assets/books/buzz-the-honeybee-and-the-moonlight-meadow/page-05.webp",
    "assets/books/buzz-the-honeybee-and-the-moonlight-meadow/page-06.webp",
    "assets/books/buzz-the-honeybee-and-the-moonlight-meadow/page-07.webp",
    "assets/books/buzz-the-honeybee-and-the-moonlight-meadow/page-08.webp",
    "assets/books/buzz-the-honeybee-and-the-moonlight-meadow/page-09.webp",
    "assets/books/buzz-the-honeybee-and-the-moonlight-meadow/page-10.webp",
    "assets/books/buzz-the-honeybee-and-the-moonlight-meadow/page-11.webp",
    "assets/books/buzz-the-honeybee-and-the-moonlight-meadow/page-12.webp",
    "assets/books/buzz-the-honeybee-and-the-moonlight-meadow/page-13.webp",
    "assets/books/buzz-the-honeybee-and-the-moonlight-meadow/page-14.webp",
    "assets/books/buzz-the-honeybee-and-the-moonlight-meadow/page-15.webp"
  ],
  "narration": [
    "It was a warm evening in Moonlight Meadow. Buzz the HoneyBee buzzed from flower to flower to gather sweet nectar.",
    "Buzz visited daisies, clover, and buttercups. His little pollen baskets grew full as the sky turned gold.",
    "But evening fog began to roll across the meadow, and soon Buzz could not see the way home.",
    "Buzz looked left and right, but every path looked the same. He felt small in the soft silver mist.",
    "Then tiny fireflies blinked awake in the grass. ‘Hello, Buzz,’ they twinkled. ‘Do you need help?’",
    "The glowing fireflies made a sparkling trail. Buzz followed their lights over flowers and through the fog.",
    "Past tall grass and sleepy petals, the little lights led Buzz gently across the meadow.",
    "At last Buzz saw his cozy hive glowing near an old tree. He thanked the fireflies for their kindness.",
    "Buzz flew toward his cozy hive. The moon shone softly, and the fireflies lit the path.",
    "Buzz thanked the little fireflies for their help. Their tiny lights twinkled warmly in the moonlit air.",
    "Buzz arrived at his cozy hive near the old tree. He fluttered to the round door with a happy little hum.",
    "Inside, Buzz’s family was resting. They smiled softly when he flew safely home.",
    "Buzz curled up in his soft honeycomb bed. He felt warm, safe, and ready for sleep.",
    "Outside, the meadow grew calm and quiet. The little fireflies danced a gentle goodnight.",
    "Under the moon, Buzz closed his eyes and drifted off to sleep, while Moonlight Meadow rested till morning."
  ]
},
{
  "id": "ella-the-elephant-and-the-whispering-waterhole",
  "title": "Ella the Elephant and the Whispering Waterhole",
  "category": "Animal Friends",
  "description": "Ella hears a tiny frog whispering from tangled reeds and gently makes him a safe path home.",
  "keywords": [
    "ella",
    "elephant",
    "whispering waterhole",
    "frog",
    "reeds",
    "safe path",
    "savanna"
  ],
  "cover": "assets/books/ella-the-elephant-and-the-whispering-waterhole/cover.webp",
  "pages": [
    "assets/books/ella-the-elephant-and-the-whispering-waterhole/page-01.webp",
    "assets/books/ella-the-elephant-and-the-whispering-waterhole/page-02.webp",
    "assets/books/ella-the-elephant-and-the-whispering-waterhole/page-03.webp",
    "assets/books/ella-the-elephant-and-the-whispering-waterhole/page-04.webp",
    "assets/books/ella-the-elephant-and-the-whispering-waterhole/page-05.webp",
    "assets/books/ella-the-elephant-and-the-whispering-waterhole/page-06.webp",
    "assets/books/ella-the-elephant-and-the-whispering-waterhole/page-07.webp",
    "assets/books/ella-the-elephant-and-the-whispering-waterhole/page-08.webp",
    "assets/books/ella-the-elephant-and-the-whispering-waterhole/page-09.webp",
    "assets/books/ella-the-elephant-and-the-whispering-waterhole/page-10.webp",
    "assets/books/ella-the-elephant-and-the-whispering-waterhole/page-11.webp",
    "assets/books/ella-the-elephant-and-the-whispering-waterhole/page-12.webp",
    "assets/books/ella-the-elephant-and-the-whispering-waterhole/page-13.webp",
    "assets/books/ella-the-elephant-and-the-whispering-waterhole/page-14.webp",
    "assets/books/ella-the-elephant-and-the-whispering-waterhole/page-15.webp"
  ],
  "narration": [
    "The sun was setting at Whispering Waterhole. Ella the Elephant came with her herd for a calm evening drink.",
    "A soft breeze swished the tall reeds. Then Ella heard a tiny whisper by the water’s edge.",
    "‘Hello?’ called Ella. She listened very quietly. The whisper came again, small and shaky.",
    "Ella walked slowly around the waterhole. She peeked behind smooth stones and under leafy branches.",
    "Soon Ella saw little ripples near a thick patch of reeds. Something tiny was moving there.",
    "It was a tiny frog! He was stuck behind the tangled reeds and could not hop back out.",
    "‘Please help me,’ whispered the frog. ‘I was trying to get home before bedtime.’",
    "Ella smiled gently. ‘Don’t worry,’ she said. ‘I will make a safe path for you.’",
    "Very carefully, Ella used her trunk to lift the reeds aside. She made a small clear path for the frog.",
    "The tiny frog took a careful hop. Then another hop. Soon he was safely out from behind the reeds.",
    "‘Thank you, Ella,’ whispered the frog. ‘Now I can get home before bedtime.’",
    "The little frog hopped along the safe path. Ella watched quietly to make sure every step was easy.",
    "Soon the little frog reached his cozy lily pad home. He gave Ella a happy wave from the water’s edge.",
    "The whispering waterhole grew quiet again. Ella walked back to her herd with a warm, peaceful heart.",
    "Ella settled beside her family under the stars. The water was still, and soon she drifted into a sleepy dream."
  ]
},
{
  "id": "harper-the-harbor-ferry-and-the-sleepy-lighthouse",
  "title": "Harper the Harbor Ferry and the Sleepy Lighthouse",
  "category": "Boats",
  "description": "Harper carries a new lighthouse lamp across Cozy Cove and helps guide a sleepy fishing boat safely home.",
  "keywords": [
    "harper",
    "harbor ferry",
    "sleepy lighthouse",
    "cozy cove",
    "tugboat",
    "fishing boat",
    "lighthouse lamp"
  ],
  "cover": "assets/books/harper-the-harbor-ferry-and-the-sleepy-lighthouse/cover.webp",
  "pages": [
    "assets/books/harper-the-harbor-ferry-and-the-sleepy-lighthouse/page-01.webp",
    "assets/books/harper-the-harbor-ferry-and-the-sleepy-lighthouse/page-02.webp",
    "assets/books/harper-the-harbor-ferry-and-the-sleepy-lighthouse/page-03.webp",
    "assets/books/harper-the-harbor-ferry-and-the-sleepy-lighthouse/page-04.webp",
    "assets/books/harper-the-harbor-ferry-and-the-sleepy-lighthouse/page-05.webp",
    "assets/books/harper-the-harbor-ferry-and-the-sleepy-lighthouse/page-06.webp",
    "assets/books/harper-the-harbor-ferry-and-the-sleepy-lighthouse/page-07.webp",
    "assets/books/harper-the-harbor-ferry-and-the-sleepy-lighthouse/page-08.webp",
    "assets/books/harper-the-harbor-ferry-and-the-sleepy-lighthouse/page-09.webp",
    "assets/books/harper-the-harbor-ferry-and-the-sleepy-lighthouse/page-10.webp",
    "assets/books/harper-the-harbor-ferry-and-the-sleepy-lighthouse/page-11.webp",
    "assets/books/harper-the-harbor-ferry-and-the-sleepy-lighthouse/page-12.webp",
    "assets/books/harper-the-harbor-ferry-and-the-sleepy-lighthouse/page-13.webp",
    "assets/books/harper-the-harbor-ferry-and-the-sleepy-lighthouse/page-14.webp",
    "assets/books/harper-the-harbor-ferry-and-the-sleepy-lighthouse/page-15.webp"
  ],
  "narration": [
    "As evening settled over Cozy Cove, Harper the harbor ferry hummed along the sparkling water.",
    "Then Harper noticed something strange. The lighthouse on Moonbeam Point was glowing very dimly.",
    "Pip the seagull fluttered down. ‘The fog will drift in soon,’ he chirped. ‘The lighthouse needs help!’",
    "Harper gently ferried a bright new lamp and a little toolbox across the calm harbor.",
    "At the dock, Toby the tiny tugboat helped roll the supplies onto the pier.",
    "Together they carried the lamp up the winding path to the sleepy lighthouse.",
    "Inside the lighthouse, Pip polished the glass lens while Harper held the ladder nice and steady.",
    "Toby clicked the new lamp into place, and the lighthouse began to shine warm and strong.",
    "Soon a golden beam swept across the water, and Cozy Cove twinkled safely in the moonlight.",
    "The lighthouse beam reached through the mist. Far across the harbor, a sleepy little fishing boat spotted the warm golden light.",
    "Harper gave a cheerful toot. The little fishing boat turned toward the lighthouse and followed the shining path home.",
    "Step by step, splash by splash, the little boat followed the golden beam. Soon Cozy Cove was close, and the rocky shore was safely behind.",
    "At last the little fishing boat reached the dock. ‘Thank you, Harper,’ it said softly. ‘Now I know the way home.’",
    "The lighthouse shone bright and steady. Cozy Cove felt warm, safe, and sleepy again.",
    "Harper gave one last happy smile. Then the harbor grew quiet, and everyone drifted off to sleep beneath the moon."
  ]
},
{
  "id": "lizze-the-lizard-and-the-lost-little-leaf",
  "title": "Lizze the Lizard and the Lost Little Leaf",
  "category": "Animal Friends",
  "description": "Lizze follows kind garden clues to return a golden leaf blanket to a tiny caterpillar.",
  "keywords": [
    "lizze",
    "lizard",
    "lost little leaf",
    "garden",
    "butterfly",
    "snail",
    "caterpillar"
  ],
  "cover": "assets/books/lizze-the-lizard-and-the-lost-little-leaf/cover.webp",
  "pages": [
    "assets/books/lizze-the-lizard-and-the-lost-little-leaf/page-01.webp",
    "assets/books/lizze-the-lizard-and-the-lost-little-leaf/page-02.webp",
    "assets/books/lizze-the-lizard-and-the-lost-little-leaf/page-03.webp",
    "assets/books/lizze-the-lizard-and-the-lost-little-leaf/page-04.webp",
    "assets/books/lizze-the-lizard-and-the-lost-little-leaf/page-05.webp",
    "assets/books/lizze-the-lizard-and-the-lost-little-leaf/page-06.webp",
    "assets/books/lizze-the-lizard-and-the-lost-little-leaf/page-07.webp",
    "assets/books/lizze-the-lizard-and-the-lost-little-leaf/page-08.webp",
    "assets/books/lizze-the-lizard-and-the-lost-little-leaf/page-09.webp",
    "assets/books/lizze-the-lizard-and-the-lost-little-leaf/page-10.webp",
    "assets/books/lizze-the-lizard-and-the-lost-little-leaf/page-11.webp",
    "assets/books/lizze-the-lizard-and-the-lost-little-leaf/page-12.webp",
    "assets/books/lizze-the-lizard-and-the-lost-little-leaf/page-13.webp",
    "assets/books/lizze-the-lizard-and-the-lost-little-leaf/page-14.webp",
    "assets/books/lizze-the-lizard-and-the-lost-little-leaf/page-15.webp"
  ],
  "narration": [
    "It was a soft golden afternoon in the garden. Lizze loved to explore among the flowers.",
    "Then Lizze saw a bright golden leaf resting near the path. It was far away from the tree where it belonged.",
    "‘Oh dear,’ said Lizze. ‘This little leaf looks lost.’ She picked it up very carefully.",
    "Lizze carried the leaf past pebbles and blossoms. She wanted to help it find its way home.",
    "A kind butterfly fluttered by. ‘Look near the tall sunflowers,’ she said.",
    "A tiny snail pointed with a smile. ‘Follow the stepping stones to the old tree,’ he said.",
    "So Lizze hurried along the garden path. The golden leaf rustled softly in her little arms.",
    "She passed berry bushes and a sleepy pond. Soon Lizze saw a tall tree glowing in the evening light.",
    "At the foot of the tree, a tiny caterpillar waited. ‘I’m looking for my soft leaf blanket,’ he whispered.",
    "Lizze smiled softly. ‘I think this golden leaf is your blanket,’ she said. She laid it gently beside the tiny caterpillar.",
    "The little caterpillar snuggled under the leaf right away. ‘Thank you, Lizze,’ he whispered. ‘It feels soft and warm.’",
    "The old tree rustled gently overhead. Little lights twinkled in the garden as the caterpillar grew cozy and calm.",
    "Lizze felt happy that she had followed all the kind clues. Helping a little friend made her heart feel warm.",
    "Soon the garden grew quiet and sleepy. Lizze tiptoed back along the path beneath the glowing evening sky.",
    "At last Lizze curled up near the flowers to rest. The garden was peaceful, and Lizze drifted into a cozy sleep."
  ]
},
{
  "id": "sami-the-semi-truck-and-the-sleepy-orchard-delivery",
  "title": "Sami the Semi Truck and the Sleepy Orchard Delivery",
  "category": "Delivery Vehicles",
  "description": "Sami and his orchard friends find a safe path around a fallen branch and deliver apples to the village festival.",
  "keywords": [
    "sami",
    "semi truck",
    "sleepy orchard",
    "apple delivery",
    "village festival",
    "fallen branch",
    "teamwork"
  ],
  "cover": "assets/books/sami-the-semi-truck-and-the-sleepy-orchard-delivery/cover.webp",
  "pages": [
    "assets/books/sami-the-semi-truck-and-the-sleepy-orchard-delivery/page-01.webp",
    "assets/books/sami-the-semi-truck-and-the-sleepy-orchard-delivery/page-02.webp",
    "assets/books/sami-the-semi-truck-and-the-sleepy-orchard-delivery/page-03.webp",
    "assets/books/sami-the-semi-truck-and-the-sleepy-orchard-delivery/page-04.webp",
    "assets/books/sami-the-semi-truck-and-the-sleepy-orchard-delivery/page-05.webp",
    "assets/books/sami-the-semi-truck-and-the-sleepy-orchard-delivery/page-06.webp",
    "assets/books/sami-the-semi-truck-and-the-sleepy-orchard-delivery/page-07.webp",
    "assets/books/sami-the-semi-truck-and-the-sleepy-orchard-delivery/page-08.webp",
    "assets/books/sami-the-semi-truck-and-the-sleepy-orchard-delivery/page-09.webp",
    "assets/books/sami-the-semi-truck-and-the-sleepy-orchard-delivery/page-10.webp",
    "assets/books/sami-the-semi-truck-and-the-sleepy-orchard-delivery/page-11.webp",
    "assets/books/sami-the-semi-truck-and-the-sleepy-orchard-delivery/page-12.webp",
    "assets/books/sami-the-semi-truck-and-the-sleepy-orchard-delivery/page-13.webp",
    "assets/books/sami-the-semi-truck-and-the-sleepy-orchard-delivery/page-14.webp",
    "assets/books/sami-the-semi-truck-and-the-sleepy-orchard-delivery/page-15.webp"
  ],
  "narration": [
    "At Sleepy Orchard, Sami the Semi Truck loaded baskets of shiny apples for the village festival.",
    "With his trailer full, Sami rolled down the orchard road in the warm evening light.",
    "Little orchard friends waved hello as Sami carried the apples with care.",
    "But around the next bend, a fallen branch blocked the road.",
    "Sami stopped and wondered how he could get the apples to the festival safely.",
    "Soon a rabbit, a squirrel, and a hedgehog came to help their friend Sami.",
    "Together, they found a safe little path beside the orchard fence.",
    "The little helpers guided Sami slowly along the new path while he kept every basket steady.",
    "At last, Sami reached the village festival with all the apples safe and sound.",
    "Happy village friends cheered when Sami arrived right on time with the apples.",
    "Everyone helped unload the baskets and carry them to the festival tables.",
    "Soon the festival glowed with apple treats, warm lights, and smiling friends.",
    "When the festival ended, Sami waved goodbye and rolled back toward Sleepy Orchard.",
    "The moon came up as Sami thanked his little helpers for showing the safe path.",
    "Then Sami parked beneath the stars, and Sleepy Orchard grew quiet and cozy for bedtime."
  ]
},
{
  "id": "theo-the-train-engine-and-the-quiet-crossing",
  "title": "Theo the Train Engine and the Quiet Crossing",
  "category": "Rail Vehicles",
  "description": "Theo and rail inspector Rory repair a quiet crossing bell so travelers can cross safely beneath the moon.",
  "keywords": [
    "theo",
    "train engine",
    "quiet crossing",
    "railroad bell",
    "rail inspector",
    "pine hill crossing",
    "railway safety"
  ],
  "cover": "assets/books/theo-the-train-engine-and-the-quiet-crossing/cover.webp",
  "pages": [
    "assets/books/theo-the-train-engine-and-the-quiet-crossing/page-01.webp",
    "assets/books/theo-the-train-engine-and-the-quiet-crossing/page-02.webp",
    "assets/books/theo-the-train-engine-and-the-quiet-crossing/page-03.webp",
    "assets/books/theo-the-train-engine-and-the-quiet-crossing/page-04.webp",
    "assets/books/theo-the-train-engine-and-the-quiet-crossing/page-05.webp",
    "assets/books/theo-the-train-engine-and-the-quiet-crossing/page-06.webp",
    "assets/books/theo-the-train-engine-and-the-quiet-crossing/page-07.webp",
    "assets/books/theo-the-train-engine-and-the-quiet-crossing/page-08.webp",
    "assets/books/theo-the-train-engine-and-the-quiet-crossing/page-09.webp",
    "assets/books/theo-the-train-engine-and-the-quiet-crossing/page-10.webp",
    "assets/books/theo-the-train-engine-and-the-quiet-crossing/page-11.webp",
    "assets/books/theo-the-train-engine-and-the-quiet-crossing/page-12.webp",
    "assets/books/theo-the-train-engine-and-the-quiet-crossing/page-13.webp",
    "assets/books/theo-the-train-engine-and-the-quiet-crossing/page-14.webp",
    "assets/books/theo-the-train-engine-and-the-quiet-crossing/page-15.webp"
  ],
  "narration": [
    "One quiet evening, Theo the train engine puffed toward Pine Hill Crossing. The bell should have gone ding-ding, but it only made a tiny peep.",
    "Theo slowed down right away. The crossing lights blinked, but the sleepy little bell was still much too quiet.",
    "‘I had better be extra careful,’ said Theo. He stopped near the crossing and looked for his friend Rory.",
    "Rory the rail inspector hurried over in his bright vest. He listened hard and nodded. ‘You are right, Theo. The bell needs help.’",
    "Rory opened the small signal box beside the tracks. Theo shone his headlight so his friend could see inside.",
    "A little wire had wiggled loose. Rory gently fixed it while Theo waited as still as a statue.",
    "‘Let’s test it now,’ said Rory. Ding! The bell made a tiny sound, then a bigger one, and then a bright happy ring.",
    "Soon the crossing worked perfectly again. The lights flashed, the gate came down, and everyone knew just when to wait.",
    "Theo rolled safely through the crossing and gave a cheerful toot. Under the rising moon, Theo and Rory felt proud and cozy.",
    "One by one, the waiting travelers smiled and crossed when the gate went up. Theo felt proud that the little bell could help everyone stay safe.",
    "Rory gave the shiny bell a gentle pat. ‘Nice work, Theo,’ he said. ‘You noticed the problem and helped us fix it.’",
    "Theo rolled through once more. Ding-ding! The bell sang clearly, and the sleepy crossing no longer sounded shy.",
    "Soon Pine Hill Crossing grew quiet again. The lamps glowed softly, and the last little car waited patiently for Theo to pass.",
    "Rory waved goodnight beside the little crossing hut. Theo gave a happy puff and promised to visit again in the morning.",
    "With the bell ringing safely and the crossing calm once more, Theo chugged home beneath the moon, cozy and ready for sleep."
  ]
},
{
  "id": "tom-trex-tiny-thunder",
  "title": "Tom the T-Rex and the Tiny Thunder",
  "category": "Dinosaurs",
  "description": "Tom follows a mysterious tiny thunder through the moonlit valley and discovers a baby dinosaur tapping a hollow log.",
  "keywords": [
    "tom",
    "t-rex",
    "dinosaur",
    "tiny thunder",
    "thunder valley",
    "baby tiko",
    "hollow log"
  ],
  "cover": "assets/books/tom-trex-tiny-thunder/cover.webp",
  "pages": [
    "assets/books/tom-trex-tiny-thunder/page-01.webp",
    "assets/books/tom-trex-tiny-thunder/page-02.webp",
    "assets/books/tom-trex-tiny-thunder/page-03.webp",
    "assets/books/tom-trex-tiny-thunder/page-04.webp",
    "assets/books/tom-trex-tiny-thunder/page-05.webp",
    "assets/books/tom-trex-tiny-thunder/page-06.webp",
    "assets/books/tom-trex-tiny-thunder/page-07.webp",
    "assets/books/tom-trex-tiny-thunder/page-08.webp",
    "assets/books/tom-trex-tiny-thunder/page-09.webp",
    "assets/books/tom-trex-tiny-thunder/page-10.webp",
    "assets/books/tom-trex-tiny-thunder/page-11.webp",
    "assets/books/tom-trex-tiny-thunder/page-12.webp",
    "assets/books/tom-trex-tiny-thunder/page-13.webp",
    "assets/books/tom-trex-tiny-thunder/page-14.webp",
    "assets/books/tom-trex-tiny-thunder/page-15.webp"
  ],
  "narration": [
    "The sun was setting in Thunder Valley. Tom the T-Rex was out for a calm evening stroll.",
    "The valley grew quiet and still. Then a low rumble rolled through the rocks.",
    "Tom stopped and blinked. “Was that thunder?” he wondered in a small voice.",
    "The sky was clear and bright with stars. Tom looked up, but there were no storm clouds anywhere.",
    "The rumble came again—tap, tap, boom! Tom took a deep breath and listened carefully.",
    "Instead of running away, Tom decided to be brave. He followed the sound through the winding valley.",
    "Past tall ferns and smooth stones, Tom heard the tiny thunder getting close.",
    "Soon Tom reached a little clearing beside a hollow log. Something was moving behind it.",
    "Tom peeked around the log very slowly. He saw a tiny tail and heard one more gentle boom.",
    "Behind the log was a tiny baby dinosaur. Tap, tap, boom! He was knocking on the hollow wood.",
    "The little dinosaur looked up and smiled. “I am Baby Tiko,” he said in a squeaky voice.",
    "“I was tapping this hollow log,” said Baby Tiko. “It makes a funny thunder sound!”",
    "Tom gave a happy smile. The tiny thunder was not scary at all!",
    "Tom tapped the log with Baby Tiko—tap, tap, boom! Soon they were both giggling in the moonlight.",
    "Tom said, ‘Goodnight, Baby Tiko.’ Then he headed home with a brave and happy heart."
  ]
},
{
  "id": "rockey-rocket-sleepy-star",
  "title": "Rockey the Rocket Ship and the Sleepy Little Star",
  "category": "Space",
  "description": "Rockey follows a trail of moonbeams to help a sleepy little star find her glowing constellation.",
  "keywords": [
    "rockey",
    "rocket ship",
    "sleepy little star",
    "space",
    "moonbeams",
    "constellation",
    "night sky"
  ],
  "cover": "assets/books/rockey-rocket-sleepy-star/cover.webp",
  "pages": [
    "assets/books/rockey-rocket-sleepy-star/page-01.webp",
    "assets/books/rockey-rocket-sleepy-star/page-02.webp",
    "assets/books/rockey-rocket-sleepy-star/page-03.webp",
    "assets/books/rockey-rocket-sleepy-star/page-04.webp",
    "assets/books/rockey-rocket-sleepy-star/page-05.webp",
    "assets/books/rockey-rocket-sleepy-star/page-06.webp",
    "assets/books/rockey-rocket-sleepy-star/page-07.webp",
    "assets/books/rockey-rocket-sleepy-star/page-08.webp",
    "assets/books/rockey-rocket-sleepy-star/page-09.webp",
    "assets/books/rockey-rocket-sleepy-star/page-10.webp",
    "assets/books/rockey-rocket-sleepy-star/page-11.webp",
    "assets/books/rockey-rocket-sleepy-star/page-12.webp",
    "assets/books/rockey-rocket-sleepy-star/page-13.webp",
    "assets/books/rockey-rocket-sleepy-star/page-14.webp",
    "assets/books/rockey-rocket-sleepy-star/page-15.webp"
  ],
  "narration": [
    "The evening sky glowed softly above the clouds. Rockey the Rocket Ship was ready for a calm night flight.",
    "Rockey loved quiet trips through the moonlit sky. He waved to the stars as he zoomed along.",
    "Then Rockey spotted a tiny little star drifting all alone. It shimmered softly in the dark blue sky.",
    "The little star looked sleepy and a bit worried. It had drifted far away from its star family.",
    "‘Do not worry,’ said Rockey kindly. ‘I will help you find your way home.’",
    "The little star gave a hopeful twinkle. ‘I remember a trail of moonbeams,’ it whispered.",
    "So Rockey followed the silver moonbeams through the sky. The little star floated close beside him.",
    "They looked past the moon and over the clouds. Soon Rockey saw a cluster of stars shining ahead.",
    "‘There!’ cried the little star with a happy sparkle. ‘That is my constellation near the moon!’",
    "Rockey gently guided the little star toward her glowing constellation. Her star family twinkled brighter as she came near.",
    "The little star smiled with joy. “I’m home at last!” she said. The other stars shimmered a happy hello.",
    "“Thank you for helping me,” said the little star. Rockey’s heart felt warm and bright.",
    "Rockey waved a gentle goodbye. Then he glided softly away through the peaceful moonlit sky.",
    "The night was calm and full of stars. Rockey felt proud that he had helped a little friend find her way home.",
    "At last Rockey drifted home to rest. “Goodnight, little star,” he whispered. Then he settled beneath the quiet night sky."
  ]
},
{
  "id": "stefan-shark-shimmering-shell",
  "title": "Stefan the Shark and the Shimmering Shell",
  "category": "Ocean Animals",
  "description": "Stefan finds a shimmering shell and helps a worried little hermit crab return safely to his coral home.",
  "keywords": [
    "stefan",
    "shark",
    "shimmering shell",
    "ocean",
    "moonlit reef",
    "hermit crab",
    "coral"
  ],
  "cover": "assets/books/stefan-shark-shimmering-shell/cover.webp",
  "pages": [
    "assets/books/stefan-shark-shimmering-shell/page-01.webp",
    "assets/books/stefan-shark-shimmering-shell/page-02.webp",
    "assets/books/stefan-shark-shimmering-shell/page-03.webp",
    "assets/books/stefan-shark-shimmering-shell/page-04.webp",
    "assets/books/stefan-shark-shimmering-shell/page-05.webp",
    "assets/books/stefan-shark-shimmering-shell/page-06.webp",
    "assets/books/stefan-shark-shimmering-shell/page-07.webp",
    "assets/books/stefan-shark-shimmering-shell/page-08.webp",
    "assets/books/stefan-shark-shimmering-shell/page-09.webp",
    "assets/books/stefan-shark-shimmering-shell/page-10.webp",
    "assets/books/stefan-shark-shimmering-shell/page-11.webp",
    "assets/books/stefan-shark-shimmering-shell/page-12.webp",
    "assets/books/stefan-shark-shimmering-shell/page-13.webp",
    "assets/books/stefan-shark-shimmering-shell/page-14.webp",
    "assets/books/stefan-shark-shimmering-shell/page-15.webp"
  ],
  "narration": [
    "The moon was shining over Moonlit Reef. Stefan the Shark swam slowly through the quiet water.",
    "Silver moonbeams danced through the waves. The whole reef shimmered with soft sleepy light.",
    "Then Stefan spotted something bright on the sand. It was a beautiful shell glowing in the moonlight.",
    "Stefan swam closer for a better look. The shell sparkled like a tiny underwater star.",
    "Just then, Stefan heard a tiny sniffle nearby. A little hermit crab peeked out from behind a coral rock.",
    "“My shell is missing,” whispered the crab. “I cannot go home without it.”",
    "Stefan blinked and looked back at the glowing shell. “Could that shell belong to you?” he asked.",
    "The little crab hurried beside Stefan. Together they swam toward the shimmering light.",
    "There it was, resting safely on the sand. The hermit crab gave a hopeful little smile.",
    "The little crab hurried to the shining shell. His eyes sparkled with hope and relief.",
    "The crab slipped inside the shell with a happy little wiggle. It fit him just right.",
    "‘Thank you, Stefan,’ said the crab softly. ‘Now I can go home feeling safe again.’",
    "Stefan swam beside the little crab through the quiet reef. Together they headed toward the crab’s cozy home.",
    "At the cozy coral home, the little crab smiled up at Stefan. ‘Thank you for helping me find my shell,’ he said.",
    "Stefan waved goodnight and glided through the quiet reef. Soon he snuggled into the peaceful sea, ready for sweet dreams."
  ]
},
{
  "id": "gavin-garbage-truck-moonlit-cleanup",
  "title": "Gavin the Garbage Truck and the Moonlit Cleanup",
  "category": "Service Vehicles",
  "description": "Gavin carefully cleans and sorts a windblown park so the little animals can settle down for the night.",
  "keywords": [
    "gavin",
    "garbage truck",
    "moonlit cleanup",
    "service vehicle",
    "village park",
    "recycling",
    "trash"
  ],
  "cover": "assets/books/gavin-garbage-truck-moonlit-cleanup/cover.webp",
  "pages": [
    "assets/books/gavin-garbage-truck-moonlit-cleanup/page-01.webp",
    "assets/books/gavin-garbage-truck-moonlit-cleanup/page-02.webp",
    "assets/books/gavin-garbage-truck-moonlit-cleanup/page-03.webp",
    "assets/books/gavin-garbage-truck-moonlit-cleanup/page-04.webp",
    "assets/books/gavin-garbage-truck-moonlit-cleanup/page-05.webp",
    "assets/books/gavin-garbage-truck-moonlit-cleanup/page-06.webp",
    "assets/books/gavin-garbage-truck-moonlit-cleanup/page-07.webp",
    "assets/books/gavin-garbage-truck-moonlit-cleanup/page-08.webp",
    "assets/books/gavin-garbage-truck-moonlit-cleanup/page-09.webp",
    "assets/books/gavin-garbage-truck-moonlit-cleanup/page-10.webp",
    "assets/books/gavin-garbage-truck-moonlit-cleanup/page-11.webp",
    "assets/books/gavin-garbage-truck-moonlit-cleanup/page-12.webp",
    "assets/books/gavin-garbage-truck-moonlit-cleanup/page-13.webp",
    "assets/books/gavin-garbage-truck-moonlit-cleanup/page-14.webp",
    "assets/books/gavin-garbage-truck-moonlit-cleanup/page-15.webp"
  ],
  "narration": [
    "The moon was rising over the village park. Gavin the Garbage Truck rolled by for his calm evening check.",
    "The picnic tables were quiet and still. The little park animals were getting ready for bed.",
    "Then whooooosh! A windy gust swirled through the park. Cups and paper fluttered everywhere.",
    "Wrappers slid by the benches. A bottle rolled near the path. The park was messy now!",
    "Gavin blinked his big brown eyes. ‘Oh dear,’ he said. ‘I will clean it all up.’",
    "First Gavin picked up cups and paper near the picnic tables. He worked slowly and carefully.",
    "Then Gavin gathered cans and bottles by the path. A little bunny watched from the grass.",
    "Gavin sorted the recycling into one bin and the trash into another. He liked keeping things neat.",
    "Soon the park looked cleaner and calmer. But Gavin checked once more for any little bits.",
    "Near the flowers, Gavin spotted one last little wrapper. He picked it up gently with his careful grabber.",
    "Then Gavin looked under the table and beside the path. Everything was neat and tidy now.",
    "The little bunny smiled in the grass. The sleepy owl gave a soft happy hoot for Gavin.",
    "Gavin rolled the bins back to their places. The park paths were tidy, safe, and clear.",
    "Soft moonlight shone on the peaceful park. Gavin felt proud and calm inside.",
    "“Goodnight, park,” whispered Gavin. Then he rolled home softly as the little animals slept."
  ]
},
{
  "id": "sunny-6x6-cozy-mountain-rescue",
  "title": "Sunny the 6x6 Pick-Up Truck and the Cozy Mountain Rescue",
  "category": "Pick-Up Trucks",
  "description": "Sunny guides a little camper around a muddy mountain bend and safely back to the warm lights of Cozy Camp.",
  "keywords": [
    "sunny",
    "6x6 pick-up truck",
    "pickup truck",
    "cozy mountain rescue",
    "mountain trail",
    "camper",
    "cozy camp"
  ],
  "cover": "assets/books/sunny-6x6-cozy-mountain-rescue/cover.webp",
  "pages": [
    "assets/books/sunny-6x6-cozy-mountain-rescue/page-01.webp",
    "assets/books/sunny-6x6-cozy-mountain-rescue/page-02.webp",
    "assets/books/sunny-6x6-cozy-mountain-rescue/page-03.webp",
    "assets/books/sunny-6x6-cozy-mountain-rescue/page-04.webp",
    "assets/books/sunny-6x6-cozy-mountain-rescue/page-05.webp",
    "assets/books/sunny-6x6-cozy-mountain-rescue/page-06.webp",
    "assets/books/sunny-6x6-cozy-mountain-rescue/page-07.webp",
    "assets/books/sunny-6x6-cozy-mountain-rescue/page-08.webp",
    "assets/books/sunny-6x6-cozy-mountain-rescue/page-09.webp",
    "assets/books/sunny-6x6-cozy-mountain-rescue/page-10.webp",
    "assets/books/sunny-6x6-cozy-mountain-rescue/page-11.webp",
    "assets/books/sunny-6x6-cozy-mountain-rescue/page-12.webp",
    "assets/books/sunny-6x6-cozy-mountain-rescue/page-13.webp",
    "assets/books/sunny-6x6-cozy-mountain-rescue/page-14.webp",
    "assets/books/sunny-6x6-cozy-mountain-rescue/page-15.webp"
  ],
  "narration": [
    "The sun was setting over Cozy Mountain Trail. Sunny the 6x6 Pick-Up Truck rolled along with a happy smile.",
    "Sunny loved the mountain paths. He always watched for anyone who might need help.",
    "Soon he heard a little call. A small camper was stuck beside a muddy bend.",
    "The little camper wiggled and tried. But the mud was too slippery and soft.",
    "‘Do not worry,’ said Sunny. ‘I will help you find a safe way back to camp.’",
    "Sunny looked up the trail. He spotted a sturdy path around the muddy patch.",
    "Very gently, Sunny guided the little camper out. His strong wheels held steady on the ground.",
    "Step by step, they followed the safe path. Pine trees swayed softly in the evening breeze.",
    "Soon warm camp lights twinkled ahead. The little camper smiled, knowing they were almost there.",
    "Sunny led the little camper along the safe path. The muddy bend was behind them now.",
    "Up ahead, warm camp lights glowed softly. The little camper felt safe and brave again.",
    "At last they reached the cozy camp. The little camper gave Sunny a thankful smile.",
    "Soon they rested by the fire with warm cocoa nearby. The mountain night felt calm and friendly.",
    "Sunny smiled as the stars twinkled overhead. Helping a friend made his heart feel warm.",
    "“Goodnight, little camper,” whispered Sunny. Then Cozy Mountain Trail grew quiet under the stars."
  ]
},
{
id: "ollie-oil-truck-quiet-corner-leak", title: "Ollie the Oil Truck and the Quiet Corner Leak", category: "Construction Vehicles",
description: "Ollie spots a tiny puddle on the night road, helps with a soft cleanup, and rests under the moon.",
keywords: ["ollie", "oil truck", "quiet corner", "leak", "puddle", "pippa", "sweep cart", "cleanup", "construction vehicle", "bedtime"],
cover: "assets/books/ollie-oil-truck-quiet-corner-leak/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/ollie-oil-truck-quiet-corner-leak/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "One calm evening, Ollie the Oil Truck rolled along Quiet Corner Lane. His sunny-yellow tank shone softly.",
  "He hummed a quiet song for the sleepy workshops. Tiny moths danced around the lanterns.",
  "Around the quiet bend, Ollie slowed. Something shiny waited by the curb.",
  "Oh! A tiny oil puddle sat on the night road. It was small, but it made the corner slippery.",
  "Ollie blinked carefully. “I need to keep this corner safe for my friends.”",
  "Just then, Pippa the tiny sweep cart rolled up. “I can help too,” she chirped.",
  "Together they planned a gentle cleanup. Ollie would soak. Pippa would sweep soft and slow.",
  "Ollie nudged his soft cloth roll onto the puddle. The cloth drank the shiny drops.",
  "Pippa swept the dry edge with her cream brushes. “Almost gone,” she said.",
  "Ollie checked again and found one last shiny spot. He pressed the cloth once more.",
  "The corner looked smooth and safe. No more slippery shine waited on the road.",
  "Ollie rolled the cloth back to his bumper pocket. Pippa gave a tiny happy beep.",
  "Friends rolled past with soft thank-yous. The quiet corner felt ready for night.",
  "Ollie and Pippa parked side by side beneath the lanterns. The lane grew still and calm.",
  "That night, Ollie rested under the quiet moon. Goodnight, Ollie. Goodnight, Pippa."
]
},
{
id: "ruby-rescue-rover-foggy-meadow-path", title: "Ruby the Rescue Rover and the Foggy Meadow Path", category: "Emergency Vehicles",
description: "Ruby finds a lost lamb in gentle fog and uses warm roof lights to guide the way home.",
keywords: ["ruby", "rescue rover", "foggy meadow", "meadow hollow", "lulu", "lamb", "mama sheep", "roof lights", "emergency vehicle", "bedtime"],
cover: "assets/books/ruby-rescue-rover-foggy-meadow-path/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/ruby-rescue-rover-foggy-meadow-path/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "One soft evening, Ruby the Rescue Rover rolled into Meadow Hollow. Her amber roof lights glowed warm.",
  "She began her gentle check of the quiet hills. Birds settled in the tall grass.",
  "A gentle fog drifted over the path. Ruby slowed and listened carefully.",
  "Then Ruby heard a tiny “baa.” A little lamb was lost beside the clover.",
  "“I’m Lulu,” the lamb whispered. “I can’t see Mama’s shed in this fog.”",
  "Ruby smiled kindly. “I can help with my warm lights,” she said.",
  "Lulu walked close beside Ruby. Together they followed the soft dirt path.",
  "Ruby’s amber lights made a warm golden path through the mist. Lulu felt braver.",
  "They passed a crooked fence post. Beyond it, a yellow porch lantern blinked.",
  "“I found the path home!” Lulu said. Ruby rolled steady and safe.",
  "Soon the wooden meadow shed appeared. Mama Sheep waited on the porch.",
  "Mama nuzzled Lulu gently. “Thank you for bringing my lamb home safe.”",
  "Lulu’s blue ribbon shone in the lantern light. The meadow felt peaceful again.",
  "Ruby parked by the clover. The porch lantern glowed like a tiny moon.",
  "That night, Ruby rested under the quiet moon. Goodnight, Ruby. Goodnight, Lulu."
]
},
{
id: "pip-pickle-forklift-sleepy-warehouse-shelf", title: "Pip the Pickle Forklift and the Sleepy Warehouse Shelf", category: "Construction Vehicles",
description: "Pip carefully lifts a wobbly blanket crate onto a low shelf, learns slow-and-steady, then parks for the night.",
keywords: ["pip", "pickle forklift", "sleepy warehouse", "shelf", "blanket crate", "forks", "construction vehicle", "bedtime"],
cover: "assets/books/pip-pickle-forklift-sleepy-warehouse-shelf/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/pip-pickle-forklift-sleepy-warehouse-shelf/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "One quiet evening, Pip the Pickle Forklift woke in the Sleepy Shelf Warehouse. His mint-green body shone softly.",
  "He rolled down the aisle past neat blanket crates. The warehouse smelled like clean cotton.",
  "Near the sleepy shelf, Pip paused. One crate needed a careful lift.",
  "But the blanket crate looked wobbly. Its soft blankets leaned to one side.",
  "Pip took a slow breath. “I need to lift it careful and kind,” he said.",
  "He slid his cream forks under the crate. It wobbled once, then rested.",
  "“Slow and steady,” Pip whispered. He lifted just a little bit.",
  "Pip rolled toward the low shelf. The crate stayed balanced and safe.",
  "At the shelf, Pip lined up the forks. He waited until everything felt smooth.",
  "Gently, Pip set the crate down. The blankets settled soft and even.",
  "The sleepy shelf held the crate safe. Pip backed away with a proud little smile.",
  "Soft floor lights glowed on the neat aisle. Everything looked ready for night.",
  "Pip checked one last time. The purple tag hung still and quiet.",
  "Pip parked in his cozy night spot. The warehouse grew hush and warm.",
  "That night, Pip rested and dreamed of smooth shelves. Goodnight, Pip. Sleep well, sleepy warehouse.",
]
},
{
id: "nova-night-bus-missing-star-sticker", title: "Nova the Night Bus and the Missing Star Sticker", category: "City Service Vehicles",
description: "Nova helps a little car find a fallen star sticker along the evening route, then glides everyone home on her calm last stop.",
keywords: ["nova", "night bus", "missing star sticker", "twinkle", "lantern route", "star sticker", "bedtime"],
cover: "assets/books/nova-night-bus-missing-star-sticker/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/nova-night-bus-missing-star-sticker/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "One calm evening, Nova the Night Bus rolled onto Lantern Route. Her blueberry sides glowed soft and bright.",
  "She began her gentle evening ride. Little cars waited for the calm last stop home.",
  "Tiny Twinkle rolled up with a hopeful smile. A gold star outline shone on her hood.",
  "But Twinkle’s special star sticker was missing! Only the empty outline remained.",
  "“I need my star for the ride home,” Twinkle said. Nova listened with care.",
  "“We can look together,” said Nova. She rolled slow so Twinkle could search.",
  "They checked near the flower boxes. Soft petals danced, but no star waited there.",
  "They checked the park path. Lantern light made tiny sparkles on the grass.",
  "Then Twinkle spotted a soft gold shine by a curb stone. “Could it be?”",
  "They found the missing star sticker! Twinkle beeped with joy.",
  "The star sticker settled back on Twinkle’s hood. It looked bright and safe again.",
  "Nova opened her doors for the calm last stop. Everyone rolled aboard gently.",
  "Nova glided through the quiet streets. The depot lights glowed soft and ready.",
  "At the depot, Twinkle yawned a tiny yawn. The star sticker shimmered goodnight.",
  "That night, Nova rested under the quiet moon. Goodnight, Nova. Goodnight, Twinkle.",
]
},
{
id: "harbor-hank-pilot-boat-loose-float-line", title: "Harbor Hank the Pilot Boat and the Loose Float Line", category: "Emergency Vehicles",
description: "Hank steadies a drifting dock float with gentle teamwork, then rests in the moonlit harbor.",
keywords: ["harbor hank", "pilot boat", "loose float line", "dot", "moonlit harbor", "dock float", "emergency vehicle", "bedtime"],
cover: "assets/books/harbor-hank-pilot-boat-loose-float-line/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/harbor-hank-pilot-boat-loose-float-line/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "One calm evening, Harbor Hank the Pilot Boat floated in Moonlit Harbor. His pale yellow cabin light glowed soft.",
  "He began a gentle check of the quiet docks. Little waves tapped the pilings.",
  "Tiny Dot the dinghy bobbed nearby. “Evening, Hank,” she chirped.",
  "Then Hank spotted a problem. A dock float had come loose and drifted a little.",
  "The cream line trailed in the water. “We need to bring it home,” said Hank.",
  "Dot nodded. “I can help too,” she said, slow and soft.",
  "Together they eased closer. Hank used his soft red bumper for a gentle nudge.",
  "Dot guided the trailing line with her little bow fender. The float turned toward home.",
  "Hank uncoiled his soft rope. He looped it ready for a safe hold.",
  "They held the float steady beside the piling. The cream line was almost fixed.",
  "The float sat safe and smooth against the dock. The loose line was fixed at last.",
  "Pier lanterns shone on the quiet water. The harbor felt ready for night.",
  "Hank coiled his rope again. Dot gave a tiny happy splash.",
  "They rested by the boat shed. The moon rose over the still harbor.",
  "That night, Hank rested under the quiet moon. Goodnight, Hank. Goodnight, Dot.",
]
},
{
id: "cedar-the-night-train-and-the-sleepy-valley", title: "Cedar the Night Train and the Sleepy Valley", category: "Rail Vehicles",
description: "A pine-green night train carries sleepy passengers through a moonlit valley and hums them all the way to the home station.",
keywords: ["cedar", "night train", "sleepy valley", "hattie", "rail vehicles", "bedtime", "roundhouse"],
cover: "assets/books/cedar-the-night-train-and-the-sleepy-valley/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/cedar-the-night-train-and-the-sleepy-valley/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Evening sky turned lavender while Cedar the night train waited at the little station.",
  "Sleepy passengers climbed on with soft blankets, but no one hurried.",
  "Hattie the station owl lifted her lantern once, and Cedar rolled out slowly.",
  "The wheels sang a quiet click-clack through the pines.",
  "They passed a farm with one gold window still awake.",
  "A child in the last car saw the moon keeping up with the train.",
  "Cedar glided over a high bridge above a silver, still river.",
  "He dimmed his headlamp so the night animals could stay easy and safe.",
  "The cars swayed, and someone hummed along with the wheels.",
  "A tiny platform appeared, with one bench and one waving paw.",
  "Cedar stopped for a goodnight wave, then rolled on.",
  "The valley grew quiet until only the moon and the track remained.",
  "The home station lights glowed like a row of candles.",
  "Passengers stepped off yawning, and Cedar's engine sank to a whisper.",
  "In the roundhouse, Cedar rested with a soft goodnight, little train.",
]
},
{
id: "willa-the-little-plane-and-the-quiet-sky", title: "Willa the Little Plane and the Quiet Sky", category: "Airplanes",
description: "A small sky-blue plane flies one calm evening loop over town, watches the lights come on, and glides home when the moon is up.",
keywords: ["willa", "little plane", "quiet sky", "airplanes", "bedtime", "hangar"],
cover: "assets/books/willa-the-little-plane-and-the-quiet-sky/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/willa-the-little-plane-and-the-quiet-sky/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Evening was quiet, and Willa's cream wings rested on the grass.",
  "One gold runway light said the sky was clear, but the evening stayed hushed.",
  "Willa rolled forward, soft and straight.",
  "She lifted, and the town became rooftops and trees.",
  "She followed the river, a silver ribbon below.",
  "Windows blinked on, one street at a time.",
  "She dipped a wing hello to the hill where the moon was rising.",
  "A line of birds flew home underneath her, unhurried and safe.",
  "She circled the park once, high and quiet.",
  "Pink clouds sat low, and Willa flew beside them.",
  "Far below, a string of lights moved through the valley, and she let it go.",
  "The runway light blinked again, gentle as a bedtime lamp.",
  "Willa turned for home with her engine a little softer.",
  "Her wheels touched, and the grass whispered.",
  "In the hangar, the yellow star on her tail was the last small glow, so goodnight, Willa.",
]
},
{
id: "mira-the-sea-turtle-and-the-glowing-garden", title: "Mira the Sea Turtle and the Glowing Garden", category: "Ocean Animals",
description: "A teal sea turtle takes a shy little fish on a slow moonlit swim to a glowing coral garden, then brings her home to sleep.",
keywords: ["mira", "sea turtle", "glowing garden", "nori", "ocean animals", "bedtime", "reef"],
cover: "assets/books/mira-the-sea-turtle-and-the-glowing-garden/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/mira-the-sea-turtle-and-the-glowing-garden/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "The reef was blue and quiet as Mira woke from a sandy nap.",
  "Moonlight turned the coral silver, but the water stayed still.",
  "Nori, a little yellow fish, peeked from a soft anemone.",
  "Nori had never seen the far garden, so Mira offered a slow swim.",
  "They passed a sleeping ray, flat as a blanket on the sand.",
  "Mira kept her flippers gentle so the sand stayed still.",
  "Seahorses nodded from a ribbon of kelp.",
  "The water brightened, and tiny lights winked in the coral.",
  "They found the glowing garden, and Nori stayed close and safe.",
  "Nori swam one small happy circle.",
  "They floated and watched the lights pulse like easy breathing.",
  "A far-off whale song rolled by, and they only listened.",
  "Mira turned toward the home rocks, with Nori close to her shell.",
  "Nori slipped back into the anemone, safe and sleepy.",
  "Mira rested on the warm sand, so goodnight, glowing garden.",
]
},
{
id: "moss-the-stegosaurus-and-the-fern-hollow", title: "Moss the Stegosaurus and the Fern Hollow", category: "Dinosaurs",
description: "A moss-green stegosaurus walks his herd to a warm fern hollow, and a smaller friend settles under his leaf-gold plate for the night.",
keywords: ["moss", "stegosaurus", "fern hollow", "poppy", "dinosaurs", "bedtime", "herd"],
cover: "assets/books/moss-the-stegosaurus-and-the-fern-hollow/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/moss-the-stegosaurus-and-the-fern-hollow/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Once the valley turned gold, the day grew quiet and warm.",
  "Moss walked at the back so no one was left behind, but he stayed calm.",
  "Poppy, a smaller stegosaurus, matched him step for step.",
  "They passed a quiet stream and took one slow sip.",
  "The herd chose the path that did not shake the nests.",
  "Stars came out, one, then three, then many.",
  "Moss found a hollow of ferns still warm from the sun.",
  "The herd turned in, wide and careful.",
  "Poppy was not sure where to lie, so Moss lowered his leaf-gold plate like a tent.",
  "Poppy tucked underneath.",
  "A night bird called once, and the herd stayed still.",
  "Moss watched the stars between the fern tips.",
  "The valley wind was only a sigh.",
  "Poppy's eyes closed, and Moss stayed until her breaths were even.",
  "Moss rested his chin on the ferns, so goodnight, valley, and goodnight, herd.",
]
},
{
id: "posy-the-baker-bear-and-the-moon-rolls", title: "Posy the Baker Bear and the Moon Rolls", category: "Bakery",
description: "In a cozy, honey-warm bakery beneath the moon, Posy and her little friend Tilda bake soft crescent Moon Rolls, share warm treats, and settle into peaceful bedtime sleep.",
keywords: ["posy", "baker bear", "moon rolls", "tilda", "bakery", "bedtime"],
cover: "assets/books/posy-the-baker-bear-and-the-moon-rolls/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/posy-the-baker-bear-and-the-moon-rolls/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "In the evening, the little bakery glowed like honey beneath the sleepy moon.",
  "Posy the Baker Bear tied her blue apron and gave a happy little hum.",
  "Tonight, Posy would bake soft Moon Rolls, curved like tiny moons.",
  "A gentle tap came at the door. It was Tilda the little fox.",
  "“Come in, Tilda,” smiled Posy. “The bakery is warm tonight.”",
  "Posy stirred the soft dough while Tilda watched with bright, curious eyes.",
  "Together, they shaped little crescent rolls and laid them in neat rows.",
  "Posy slid the tray into the oven, where a golden glow danced softly.",
  "The rolls were still baking, but Tilda curled up on a cushion beside the window.",
  "A sweet, buttery smell floated through the bakery like a cozy hug.",
  "The Moon Rolls came out golden, puffy, and warm as little pillows.",
  "Posy placed two rolls on a small plate, one for each sleepy friend.",
  "They nibbled their Moon Rolls and watched the stars twinkle outside.",
  "Tilda gave a tiny yawn as Posy tucked a soft blanket around her.",
  "The bakery lights grew dim, and beneath the moon, Posy and Tilda slept peacefully.",
]
},
{
id: "luna-little-spaceship-sleepy-star-garden", title: "Luna the Little Spaceship and the Sleepy Star Garden", category: "Space",
description: "A little pearly-white spaceship and a tiny golden star visit a glowing Star Garden, watch the flowers fold for bedtime, and drift to sleep on a soft silver cloud.",
keywords: ["luna", "little spaceship", "sleepy star garden", "nib", "space", "bedtime", "stars"],
cover: "assets/books/luna-little-spaceship-sleepy-star-garden/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/luna-little-spaceship-sleepy-star-garden/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "In the quiet evening, far above the sleeping Earth, a little spaceship named Luna floated among the stars.",
  "Luna's soft blue lights twinkled as she watched the quiet universe.",
  "Tonight, Luna wanted to visit the beautiful Star Garden beyond the moon.",
  "She glided past the silver moon, where sleepy craters rested in the moonlight.",
  "A tiny golden star named Nib floated nearby and gave Luna a cheerful wink.",
  "\"Come see the Star Garden,\" whispered Nib, drifting gently ahead.",
  "Together, they followed a sparkling trail of stardust through the peaceful sky.",
  "Soon, they reached a little floating garden filled with glowing star-shaped flowers.",
  "The flowers swayed softly, but they still shone pink, blue, and warm golden yellow.",
  "Luna hovered beside a fluffy cloud of stardust while Nib floated among the flowers.",
  "One by one, the star flowers folded their glowing petals for bedtime.",
  "Nib gave a tiny sleepy yawn, and Luna dimmed her gentle blue lights.",
  "They watched the distant Earth sparkle like a little blue marble.",
  "Luna settled onto a soft silver cloud, with Nib resting close beside her.",
  "And beneath a blanket of twinkling stars, Luna and Nib drifted peacefully to sleep.",
]
},
{
id: "orla-the-little-octopus-and-the-moonlight-melody", title: "Orla the Little Octopus and the Moonlight Melody", category: "Ocean Animals",
description: "A little lavender octopus and a teal dolphin share a soft seashell-and-humming lullaby in a moonlit coral garden until the silver fish yawn and everyone drifts to sleep.",
keywords: ["orla", "octopus", "finn", "dolphin", "moonlight melody", "ocean animals", "bedtime", "coral"],
cover: "assets/books/orla-the-little-octopus-and-the-moonlight-melody/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/orla-the-little-octopus-and-the-moonlight-melody/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Deep beneath the gentle ocean waves, a little octopus named Orla lived in a cozy coral garden.",
  "Orla loved making soft music by tapping seashells with her eight little arms.",
  "One quiet evening, Orla heard a lovely humming sound drifting through the water.",
  "She followed the melody past swaying sea grass and glowing blue coral.",
  "Beside a smooth pearl-colored rock, she found Finn, a little teal dolphin, humming to the moonlight.",
  "“Your song is beautiful,” whispered Orla. “May I make music with you?”",
  "Finn smiled warmly, and Orla gently tapped two tiny seashells together.",
  "Tap, tap, hummm went their music, floating softly through the peaceful sea.",
  "Little silver fish gathered nearby, but they only swished their tails to the gentle melody.",
  "Orla tapped a slow seashell rhythm while Finn sang a sweet, sleepy tune.",
  "Together, they made the quietest ocean lullaby, and the little fish began to yawn.",
  "The silver fish settled into the sea grass as the last soft notes faded away.",
  "\"Music feels warmer with a friend,\" whispered Finn, resting beside Orla's coral garden.",
  "Orla tucked her seashells beside a soft pink coral pillow, and Finn closed his sleepy eyes.",
  "Beneath the shimmering moonlight, Orla and Finn drifted peacefully to sleep with dreams of gentle ocean songs.",
]
},
{
id: "hazel-the-little-tractor-and-the-moonlight-harvest", title: "Hazel the Little Tractor and the Moonlight Harvest", category: "Farm",
description: "A meadow-green tractor and a fluffy cream sheep gather pumpkins for a quiet Moonlight Harvest, share warm treats under the stars, and settle to sleep in the barn.",
keywords: ["hazel", "tractor", "clover", "sheep", "moonlight harvest", "farm", "bedtime", "pumpkins"],
cover: "assets/books/hazel-the-little-tractor-and-the-moonlight-harvest/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/hazel-the-little-tractor-and-the-moonlight-harvest/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "On a peaceful little farm, a friendly green tractor named Hazel rested beside a cozy red barn.",
  "As the sun slipped behind the hills, the farm glowed with warm golden evening light.",
  "Tonight was the Moonlight Harvest, a gentle celebration beneath the twinkling stars.",
  "Hazel rolled slowly toward the pumpkin patch, where round orange pumpkins rested among leafy vines.",
  "Her friend Clover, a fluffy cream-colored sheep, waited beside a little wooden wagon.",
  "“Let’s bring some pumpkins to the barn,” whispered Clover with a happy smile.",
  "Hazel carefully pulled the wagon while Clover walked beside her through the quiet fields.",
  "Fireflies sparkled above the grass, lighting their path like tiny floating lanterns.",
  "At the barn, Hazel and Clover found a long wooden table, but it was only decorated with pumpkins and glowing lanterns.",
  "The farm animals gathered beneath the stars and shared sweet apple slices and warm pumpkin treats.",
  "A gentle breeze rustled the leaves as everyone listened to the soft chirping of crickets.",
  "Clover gave a sleepy yawn, and Hazel's little headlights glowed softly in the moonlight.",
  "“What a lovely harvest night,” whispered Clover, resting beside a golden pile of hay.",
  "Hazel parked beneath the barn's wooden roof while Clover curled up in the warm, soft straw.",
  "And as the moon shone over the sleeping farm, Hazel and Clover dreamed of golden fields and gentle harvest nights.",
]
},
{
id: "milo-the-little-race-car-and-the-starlight-parade", title: "Milo the Little Race Car and the Starlight Parade", category: "Race Cars",
description: "A bright red race car and his lavender friend trade fast laps for a slow Starlight Parade under lanterns and moonlight, then park side by side to sleep.",
keywords: ["milo", "race car", "skye", "starlight parade", "race cars", "bedtime", "lanterns"],
cover: "assets/books/milo-the-little-race-car-and-the-starlight-parade/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/milo-the-little-race-car-and-the-starlight-parade/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "At a cozy little racetrack, a bright red race car named Milo loved zooming around the smooth, winding turns.",
  "One peaceful evening, Milo watched the golden sunset sparkle across the quiet racing track.",
  "The day's races were finished, but tonight the little cars had something special planned.",
  "“It’s time for our Starlight Parade!” announced Milo’s best friend, Skye, a cheerful lavender race car.",
  "Milo and Skye rolled toward the starting line, where tiny golden lanterns glowed along the track.",
  "“Tonight we don’t need to go fast,” whispered Skye. “We can enjoy the beautiful evening together.”",
  "Milo smiled, and the two friends began their slow parade lap beneath the deep blue sky.",
  "They passed colorful racing flags fluttering softly in the warm evening breeze.",
  "As the first stars appeared, Milo and Skye watched their reflections shimmer in a little pond beside the track.",
  "Soon, other friendly race cars joined the parade, their gentle headlights twinkling like tiny stars.",
  "Together, the cars rolled slowly around the final bend while the moon rose above the sleeping hills.",
  "“That was my favorite lap ever,” yawned Milo. “Sometimes going slowly makes everything more beautiful.”",
  "Skye smiled sleepily as they parked side by side beneath the racetrack’s cozy wooden shelter.",
  "The lanterns grew dim, the racing flags became still, and Milo closed his tired little eyes.",
  "Beneath the soft silver moonlight, Milo and Skye drifted peacefully to sleep, dreaming of stars, friendship, and gentle parade laps.",
]
},
{
id: "tavi-the-little-lantern-boat-and-the-moonlit-river", title: "Tavi the Little Lantern Boat and the Moonlit River", category: "Boats",
description: "A teal lantern boat and his lavender friend float a quiet Moonlight Lantern Festival down a sleepy river, then rest beside their cozy boathouse under the moon.",
keywords: ["tavi", "lantern boat", "dottie", "moonlit river", "boats", "bedtime", "lanterns"],
cover: "assets/books/tavi-the-little-lantern-boat-and-the-moonlit-river/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/tavi-the-little-lantern-boat-and-the-moonlit-river/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Along a peaceful little river, a cheerful teal-blue boat named Tavi loved floating past the quiet gardens and willow trees.",
  "One golden evening, Tavi watched the sunset turn the gentle river into a ribbon of sparkling light.",
  "Tonight was the Moonlight Lantern Festival, when little boats carried glowing lanterns along the sleepy river.",
  "Tavi's best friend, a small lavender boat named Dottie, arrived with a warm smile and a tiny golden lantern.",
  "“Shall we carry the lanterns together?” asked Dottie, for the river looked especially beautiful tonight.",
  "Tavi happily agreed, and the two friends set their little lanterns glowing beneath the soft evening sky.",
  "Side by side, Tavi and Dottie drifted slowly downstream together, leaving gentle ripples behind them.",
  "They passed sleepy ducks resting among the reeds while fireflies twinkled above the water.",
  "Beneath an old wooden bridge, the lanterns painted beautiful golden reflections, but the river stayed quiet and calm.",
  "Soon, other little boats joined the festival, each carrying a lantern that glowed like a tiny floating star.",
  "Tavi and Dottie watched the lantern lights shimmer beneath the rising moon as the whole river grew peaceful and still.",
  "“The river looks like a sky full of stars,” whispered Tavi. “I wish this lovely evening could last forever.”",
  "“We can remember it in our dreams,” Dottie replied sleepily as they floated toward their cozy little boathouse.",
  "The two friends settled beside the boathouse, and their golden lanterns dimmed to a soft, sleepy glow.",
  "Beneath the silver moon and twinkling stars, Tavi and Dottie slept peacefully beside the boathouse, dreaming of glowing lanterns and gentle rivers.",
]
},
{
id: "bramble-the-little-book-train-and-the-sleepy-story-town", title: "Bramble the Little Book Train and the Sleepy Story Town", category: "Rail Vehicles",
description: "A plum-purple book train and a honey-yellow railcar deliver bedtime stories to Willowbrook Village, then rest on the tracks with the book wagon still coupled under the stars.",
keywords: ["bramble", "book train", "maple", "sleepy story town", "rail vehicles", "bedtime", "willowbrook"],
cover: "assets/books/bramble-the-little-book-train-and-the-sleepy-story-town/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/bramble-the-little-book-train-and-the-sleepy-story-town/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "In a peaceful valley surrounded by gentle green hills, a little plum-purple train named Bramble loved carrying storybooks to the nearby towns.",
  "Every evening, Bramble waited at the cozy railway station while the golden sunset warmed the tracks and painted the clouds pink.",
  "Tonight was special because Bramble had a little wagon filled with bedtime books for the children of Willowbrook Village.",
  "His friend Maple, a small honey-yellow railcar, arrived carrying a soft blue lantern and a basket of colorful bookmarks.",
  "“Shall we bring everyone their bedtime stories?” asked Maple, for the village would soon be ready for sleep.",
  "Bramble gave a happy little whistle, and the two friends began their gentle journey beneath the fading evening sky.",
  "Together, they rolled slowly past fields of lavender, where sleepy butterflies rested on flowers and the first stars appeared overhead.",
  "Along the winding railway, they passed a quiet pond where the moon shimmered softly between the lily pads.",
  "Soon, the warm little windows of Willowbrook Village appeared beyond the trees, but they glowed like soft golden squares in the twilight.",
  "At the village station, Bramble and Maple delivered the storybooks while sleepy families gathered beneath the soft station lanterns.",
  "The children hugged their new books, and the villagers waved goodnight as Bramble and Maple prepared for their journey home.",
  "“Every story is a little journey,” Bramble whispered as they traveled beneath the silver moon. “Even when we stay cozy in bed.”",
  "“And tonight we helped so many dreams begin,” Maple replied sleepily at the quiet village station.",
  "With the book wagon still coupled behind them, Bramble and Maple settled on the resting tracks while the last lantern glowed softly.",
  "Beneath the quiet stars, the two little railway friends closed their tired eyes and drifted peacefully to sleep, dreaming of storybooks and moonlit tracks.",
]
},
{
id: "saffy-the-little-triceratops-and-the-rainy-evening-song", title: "Saffy the Little Triceratops and the Rainy Evening Song", category: "Dinosaurs",
description: "A peach baby triceratops and a sky-blue baby stegosaurus listen to a gentle rainy evening song in their fern valley, then fall asleep under their favorite tree.",
keywords: ["saffy", "triceratops", "dewey", "stegosaurus", "rainy evening song", "dinosaurs", "bedtime"],
cover: "assets/books/saffy-the-little-triceratops-and-the-rainy-evening-song/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/saffy-the-little-triceratops-and-the-rainy-evening-song/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "In a quiet valley filled with soft green ferns, a little peach-colored triceratops named Saffy loved listening to the sounds of nature.",
  "Every evening, Saffy rested beside a cozy hollow beneath a great old tree, watching the golden sunlight fade behind the distant hills.",
  "One evening, tiny gray clouds floated across the pink sky, and a gentle breeze whispered through the tall prehistoric grasses.",
  "Saffy's best friend, a little sky-blue stegosaurus named Dewey, wandered over and noticed the first sparkling raindrops falling onto the leaves.",
  "“Listen, Dewey,” Saffy whispered. “The rain is making a beautiful little song just for us.”",
  "Soft raindrops tapped against the broad fern leaves, making tiny sounds like gentle fingers playing a wooden drum.",
  "Nearby, little drops fell into a shallow pond, creating round ripples that danced beneath the fading evening light.",
  "Dewey tilted his head and listened as the breeze rustled the treetops, adding a long, sleepy whoosh to the rainy music.",
  "“The whole valley is singing,” Dewey said softly, but the first little stars only peeked between the drifting clouds.",
  "Together, Saffy and Dewey settled beneath the sheltering branches of their favorite tree, watching silvery raindrops sparkle in the moonlight.",
  "The gentle rain grew softer, and the crickets began their quiet evening chirps among the glowing blue flowers.",
  "“I think the clouds are singing a lullaby,” Saffy murmured, resting her little head on a soft bed of moss.",
  "“Then we should listen with our eyes closed,” Dewey replied sleepily, curling his tail beside his friend.",
  "Beneath the warm shelter of the great tree, Saffy and Dewey snuggled into their leafy resting places while the last raindrops whispered outside.",
  "As the moon shone over the peaceful dinosaur valley, the two little friends drifted into a deep, happy sleep.",
]
},
{
id: "lumi-the-little-seaplane-and-the-festival-of-floating-lights", title: "Lumi the Little Seaplane and the Festival of Floating Lights", category: "Airplanes",
description: "A little lavender seaplane and her mint-green friend glide above a lakeside Festival of Floating Lights, then rest side by side in their cozy boathouse under the moon.",
keywords: ["lumi", "seaplane", "fable", "floating lights", "airplanes", "bedtime", "lanterns"],
cover: "assets/books/lumi-the-little-seaplane-and-the-festival-of-floating-lights/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/lumi-the-little-seaplane-and-the-festival-of-floating-lights/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Beside a sparkling blue lake, a little lavender seaplane named Lumi loved gliding across the water.",
  "Every evening, Lumi rested near a cozy wooden dock while the distant mountains turned golden in the setting sun.",
  "One special evening, the lakeside village began preparing for its Festival of Floating Lights with glowing lanterns.",
  "Lumi's friend, a tiny mint-green seaplane named Fable, floated over and whispered that tonight the whole lake would sparkle.",
  "As the sun slipped behind the mountains, Lumi and Fable gently lifted into the evening sky.",
  "Below them, families placed beautiful floating lanterns onto the quiet lake until its surface shimmered with soft light.",
  "“Look, Fable,” Lumi whispered, for the lanterns looked like sleepy stars floating on the water.",
  "The two little seaplanes flew slowly above the festival, watching colorful lights glow between rooftops and willow trees.",
  "A gentle evening breeze carried soft music from the village square, but the tiny bells only chimed as lanterns swayed.",
  "Lumi and Fable circled above the moonlit lake, admiring golden ribbons of lantern light across the still, dark water.",
  "“I wish we could keep this beautiful evening forever,” Lumi murmured, as the first bright stars twinkled above.",
  "“We can remember it in our dreams,” Fable replied sleepily, and together they glided toward their familiar wooden dock.",
  "With two tiny splashes, the friends settled onto the calm lake and drifted slowly home.",
  "Beneath their cozy lakeside boathouse, Lumi and Fable rested side by side as the last lanterns glimmered across the water.",
  "Under the silver moon and quiet stars, Lumi and Fable closed their sleepy eyes and drifted peacefully to sleep.",
]
},
{
id: "juniper-the-little-hedgehog-and-the-moonlit-library", title: "Juniper the Little Hedgehog and the Moonlit Library", category: "Animal Friends",
description: "A little hedgehog and a tiny tawny owl share one last picture book in an oak-tree library, then walk home to sleep under the moon by a hollow beech.",
keywords: ["juniper", "hedgehog", "thistle", "owl", "moonlit library", "animal friends", "bedtime"],
cover: "assets/books/juniper-the-little-hedgehog-and-the-moonlit-library/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/juniper-the-little-hedgehog-and-the-moonlit-library/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "In a quiet woodland, a little hedgehog named Juniper loved the tiny library tucked inside an old oak tree.",
  "Each evening, Juniper followed the mossy path past bluebells and mushrooms to its round, golden window.",
  "Inside, cozy shelves curved around the tree, holding picture books about raindrops, butterflies, and stars.",
  "One dusky evening, Juniper found a little tawny owl named Thistle blinking sleepily beside the book basket.",
  "“Would you like to hear one last story?” Juniper asked, and Thistle nodded with a soft, happy hoot.",
  "They settled onto a round leaf-green cushion while fireflies began to sparkle outside the window.",
  "Juniper opened a picture book about a gentle river that carried fallen leaves beneath the silver moon.",
  "As Juniper read, the oak leaves rustled overhead, but they only sounded like the whispering river in the story.",
  "Thistle gave a tiny yawn and tucked one feathery wing close as the sky outside turned deep violet.",
  "When the story ended, Juniper closed the book quietly and placed it back on its little wooden shelf.",
  "“The stars are waking up,” Juniper whispered, as the friends stepped onto the moonlit mossy path.",
  "Together they walked slowly to the neighboring hollow beech tree, where Thistle's snug nest waited beneath a leafy canopy.",
  "“Good night, little library,” Thistle murmured, while Juniper tucked a soft fallen leaf beside the nest.",
  "Juniper curled into a moss-lined nook at the foot of the same beech tree, close enough to hear Thistle's peaceful breathing.",
  "Under the kind silver moon, Juniper and Thistle closed their eyes and slept soundly, dreaming of quiet books and whispering trees.",
]
},
{
id: "mica-the-moon-rover-and-the-sleepy-star-trail", title: "Mica the Moon Rover and the Sleepy Star Trail", category: "Space",
description: "A little yellow moon rover and a smaller coral friend follow a sparkling crystal trail to a quiet overlook, then roll home to sleep under a stone arch.",
keywords: ["mica", "moon rover", "tillo", "sleepy star trail", "space", "bedtime", "crystals"],
cover: "assets/books/mica-the-moon-rover-and-the-sleepy-star-trail/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/mica-the-moon-rover-and-the-sleepy-star-trail/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "On the quiet silver moon, a little rover named Mica woke beneath a sky sprinkled with stars.",
  "Mica rolled past a row of round craters, making tiny, tidy tracks in the powdery dust.",
  "Beside a smooth blue-gray stone, Mica noticed a trail of sparkling moon crystals.",
  "A smaller rover named Tillo rolled over to look, and the two friends shared a delighted smile.",
  "Together they followed the crystal trail between three gentle hills that looked like sleeping pillows.",
  "Mica paused beside a shallow crater where starlight shimmered on the pale, glassy ground.",
  "Tillo spotted a little cluster of crystals shaped like a flower, but they only admired it without touching.",
  "The friends climbed a low, rounded ridge, their wheel tracks curling neatly behind them.",
  "At the top, they found a wide, quiet overlook with Earth glowing like a blue marble far away.",
  "From that same overlook, Mica and Tillo watched Earth shine while the stars twinkled softly above.",
  "A peaceful hush settled over the ridge, and Tillo gave a small, sleepy yawn.",
  "The friends turned toward their cozy moon nook, following their own familiar tracks home.",
  "Back beneath the curved stone arch, Mica parked beside Tillo on their two soft resting pads.",
  "With the crystal trail glimmering beyond the arch, the little rovers let their eyelids grow heavy.",
  "Under the still, starry sky, Mica and Tillo closed their eyes and drifted peacefully to sleep side by side.",
]
},
{
id: "corin-the-little-seahorse-and-the-evening-reef-song", title: "Corin the Little Seahorse and the Evening Reef Song", category: "Ocean Animals",
description: "A little apricot seahorse and a tiny silver fish listen to the gentle evening song of their coral reef, then settle to sleep in their cozy reef nook.",
keywords: ["corin", "seahorse", "ebi", "evening reef song", "ocean animals", "bedtime", "coral"],
cover: "assets/books/corin-the-little-seahorse-and-the-evening-reef-song/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/corin-the-little-seahorse-and-the-evening-reef-song/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "As the evening ocean turned golden, Corin the little seahorse swayed beside his favorite coral garden.",
  "He listened to the bubbles rising through the sea grass, making a soft plip-plip-plip.",
  "A gentle current brushed the coral branches, and Corin heard a whispery shhh.",
  "His friend Ebi, a tiny silver fish, swam over and asked what made Corin smile.",
  "“The reef is singing,” Corin said, and together they listened to the bubbly, swishy tune.",
  "They floated past three round sea anemones whose waving tips moved to the music.",
  "Near a smooth shell-shaped stone, little pebbles clicked softly as the water rolled by.",
  "Ebi flicked her tail in time, but Corin only twirled once in a slow, happy circle.",
  "Above the reef, the last warm sunlight faded into a calm lavender-blue glow.",
  "From a quiet sandy clearing, they listened as the bubbles, coral, and pebbles made one sleepy song.",
  "Ebi gave a tiny yawn, and Corin felt his own eyes growing wonderfully heavy.",
  "Side by side, they followed the familiar sea-grass path back to Corin's coral nook.",
  "Beside the nook, Ebi nestled into her small fan-shaped sea-grass bed while Corin curled his tail around a soft coral stem.",
  "In the deep-blue hush, the reef kept humming its gentle lullaby as both friends closed their eyes.",
  "Beneath the quiet moonlit water, Corin and Ebi drifted peacefully to sleep, tucked close together in their cozy reef home.",
]
},
{
id: "penny-the-little-lamb-and-the-sleepy-harvest-lights", title: "Penny the Little Lamb and the Sleepy Harvest Lights", category: "Farm",
description: "A little ivory lamb and her piglet friend tidy a tiny harvest festival by the red barn, watch the sleepy lanterns glow, and settle into cozy straw nests for the night.",
keywords: ["penny", "lamb", "gus", "piglet", "harvest lights", "farm", "bedtime", "barn", "lanterns"],
cover: "assets/books/penny-the-little-lamb-and-the-sleepy-harvest-lights/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/penny-the-little-lamb-and-the-sleepy-harvest-lights/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "As the evening sun warmed the farm, Penny the little lamb peeked at the tiny harvest festival beside the red barn.",
  "She admired the round pumpkins, neat hay bales, and paper lanterns waiting beneath the barn's wide roof.",
  "Penny gently straightened a crooked gingham blanket, making a cozy place where friends could sit.",
  "Her friend Gus the piglet trotted over with a small basket of shiny red apples.",
  "Together, they set the apples beside the pumpkins and stepped back to admire their cheerful little festival.",
  "When the first lanterns glowed, Penny and Gus shared an apple slice on the soft gingham blanket.",
  "A light evening breeze swayed the lanterns, and the two friends watched their warm colors dance across the hay.",
  "Gus gave a happy little wiggle, but Penny showed him the biggest pumpkin, round as a sleepy moon.",
  "Above the barn, the sky turned lavender, and the last visitors wandered home along the garden path.",
  "Penny and Gus carried the little apple basket inside while the lanterns shone softly by the barn door.",
  "Gus yawned a wide piglet yawn, and Penny smiled because her own eyes were growing heavy.",
  "Side by side, they padded into the barn's snug sleeping corner, where fresh straw waited beneath a small window.",
  "Penny curled into her cream-colored straw nest, and Gus nestled into his smaller straw nest right beside her.",
  "Moonlight slipped through the window as the friends tucked in close together and closed their eyes.",
  "With the festival lights twinkling faintly outside, Penny and Gus drifted peacefully to sleep in their warm, quiet barn.",
]
},
{
id: "theo-the-little-mountain-train-and-the-sleepy-snowfall", title: "Theo the Little Mountain Train and the Sleepy Snowfall", category: "Rail Vehicles",
description: "A little teal mountain train and his mountain-goat friend carry a tiny music box up to a snowy hilltop chalet, then settle into a quiet valley sleep beneath soft snowfall.",
keywords: ["theo", "mountain train", "maren", "goat", "snowfall", "rail vehicles", "bedtime", "chalet", "music box"],
cover: "assets/books/theo-the-little-mountain-train-and-the-sleepy-snowfall/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/theo-the-little-mountain-train-and-the-sleepy-snowfall/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Theo the little mountain train puffed happily through the pine-covered valley as the afternoon sun gilded the tracks.",
  "Tonight, Theo would carry a tiny music box to the hilltop chalet for its cozy evening gathering.",
  "His friend Maren, a small mountain goat, waited by the station with the music box tucked in a soft blue cloth.",
  "Theo stopped beside Maren, and together they settled the little music box safely into his open wagon.",
  "With a cheerful toot, Theo rolled past snowy fir trees while Maren rode snugly in the wagon beside the box.",
  "Little flakes drifted down as the mountain path curved gently between glowing cabin windows.",
  "Maren listened to the hush of the snow, and Theo slowed his wheels to enjoy the peaceful evening.",
  "At the hilltop chalet, warm golden lanterns shone, but Maren still carried the music box onto the sheltered porch.",
  "The music box played a soft tinkling tune, and Theo listened from the track while the first stars appeared.",
  "When the tune ended, Maren wrapped the music box again, and together the friends watched the snow settle over the rooftops.",
  "Theo and Maren traveled slowly home beneath the lavender sky, with the music box snug in the wagon.",
  "At the little valley station, Theo parked beside the wooden shed while Maren lifted the music box onto a dry shelf.",
  "Maren curled into her straw-lined nook inside the shed, and Theo rested on his familiar siding just outside.",
  "Moonlight silvered the snow as Maren closed her eyes and Theo's little headlamp dimmed to a gentle glow.",
  "Beneath the quiet stars, Theo and Maren drifted peacefully to sleep while soft snow tucked their mountain home into silence.",
]
},
{
id: "nori-the-little-helicopter-and-the-moonlight-mail", title: "Nori the Little Helicopter and the Moonlight Mail", category: "Airplanes",
description: "A little turquoise helicopter and her lavender glider friend deliver moonlight postcards across a peaceful valley, then settle to sleep at their hilltop post office under the moon.",
keywords: ["nori", "helicopter", "sora", "glider", "moonlight mail", "postcards", "airplanes", "bedtime", "valley"],
cover: "assets/books/nori-the-little-helicopter-and-the-moonlight-mail/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/nori-the-little-helicopter-and-the-moonlight-mail/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "In a peaceful valley surrounded by gentle green hills, a little turquoise helicopter named Nori loved flying through the soft evening sky.",
  "Every evening, Nori rested on a small hilltop helipad beside a cheerful little post office with a bright orange roof.",
  "One golden evening, Nori wore her cream mail pouch and noticed a little basket of moonlight postcards waiting beside the post office door.",
  "Her friend Sora, a tiny lavender delivery glider, said the postcards were for friends across the valley.",
  "Together they carefully tucked the little postcards into Nori's snug delivery pouch.",
  "The two friends lifted into the evening sky, floating past sleepy clouds that glowed pink and gold.",
  "Their first stop was a little farmhouse, where a warm window glimmered among rows of lavender flowers.",
  "Nori gently placed one moonlight postcard into the farmhouse mailbox, but Sora still circled slowly through the quiet air.",
  "Farther along the valley, a soft evening breeze carried the friends above a silver stream where tiny fireflies twinkled.",
  "At a cozy cottage beside the stream, Sora guided Nori toward another little mailbox glowing beneath a golden porch lantern.",
  "With the last postcard delivered, Nori looked up and saw the first bright stars sparkling above the peaceful valley.",
  "The whole valley was getting ready for sleep as they began their gentle journey home together beneath the rising moon.",
  "A cool nighttime breeze brushed Nori's rotor, and Sora gave a sleepy little yawn as the familiar orange roof came into view.",
  "Back at the hilltop, Nori settled onto the cozy helipad while Sora rested in a little sheltered glider nook beside the post office.",
  "Beneath the silver moon and a sky full of gentle stars, Nori and Sora closed their sleepy eyes and drifted peacefully to sleep.",
]
},
{
id: "aster-the-little-fox-and-the-whispering-weather-festival", title: "Aster the Little Fox and the Whispering Weather Festival", category: "Animal Friends",
description: "A little russet fox and a cream bunny share the Whispering Weather Festival under an old willow tree, add a tiny silver bell to the soft misty evening music, and curl up to sleep in a cozy hollow.",
keywords: ["aster", "fox", "wren", "bunny", "whispering weather festival", "willow", "animal friends", "bedtime", "misty"],
cover: "assets/books/aster-the-little-fox-and-the-whispering-weather-festival/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/aster-the-little-fox-and-the-whispering-weather-festival/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "In a peaceful woodland valley, a little fox named Aster loved listening to the gentle sounds of the evening.",
  "Every autumn, the woodland animals gathered beneath the old willow tree for the Whispering Weather Festival.",
  "This evening, Aster carried a tiny silver bell, hoping to add its sweet sound to the festival's sleepy music.",
  "Beside the willow tree, Aster met a little cream-colored bunny named Wren, who was arranging smooth pebbles beside a shallow stream.",
  "Listen to the water, Wren whispered, saying it sounded like someone humming a very quiet song.",
  "A soft breeze drifted through the willow branches, making the wooden chimes sing a gentle, tinkling melody.",
  "Aster lifted the silver bell and gave it one tiny shake, adding a bright little note to the evening music.",
  "Soon, the first misty drops arrived, but they only tapped softly on broad leaves and made tiny circles in the stream.",
  "The misty air has joined our festival, Aster said. Wren smiled as the wind, water, and bell made music together.",
  "As the mist faded away, the clouds slowly opened, revealing a beautiful silver moon above the peaceful valley.",
  "Tiny fireflies floated above the meadow, blinking like little golden lanterns dancing to the last notes of the festival.",
  "I think the weather is getting sleepy, Wren whispered, watching the last willow leaves settle into stillness.",
  "Aster gently hung the silver bell on a low willow branch, where it could rest until the next Whispering Weather Festival.",
  "The two little friends curled together in a cozy hollow beneath the willow roots, wrapped in the warmth of fallen autumn leaves.",
  "Beneath the moon and the quiet stars, Aster and Wren drifted into happy dreams, while the whole woodland rested in peaceful silence.",
]
},
{
id: "toby-the-little-tugboat-and-the-sunset-island-lullaby", title: "Toby the Little Tugboat and the Sunset Island Lullaby", category: "Boats",
description: "A little teal tugboat and a peach-sailed friend carry muffins and a tiny music-box lullaby to Sunset Island, then settle into a quiet cove to sleep under the moon.",
keywords: ["toby", "tugboat", "shelly", "sailboat", "sunset island", "lullaby", "boats", "bedtime", "music box"],
cover: "assets/books/toby-the-little-tugboat-and-the-sunset-island-lullaby/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/toby-the-little-tugboat-and-the-sunset-island-lullaby/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "In a peaceful seaside harbor lived Toby, a little tugboat who loved the gentle sounds of the ocean.",
  "Every evening, Toby listened to the waves swish, the seabirds hum, and the harbor bells softly chime.",
  "One lovely afternoon, Toby filled his little deck with sweet berry muffins and a tiny wooden music box.",
  "Tonight, I'll bring a bedtime song to Sunset Island, Toby said with a cheerful little toot.",
  "Along the way, Toby met Shelly, a little sailboat with a beautiful peach-colored sail.",
  "May I come too, Shelly asked, saying she knew a song as gentle as the evening breeze.",
  "Together they sailed past sleepy seabirds resting on smooth rocks, listening to the waves whisper good evening.",
  "As the sky turned pink and lavender, Toby's music box shared a delicate melody that floated over the water.",
  "Shelly hummed along, but even the little waves seemed to sway softly with their song.",
  "At last, Sunset Island appeared, with cozy cottages nestled between flowering bushes and swaying palm trees.",
  "Toby shared the berry muffins with the island's little animals while Shelly sang her sweetest evening tune.",
  "The island grew quiet as the music box played its final tinkling notes beneath the first sparkling stars.",
  "The loveliest songs are the ones we share, Toby whispered, and Shelly gave a happy, sleepy smile.",
  "Toby and Shelly settled into the sheltered island cove, where the water was as smooth as a soft blue blanket.",
  "Beneath the silver moon, the two little boats closed their eyes and drifted into sweet dreams of music, muffins, and gentle seas.",
]
},
{
id: "remy-and-junies-golden-autumn-drive", title: "Remy and Junie's Golden Autumn Drive", category: "Race Cars",
description: "Two little countryside rally cars take a gentle golden autumn drive past sheep, a stone bridge, and a honey-colored sunset, then roll home to dream in their cozy garage.",
keywords: ["remy", "junie", "rally cars", "golden autumn", "countryside", "race cars", "bedtime", "bridge", "leaves"],
cover: "assets/books/remy-and-junies-golden-autumn-drive/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/remy-and-junies-golden-autumn-drive/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "In a quiet countryside valley, two little rally cars named Remy and Junie loved taking gentle evening drives together.",
  "One lovely afternoon, the sky turned warm and golden, and Remy asked if they should follow the autumn road.",
  "Yes please, said Junie, but let's go slowly so we can see everything.",
  "Crunch, crunch, crunch went the fallen leaves beneath their little tires.",
  "A tiny red leaf floated down and landed right on Remy's rounded roof.",
  "You have an autumn hat, giggled Junie, and Remy gave a happy little beep.",
  "They passed a wooden fence where sleepy sheep rested in the soft afternoon grass.",
  "Farther along, a little stream whispered shhh as it slipped beneath an old stone bridge.",
  "The friends stopped on the bridge together and watched the golden leaves sail slowly downstream.",
  "Goodbye, little leaf, said Remy softly, as the breeze carried it toward the water.",
  "Beyond the bridge, they found a grassy hill where the whole valley shimmered beneath the setting sun.",
  "Everything looks like honey, whispered Junie, and Remy smiled at the glowing countryside.",
  "As the sky turned lavender, the two friends followed the familiar road toward home.",
  "Their little tires rolled into the garage, where two cozy parking spots waited beneath a warm yellow lamp.",
  "Goodnight, Junie, whispered Remy. Goodnight, Remy, she replied. And the little cars dreamed of golden leaves and peaceful roads.",
]
},
{
id: "tiko-the-tiny-satellite-and-the-sleepy-planet-song", title: "Tiko the Tiny Satellite and the Sleepy Planet Song", category: "Space",
description: "A tiny pearl-white satellite hums a gentle bedtime song for peach planet Boba and mint-green planet Momo, then settles to sleep beside a quiet lavender world.",
keywords: ["tiko", "satellite", "boba", "momo", "planet song", "space", "bedtime", "stars", "orbit"],
cover: "assets/books/tiko-the-tiny-satellite-and-the-sleepy-planet-song/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/tiko-the-tiny-satellite-and-the-sleepy-planet-song/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Far above the clouds, a tiny satellite named Tiko floated through the quiet, sparkling evening sky.",
  "Every evening, Tiko watched the planets settle down as the stars began to twinkle.",
  "Tonight, Tiko had a special idea. He would make a bedtime song for the whole little sky.",
  "He hummed his first gentle note for the little stars to glow slow.",
  "A round peach-colored planet named Boba heard the song and gave a happy, sleepy smile.",
  "That sounds lovely, whispered Boba, but could you sing a little more.",
  "Tiko hummed a softer tune as the planets glided round with cozy stars on every side.",
  "Soon, a little mint-green planet named Momo rolled gently into view.",
  "Your song feels like a warm blanket, Momo whispered, slowly blinking.",
  "Tiko made his smallest, sweetest hum so the little planets could drift together toward sleep.",
  "Boba closed both eyes, and Momo tucked into the quiet curve of her glowing ring.",
  "Even the smallest stars seemed to twinkle more slowly, listening to Tiko's sleepy song.",
  "Goodnight, Boba, Momo, and every little star, Tiko whispered.",
  "Tiko found his favorite quiet spot beside the lavender planet and folded his little solar wings close.",
  "And as the whole little sky rested, Tiko hummed one last tiny note, then drifted to sleep among the stars.",
]
},
{
id: "hattie-the-little-barn-owl-and-the-moonlight-hayride", title: "Hattie the Little Barn Owl and the Moonlight Hayride", category: "Farm",
description: "A little barn owl and her calf friend take a gentle moonlight hayride past sunflowers and fireflies, then curl up to sleep in soft hay beside the red barn.",
keywords: ["hattie", "barn owl", "biscuit", "calf", "hayride", "moonlight", "farm", "bedtime", "barn"],
cover: "assets/books/hattie-the-little-barn-owl-and-the-moonlight-hayride/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/hattie-the-little-barn-owl-and-the-moonlight-hayride/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "On a cozy little farm, Hattie the barn owl watched the golden evening sun sink behind the hayfields.",
  "Her friend Biscuit the calf came trotting over, his tiny bell making a gentle ting-ting.",
  "Would you like to ride through the sleepy fields, asked Biscuit, pointing to a wagon filled with soft hay.",
  "Farmer's little blue tractor began to roll, carrying the two friends into the lavender evening.",
  "The wagon rocked gently, and the dry hay whispered swish, swish beneath their feet.",
  "Along the fence, sleepy sunflowers bowed their heavy heads toward the earth.",
  "Even the flowers are getting ready for bed, whispered Hattie, but she still folded her little wings.",
  "A family of fireflies blinked softly above the grass, like tiny lanterns saying goodnight.",
  "Biscuit counted little stars one by one, then forgot the numbers with a great big yawn.",
  "Hattie gave a quiet hoo-hoo, and Biscuit answered with the softest little moo.",
  "Their little sounds drifted across the quiet farm, mixing with the rustle of the evening breeze.",
  "Soon the red barn appeared ahead, its windows glowing like two warm golden stars.",
  "The tractor stopped beside the barn, and Biscuit curled into a soft nest of hay.",
  "Hattie tucked her wings around herself and whispered goodnight to Biscuit and the little farm.",
  "And beneath the twinkling stars, the little owl and the sleepy calf dreamed together of another gentle ride.",
]
},
{
id: "coby-the-little-trolley-and-the-city-of-sleepy-lights", title: "Coby the Little Trolley and the City of Sleepy Lights", category: "Rail Vehicles",
description: "A little teal trolley carries rabbit Marlo, hedgehog Cleo, and raccoon Otis home through a city of sleepy lights, then rests in his shed under the moon.",
keywords: ["coby", "trolley", "marlo", "cleo", "otis", "sleepy lights", "rail vehicles", "bedtime", "city"],
cover: "assets/books/coby-the-little-trolley-and-the-city-of-sleepy-lights/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/coby-the-little-trolley-and-the-city-of-sleepy-lights/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "When the evening sky turned peach and purple, Coby the little trolley rolled out for his very last trip of the day.",
  "All aboard for the sleepy ride home, Coby chimed, ringing his little golden bell.",
  "Marlo carried a tiny green blanket, Cleo hugged a round yellow pillow, and Otis held his favorite little blue book.",
  "Clickety-clack, clickety-clack, Coby followed the shining rails past the bakery with its golden windows.",
  "The city lamps blinked on one by one, like little stars waking up along the sidewalks.",
  "Marlo gave a great big yawn, but he still whispered that the lights looked like sleepy fireflies.",
  "At the little bridge, Coby slowed down so everyone could see the moon making silver ribbons on the water.",
  "Cleo watched the moonlit water and whispered that the river looked like it was wearing a bedtime blanket.",
  "Around the next corner, Otis spotted little windows glowing high above the quiet street.",
  "Those are our windows, Otis whispered, and together their homes are waiting for them.",
  "First Marlo hopped down, wrapping his soft green blanket around his shoulders like a cozy little cape.",
  "Next Cleo tiptoed home, holding her yellow pillow close and giving Coby a tiny sleepy wave.",
  "Last came Otis, who whispered good night and thank you for the prettiest ride through the lights.",
  "Coby rang his bell just once, very softly, and rolled back alone through the peaceful, sleeping city.",
  "With his headlamp glowing low and the moon shining above, Coby closed his eyes and dreamed of tomorrow's lovely little ride.",
]
},
{
id: "berri-the-little-whale-and-the-dancing-northern-sky", title: "Berri the Little Whale and the Dancing Northern Sky", category: "Ocean Animals",
description: "A little blue whale and her baby harp seal friend Sable follow a gentle tide to watch the northern lights dance, then drift peacefully to sleep in their cozy bay.",
keywords: ["berri", "whale", "sable", "seal", "northern lights", "aurora", "ocean animals", "bedtime", "arctic"],
cover: "assets/books/berri-the-little-whale-and-the-dancing-northern-sky/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/berri-the-little-whale-and-the-dancing-northern-sky/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Far in the northern ocean lived Berri, a little blue whale who loved watching the evening sky.",
  "One evening, Berri saw a soft green shimmer above the snowy hills and wondered what it was.",
  "Those are the northern lights, said her friend Sable. They dance when the sky grows dark.",
  "I would love to see them dance, whispered Berri, but Sable said to follow the gentle tide.",
  "The tide carried them past a little island wearing a fluffy hat of snow.",
  "They passed sleepy ice floes that drifted like pillows across the sea.",
  "Berri made one tiny fountain with her blowhole, and the soft mist floated into the chilly air.",
  "Look how the water holds the stars, said Sable. Berri peeked down and saw a thousand tiny sparkles.",
  "The tide slowed beside a quiet, moonlit cove, and Sable said it was a lovely place to watch.",
  "First, a ribbon of green stretched across the sky. Then another curled gently beside it.",
  "Soon, soft pink and violet joined the green, sweeping slowly from one end of the sky to the other.",
  "They're beautiful, whispered Berri, and Sable smiled that they did not need to hurry.",
  "They watched until the colors grew softer and the stars seemed brighter than ever together.",
  "The tide carried them gently beneath the quiet stars.",
  "Back in their cozy bay, Berri closed her eyes and drifted to sleep as the northern sky danced in her dreams.",
]
},
{
id: "puddle-the-little-balloon-and-the-sleepy-kite", title: "Puddle the Little Balloon and the Sleepy Kite", category: "Airplanes",
description: "A little butter-yellow hot-air balloon helps a sleepy peach kite float home to a cozy willow tree, then settles on the meadow grass under the stars.",
keywords: ["puddle", "balloon", "zuzu", "kite", "willow", "meadow", "airplanes", "bedtime", "float"],
cover: "assets/books/puddle-the-little-balloon-and-the-sleepy-kite/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/puddle-the-little-balloon-and-the-sleepy-kite/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "In a meadow where the hills rolled softly, Puddle the little hot-air balloon loved floating on the warm breeze.",
  "One afternoon, Puddle spotted a little kite dancing all alone above the tall grass.",
  "Hello, called Puddle. I'm Zuzu, whispered the kite, and I've had a lovely fly, but now I'm getting sleepy.",
  "Would you like to float home with me, asked Puddle. Zuzu gave a happy little flutter.",
  "Up they went, past the swaying grass and the fluffy tops of the meadow trees.",
  "A soft breeze nudged them toward a hill where the wildflowers nodded good evening.",
  "The wind feels like a soft blanket, murmured Zuzu, and Puddle agreed.",
  "They floated past a cloud shaped like a sleepy sheep, all round and fluffy.",
  "As the sun slipped behind the hills, Zuzu pointed her ribbon tail toward a little willow tree.",
  "That's my resting tree, whispered Zuzu. Its branches make the coziest place to dream.",
  "Puddle floated very close, and Zuzu slipped gently into the willow's welcoming branches.",
  "Thank you for the lovely ride, sighed Zuzu, and together they whispered sweet dreams.",
  "Puddle drifted back across the meadow while the flowers folded their petals for the night.",
  "With one last little whoosh, Puddle settled onto the grass and let the evening breeze grow still.",
  "Under the twinkling stars, Puddle closed sleepy eyes, and across the meadow, Zuzu dreamed of one more gentle ride. Goodnight, little balloon.",
]
},
{
id: "kumo-the-little-panda-and-the-whispering-bamboo", title: "Kumo the Little Panda and the Whispering Bamboo", category: "Animal Friends",
description: "A little panda and his tiny red panda friend listen to the whispering bamboo, a soft stream, and sleepy forest sounds, then curl up in their cozy hollow for the night.",
keywords: ["kumo", "panda", "bix", "red panda", "bamboo", "animal friends", "bedtime", "forest", "hollow"],
cover: "assets/books/kumo-the-little-panda-and-the-whispering-bamboo/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/kumo-the-little-panda-and-the-whispering-bamboo/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Deep in a peaceful bamboo forest lived Kumo, a little panda who loved the soft sounds of evening, with his friend Bix nearby.",
  "Every evening, Kumo's friend Bix, a tiny red panda, came to watch the forest settle down.",
  "The forest sounds different at bedtime, whispered Bix. Would you like to listen.",
  "Whoooosh, whispered the bamboo leaves as the evening breeze slipped between their tall green stalks.",
  "That sounds like the forest taking a big, sleepy breath, said Kumo.",
  "Plip, plop, went tiny drops of water falling from a leaf into the little forest stream.",
  "Plip, plop, Kumo repeated softly, but even the water had a bedtime song.",
  "As the sky turned lavender, a little tree frog began to sing a soft ribbit song.",
  "What a lovely little voice, whispered Bix. It makes the whole forest feel cozy.",
  "Then a gentle chirp-chirp floated down from a bamboo branch high above their heads.",
  "So many sleepy sounds, yawned Kumo. I wonder what the quiet sounds like.",
  "The friends closed their eyes and listened very carefully to the peaceful spaces between each little sound.",
  "I hear the breeze, the water, and your breathing, whispered Bix. They all belong together.",
  "Kumo curled into his soft bed of fallen bamboo leaves, feeling warm, safe, and wonderfully sleepy.",
  "And as the whispering bamboo sang its gentle goodnight, Kumo and Bix drifted into the sweetest dreams.",
]
},
{
id: "dapple-the-little-ankylosaurus-and-the-firefly-counting-game", title: "Dapple the Little Ankylosaurus and the Firefly Counting Game", category: "Dinosaurs",
description: "A little ankylosaurus tries to count glowing fireflies in a quiet valley, then sits and watches their soft dance before drifting to sleep under the stars.",
keywords: ["dapple", "ankylosaurus", "fireflies", "counting", "dinosaurs", "bedtime", "valley", "stream"],
cover: "assets/books/dapple-the-little-ankylosaurus-and-the-firefly-counting-game/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/dapple-the-little-ankylosaurus-and-the-firefly-counting-game/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "In a cozy valley of smooth stones and soft grass lived Dapple, a little dinosaur who loved the quiet glow of evening.",
  "Every evening, Dapple watched tiny fireflies wake up among the flowers.",
  "A few little lights blinked above the flowers, and Dapple whispered hello.",
  "More little lights blinked beside the stream, and Dapple giggled at their gentle glow.",
  "Soon more and more golden lights danced in a slow, sleepy circle.",
  "Another soft light joined the gentle dance, and Dapple watched with a happy smile.",
  "More and more little lights twinkled near Dapple's nose on the lovely glowing night.",
  "Dapple tried to count again, but the fireflies kept floating and twirling.",
  "Perhaps, Dapple whispered, little lights don't like standing still.",
  "So Dapple stopped counting and listened to the soft evening sounds.",
  "The stream went trickle-trickle. The grass went swish-swish. The fireflies blinked without a sound.",
  "You can dance as much as you like, Dapple murmured. I'll sit and watch instead.",
  "The little lights floated higher together, as if carrying sleepy wishes toward the stars.",
  "Dapple gave one enormous yawn and tucked their tiny feet beneath their round tummy.",
  "And beneath the twinkling stars, Dapple dreamed of little golden lights dancing softly through the night.",
]
},
{
id: "merrit-the-little-ferry-and-the-sleepy-lake-crossing", title: "Merrit the Little Ferry and the Sleepy Lake Crossing", category: "Boats",
description: "A little ferry carries three sleepy friends across Silvermist Lake on a slow evening crossing, then rests beneath the silver moon.",
keywords: ["merrit", "ferry", "lake", "boats", "sleepy", "crossing", "rabbit", "hedgehog", "duckling", "bedtime"],
cover: "assets/books/merrit-the-little-ferry-and-the-sleepy-lake-crossing/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/merrit-the-little-ferry-and-the-sleepy-lake-crossing/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "At the edge of Silvermist Lake lived Merrit, a little ferry who loved carrying friends home before bedtime.",
  "One evening, three sleepy friends arrived for Merrit's very last crossing.",
  "All aboard, whispered Merrit. Tonight, we'll take the slow and gentle way.",
  "The rabbit chose a cozy seat, the hedgehog curled beside her, and the duckling tucked in close.",
  "Merrit gave a tiny happy hum, and the lake answered with a soft, sleepy ripple.",
  "Across the lake, the evening mist floated like little blankets over the water.",
  "Look, whispered the duckling. The clouds are getting ready for bed together.",
  "The rabbit yawned a great big yawn, and soon the hedgehog yawned one too.",
  "Merrit slowed his little engine, but it kept a quiet, steady purr.",
  "Above the sleepy lake, the first stars appeared, one by one.",
  "Almost home, murmured Merrit, as the little lights of the far dock came into view.",
  "The duckling leaned against the rabbit, and the hedgehog made one last tiny yawn.",
  "With the gentlest little bump, Merrit settled safely beside the quiet homeward dock.",
  "Goodnight, Merrit, whispered the friends. Thank you for our lovely, sleepy ride.",
  "Merrit closed his sleepy eyes beneath the silver moon, and Silvermist Lake whispered goodnight to the little ferry.",
]
},
{
id: "faro-and-the-moonlit-gate-flags", title: "Faro and the Moonlit Gate Flags", category: "Airport Vehicles",
description: "A little marigold follow-me car and his seafoam baggage-tug friend gather colorful gate flags across a quiet evening airport, then rest beneath the moonlit control tower.",
keywords: ["faro", "brio", "airport", "follow-me", "baggage tug", "gate flags", "willowwing", "bedtime"],
cover: "assets/books/faro-and-the-moonlit-gate-flags/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/faro-and-the-moonlit-gate-flags/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Evening settled softly over Willowwing Airport as Faro began his last quiet round.",
  "Brio rolled beside him, carrying a neat bundle of colorful gate flags.",
  "A playful breeze suddenly lifted the flags and sent them fluttering across the apron.",
  "We can gather them slowly, said Faro. One gate at a time.",
  "A coral flag rested beside a quiet luggage cart, and Faro found it first.",
  "Brio spotted the yellow flag tucked safely beside a painted curb.",
  "Farther along, a navy flag with a soft moon danced against the fence without blowing away.",
  "Faro followed the glowing taxiway lights and found the lavender flag near a quiet gate.",
  "A mint flag was still missing, so they listened to the soft evening breeze.",
  "A tiny flutter came from beneath a bench, and there was the last mint flag.",
  "Faro and Brio carried every flag back to the quiet gate lane.",
  "Together they arranged the colors in a cheerful row beneath the warm terminal lights.",
  "The final airplane rolled gently to its resting place while the little flags waved goodnight.",
  "Brio parked his empty tug, and Faro rested nearby with his amber roof light still glowing.",
  "Under the moonlit control tower, Faro grew calm and whispered goodnight to Willowwing Airport.",
]
},
{
id: "rivens-starlight-picnic-run", title: "Riven's Starlight Picnic Run", category: "Pick-Up Trucks",
description: "A little dusty-turquoise pick-up and his tiny field-mouse friend settle a breezy hilltop picnic, watch soft shooting stars, then rest above nearby farmhouse lights.",
keywords: ["riven", "tansy", "pickup", "pick-up", "picnic", "starlight", "meadow", "shooting star", "bedtime"],
cover: "assets/books/rivens-starlight-picnic-run/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/rivens-starlight-picnic-run/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "One evening, Riven climbed the gentle hill with a picnic blanket tucked safely in his truck bed.",
  "At the hilltop, Riven had already parked, and Tansy waved from the blanket spread beside a tiny telescope.",
  "Just then, an evening breeze lifted one corner of the blanket high into the air.",
  "Riven tried another spot, but the playful breeze followed them across the meadow.",
  "Tansy noticed four smooth stones resting beside the wildflowers.",
  "They placed one smooth stone on each corner, and the blanket finally stayed still.",
  "The warm thermos stayed cozy in Riven's truck bed while Tansy turned toward the first star.",
  "One by one, more stars appeared above the purple hills, and a soft shooting star slipped by.",
  "Tansy pointed to a bright star sparkling high above the meadow.",
  "Then a slow silver shooting star slipped quietly over the meadow.",
  "Riven and Tansy made one gentle wish as another soft shooting star drifted overhead.",
  "The warm picnic grew quiet and still beneath the glowing moon.",
  "Together they returned the smooth stones beside the flowers in the warm sunset-gold light.",
  "Tansy curled into a cozy grass nest while Riven parked nearby beneath the stars.",
  "Riven's headlights grew sleepy as he whispered goodnight to the starlight meadow and the nearby farmhouses.",
]
},
{
id: "sedge-and-the-firefly-watering-round", title: "Sedge and the Firefly Watering Round", category: "Farm Vehicles",
description: "A little sage-green watering truck softens his mist for thirsty herb rows, leaves a dry path for glowing fireflies, then rests beside the old red barn.",
keywords: ["sedge", "lark", "watering", "fireflies", "farm", "herbs", "barn", "mist", "bedtime"],
cover: "assets/books/sedge-and-the-firefly-watering-round/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/sedge-and-the-firefly-watering-round/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Sedge rolled past the old red barn as the warm afternoon began to cool.",
  "The young herb rows looked thirsty after a long sunny day.",
  "Sedge opened his gentle misting bar, but his first spray was much too wide.",
  "Soft and slow, chirped Lark from the fence. The tiny leaves only need a little.",
  "Sedge turned the mist down until it floated as lightly as evening fog.",
  "The lavender leaves sparkled with tiny drops instead of bending under the water.",
  "Next he misted the other thirsty rows, moving slowly from plant to plant.",
  "Sedge left a dry path between the rows for the nighttime visitors.",
  "As twilight turned violet, a soft firefly blinked beside the lavender.",
  "Soon more and more gentle lights twinkled along the dry path Sedge had left.",
  "Lark swooped quietly overhead while Sedge watched the fireflies drift between the rows.",
  "The watered leaves smelled fresh, and the little plants stood calm and bright together.",
  "Sedge closed his misting bar and parked beside the old barn.",
  "The fireflies made a tiny glowing trail past his wheels and into the meadow.",
  "Sedge smiled beneath the moon and whispered goodnight to the little garden. Drink slowly and grow.",
]
},
{
id: "kestrel-and-the-quiet-moonshade-survey", title: "Kestrel and the Quiet Moonshade Survey", category: "Space Vehicles",
description: "A little midnight-blue lunar survey buggy and his tiny marker-cart friend place glowing markers along cool moonshadows, then rest calmly beneath the stars.",
keywords: ["kestrel", "ivo", "lunar", "moon", "survey", "markers", "space vehicles", "observatory", "bedtime"],
cover: "assets/books/kestrel-and-the-quiet-moonshade-survey/cover.webp", pages: Array.from({length:15},(_,i)=>`assets/books/kestrel-and-the-quiet-moonshade-survey/page-${String(i+1).padStart(2,'0')}.webp`),
narration: [
  "Kestrel rolled out from the observatory as the lunar valley grew quiet.",
  "Ivo followed with glowing markers tucked neatly in his little tray.",
  "Their evening job was to find the coolest moonshadows along the observatory trail.",
  "Kestrel paused beside a tall ridge where one long shadow stretched across the dust.",
  "His tiny sensor blinked softly. Cool and calm, said Kestrel. This is a good spot.",
  "Ivo placed the first glowing marker beside the shadow, where moonlight could still touch it.",
  "They found another cool patch beside a round crater and another beneath a low stone arch.",
  "Soon a few little glowing markers shimmered behind them like quiet silver breadcrumbs.",
  "Farther ahead, the trail crossed a wide open plain, but almost no shadow waited there.",
  "Kestrel climbed a gentle rise and spotted a small ridge casting a soft crescent shade.",
  "Ivo set down more glowing markers while Earth glowed blue above the horizon.",
  "The final cool shadow waited beside the observatory's old moon rock garden.",
  "Together the glowing markers formed a peaceful path through the lunar valley.",
  "Kestrel and Ivo followed the soft glows home as the observatory windows grew warm and golden.",
  "They parked calmly beneath the stars, and Kestrel whispered goodnight to the quiet moonshadows.",
]
},
{
  "id": "tundra-the-snowcat-grooms-the-starry-slope",
  "title": "Tundra the Snowcat Grooms the Starry Slope",
  "category": "Snow Vehicles",
  "description": "Tundra and Larkin share a gentle evening. Goodnight, starry slope, whispered Tundra, as the mountain settled into sleep.",
  "keywords": [
    "tundra",
    "snowcat",
    "snow",
    "groomer",
    "larkin",
    "hare",
    "snow vehicles",
    "bedtime"
  ],
  "cover": "assets/books/tundra-the-snowcat-grooms-the-starry-slope/cover.webp",
  "pages": [
    "assets/books/tundra-the-snowcat-grooms-the-starry-slope/page-01.webp",
    "assets/books/tundra-the-snowcat-grooms-the-starry-slope/page-02.webp",
    "assets/books/tundra-the-snowcat-grooms-the-starry-slope/page-03.webp",
    "assets/books/tundra-the-snowcat-grooms-the-starry-slope/page-04.webp",
    "assets/books/tundra-the-snowcat-grooms-the-starry-slope/page-05.webp",
    "assets/books/tundra-the-snowcat-grooms-the-starry-slope/page-06.webp",
    "assets/books/tundra-the-snowcat-grooms-the-starry-slope/page-07.webp",
    "assets/books/tundra-the-snowcat-grooms-the-starry-slope/page-08.webp",
    "assets/books/tundra-the-snowcat-grooms-the-starry-slope/page-09.webp",
    "assets/books/tundra-the-snowcat-grooms-the-starry-slope/page-10.webp",
    "assets/books/tundra-the-snowcat-grooms-the-starry-slope/page-11.webp",
    "assets/books/tundra-the-snowcat-grooms-the-starry-slope/page-12.webp",
    "assets/books/tundra-the-snowcat-grooms-the-starry-slope/page-13.webp",
    "assets/books/tundra-the-snowcat-grooms-the-starry-slope/page-14.webp",
    "assets/books/tundra-the-snowcat-grooms-the-starry-slope/page-15.webp"
  ],
  "narration": [
    "Evening settled over the mountain as Tundra rolled out of the warm shed.",
    "Larkin hopped beside the slope, listening to the soft hum of Tundra's tracks.",
    "The sledders had gone home, leaving ripples in the snow.",
    "Tundra began a slow, gentle journey along the snowy slope.",
    "The groomed snow lay soft and even, like a freshly tucked blanket.",
    "But beside the fir trees, a lumpy patch still needed care.",
    "Larkin waited on the snowy verge while Tundra looked for a gentle way around.",
    "Tundra made a wide turn and eased the blade toward the little bumps.",
    "The blade nudged the snow, leaving a smooth ribbon behind.",
    "Now the path beside the trees was ready for tomorrow.",
    "Larkin's ears twitched as a quiet breeze brushed the branches.",
    "Tundra followed the slope downhill, humming softly beneath the stars.",
    "From below, the smooth snow shimmered in the moonlight.",
    "Larkin nestled near the burrow, and Tundra parked inside the cozy shed.",
    "Goodnight, starry slope, whispered Tundra, as the mountain settled into sleep."
  ]
},
{
  "id": "hollis-the-hovercraft-and-the-misty-marsh-crossing",
  "title": "Hollis the Hovercraft and the Misty Marsh Crossing",
  "category": "Boats",
  "description": "Hollis and Sorrel share a gentle evening. At the landing, they rested beneath the moon. Goodnight, whispered the marsh.",
  "keywords": [
    "hollis",
    "hovercraft",
    "sorrel",
    "heron",
    "marsh",
    "boats",
    "bedtime"
  ],
  "cover": "assets/books/hollis-the-hovercraft-and-the-misty-marsh-crossing/cover.webp",
  "pages": [
    "assets/books/hollis-the-hovercraft-and-the-misty-marsh-crossing/page-01.webp",
    "assets/books/hollis-the-hovercraft-and-the-misty-marsh-crossing/page-02.webp",
    "assets/books/hollis-the-hovercraft-and-the-misty-marsh-crossing/page-03.webp",
    "assets/books/hollis-the-hovercraft-and-the-misty-marsh-crossing/page-04.webp",
    "assets/books/hollis-the-hovercraft-and-the-misty-marsh-crossing/page-05.webp",
    "assets/books/hollis-the-hovercraft-and-the-misty-marsh-crossing/page-06.webp",
    "assets/books/hollis-the-hovercraft-and-the-misty-marsh-crossing/page-07.webp",
    "assets/books/hollis-the-hovercraft-and-the-misty-marsh-crossing/page-08.webp",
    "assets/books/hollis-the-hovercraft-and-the-misty-marsh-crossing/page-09.webp",
    "assets/books/hollis-the-hovercraft-and-the-misty-marsh-crossing/page-10.webp",
    "assets/books/hollis-the-hovercraft-and-the-misty-marsh-crossing/page-11.webp",
    "assets/books/hollis-the-hovercraft-and-the-misty-marsh-crossing/page-12.webp",
    "assets/books/hollis-the-hovercraft-and-the-misty-marsh-crossing/page-13.webp",
    "assets/books/hollis-the-hovercraft-and-the-misty-marsh-crossing/page-14.webp",
    "assets/books/hollis-the-hovercraft-and-the-misty-marsh-crossing/page-15.webp"
  ],
  "narration": [
    "Hollis waited at the marsh landing as evening mist drifted over the reeds.",
    "Sorrel stood beside a warm lantern, ready for the frogs' quiet concert.",
    "The lantern rested snugly on Hollis's roof, with Sorrel perched safely beside it.",
    "With a gentle hum, Hollis floated away from the bank.",
    "The hover skirt carried them softly over water and smooth mud.",
    "But the mist made the familiar reed path hard to see.",
    "Hollis slowed to a hush, and Sorrel listened carefully.",
    "Across the marsh came a gentle croak, followed by a sleepy chorus.",
    "Together they followed the song through a wide opening in the reeds.",
    "Soon they found the grassy bank where the frogs were waiting.",
    "Hollis settled beside the bank, and the lantern warmed the little gathering.",
    "Sorrel folded her wings while the frogs sang their soft marsh song.",
    "The last notes faded into the rustling reeds.",
    "Hollis carried Sorrel home, with the lantern glowing gently all the way.",
    "At the landing, they rested beneath the moon. Goodnight, whispered the marsh."
  ]
},
{
  "id": "zephyrs-goodnight-sky-letters",
  "title": "Zephyr's Goodnight Sky Letters",
  "category": "Sky Rides",
  "description": "Zephyr and Tamsin share a gentle evening. Goodnight, Zephyr, she whispered. The lighthouse and the town rested beneath the stars.",
  "keywords": [
    "zephyr",
    "airship",
    "tamsin",
    "sky",
    "ribbon",
    "lighthouse",
    "goodnight"
  ],
  "cover": "assets/books/zephyrs-goodnight-sky-letters/cover.webp",
  "pages": [
    "assets/books/zephyrs-goodnight-sky-letters/page-01.webp",
    "assets/books/zephyrs-goodnight-sky-letters/page-02.webp",
    "assets/books/zephyrs-goodnight-sky-letters/page-03.webp",
    "assets/books/zephyrs-goodnight-sky-letters/page-04.webp",
    "assets/books/zephyrs-goodnight-sky-letters/page-05.webp",
    "assets/books/zephyrs-goodnight-sky-letters/page-06.webp",
    "assets/books/zephyrs-goodnight-sky-letters/page-07.webp",
    "assets/books/zephyrs-goodnight-sky-letters/page-08.webp",
    "assets/books/zephyrs-goodnight-sky-letters/page-09.webp",
    "assets/books/zephyrs-goodnight-sky-letters/page-10.webp",
    "assets/books/zephyrs-goodnight-sky-letters/page-11.webp",
    "assets/books/zephyrs-goodnight-sky-letters/page-12.webp",
    "assets/books/zephyrs-goodnight-sky-letters/page-13.webp",
    "assets/books/zephyrs-goodnight-sky-letters/page-14.webp",
    "assets/books/zephyrs-goodnight-sky-letters/page-15.webp"
  ],
  "narration": [
    "Evening softened the harbor as Zephyr floated beside the lighthouse terrace.",
    "Tamsin had helped make goodnight sky letters, little wishes carried in a glowing ribbon.",
    "Sleep well, little town, she whispered as the ribbon shimmered.",
    "Zephyr rose gently, letting the soft light trail behind.",
    "The ribbon curled above the harbor like a warm, golden lullaby.",
    "But a little breeze curled the ribbon behind Zephyr.",
    "Zephyr slowed and turned toward the sheltered side of the lighthouse.",
    "They found calmer air beside the lighthouse, and the ribbon opened into a soft, shining curve.",
    "Now the goodnight wishes could drift gently above the town.",
    "Warm rooftops nestled below, and the harbor boats rocked in their sleep.",
    "Zephyr made a quiet circle, carrying the glow toward the little houses.",
    "Beside the glowing windows, the town grew still.",
    "The ribbon gave a cozy shimmer as Zephyr turned for home.",
    "Tamsin waited at the terrace, her cape tucked warmly around her.",
    "Goodnight, Zephyr, she whispered. The lighthouse and the town rested beneath the stars."
  ]
},
{
  "id": "up-and-over-with-calla-the-cable-car",
  "title": "Up and Over with Calla the Cable Car",
  "category": "Sky Rides",
  "description": "Calla and Rowan share a gentle evening. Goodnight, mountains, whispered Calla. The stars kept their quiet watch.",
  "keywords": [
    "calla",
    "cable car",
    "rowan",
    "goat",
    "mountains",
    "sky",
    "goodnight"
  ],
  "cover": "assets/books/up-and-over-with-calla-the-cable-car/cover.webp",
  "pages": [
    "assets/books/up-and-over-with-calla-the-cable-car/page-01.webp",
    "assets/books/up-and-over-with-calla-the-cable-car/page-02.webp",
    "assets/books/up-and-over-with-calla-the-cable-car/page-03.webp",
    "assets/books/up-and-over-with-calla-the-cable-car/page-04.webp",
    "assets/books/up-and-over-with-calla-the-cable-car/page-05.webp",
    "assets/books/up-and-over-with-calla-the-cable-car/page-06.webp",
    "assets/books/up-and-over-with-calla-the-cable-car/page-07.webp",
    "assets/books/up-and-over-with-calla-the-cable-car/page-08.webp",
    "assets/books/up-and-over-with-calla-the-cable-car/page-09.webp",
    "assets/books/up-and-over-with-calla-the-cable-car/page-10.webp",
    "assets/books/up-and-over-with-calla-the-cable-car/page-11.webp",
    "assets/books/up-and-over-with-calla-the-cable-car/page-12.webp",
    "assets/books/up-and-over-with-calla-the-cable-car/page-13.webp",
    "assets/books/up-and-over-with-calla-the-cable-car/page-14.webp",
    "assets/books/up-and-over-with-calla-the-cable-car/page-15.webp"
  ],
  "narration": [
    "Calla waited at the lower station as evening warmed the mountain peaks.",
    "Rowan stepped inside for the last gentle ride of the day.",
    "The door closed snugly, and Calla glided above the quiet fir trees.",
    "Below them, the valley roofs glowed softly in the fading light.",
    "Rowan nestled by the window, hoping to see the stars.",
    "But a soft cloud drifted past the next ridge.",
    "We can wait, Calla murmured, keeping her steady, unhurried pace.",
    "Rowan watched the mist curl past like a floating blanket.",
    "Beyond the cloud, they found a clear patch of evening sky.",
    "Tiny stars shimmered above the peaks, and Rowan gave a happy sigh.",
    "Calla carried the quiet ride onward to the warm summit station.",
    "At the platform, Rowan stepped out beside the sheltered station.",
    "Together they watched the evening glow settle over the sleeping valley.",
    "Rowan curled up in the station nook while Calla rested beside the platform.",
    "Goodnight, mountains, whispered Calla. The peaks kept their quiet watch."
  ]
},
{
  "id": "fennel-and-the-moon-smooth-ice-rink",
  "title": "Fennel and the Moon-Smooth Ice Rink",
  "category": "City Service Vehicles",
  "description": "Fennel and Clove share a gentle evening. Goodnight, moon-smooth rink, murmured Fennel. Everything was ready for a gentle morning.",
  "keywords": [
    "fennel",
    "ice resurfacer",
    "clove",
    "penguin",
    "rink",
    "goodnight"
  ],
  "cover": "assets/books/fennel-and-the-moon-smooth-ice-rink/cover.webp",
  "pages": [
    "assets/books/fennel-and-the-moon-smooth-ice-rink/page-01.webp",
    "assets/books/fennel-and-the-moon-smooth-ice-rink/page-02.webp",
    "assets/books/fennel-and-the-moon-smooth-ice-rink/page-03.webp",
    "assets/books/fennel-and-the-moon-smooth-ice-rink/page-04.webp",
    "assets/books/fennel-and-the-moon-smooth-ice-rink/page-05.webp",
    "assets/books/fennel-and-the-moon-smooth-ice-rink/page-06.webp",
    "assets/books/fennel-and-the-moon-smooth-ice-rink/page-07.webp",
    "assets/books/fennel-and-the-moon-smooth-ice-rink/page-08.webp",
    "assets/books/fennel-and-the-moon-smooth-ice-rink/page-09.webp",
    "assets/books/fennel-and-the-moon-smooth-ice-rink/page-10.webp",
    "assets/books/fennel-and-the-moon-smooth-ice-rink/page-11.webp",
    "assets/books/fennel-and-the-moon-smooth-ice-rink/page-12.webp",
    "assets/books/fennel-and-the-moon-smooth-ice-rink/page-13.webp",
    "assets/books/fennel-and-the-moon-smooth-ice-rink/page-14.webp",
    "assets/books/fennel-and-the-moon-smooth-ice-rink/page-15.webp"
  ],
  "narration": [
    "Evening grew quiet at the rink as Fennel waited beside the gate.",
    "Clove stepped off the ice and settled on the bench in a cozy scarf.",
    "The skaters had gone home, leaving scratchy trails across the rink.",
    "Fennel rolled onto the empty ice to make it smooth for morning.",
    "The conditioner brushed the ice, leaving a shiny path behind.",
    "But on the ice, a rough patch caught the lamplight.",
    "Fennel slowed beside the patch and lined up a gentle turn.",
    "A thin layer of water settled softly over the ice.",
    "Soon the rough patch was smooth and ready to rest.",
    "Clove watched the bright path curve around the quiet rink.",
    "Fennel followed the curve, humming a low and sleepy tune.",
    "Under the lamps, the finished ice shone like a peaceful moonlit pond.",
    "Tomorrow's skaters would find a lovely place to glide.",
    "Fennel parked in the warm bay while Clove rested with a scarf beneath a sleepy chin.",
    "Goodnight, moon-smooth rink, murmured Fennel. Everything was ready for a gentle morning."
  ]
},
{
  "id": "the-little-skeleton-and-the-magic-forest",
  "title": "The Little Skeleton and the Magic Forest",
  "category": "Little Skeleton",
  "description": "A kind little skeleton follows a firefly into the glowing Magic Forest, makes new friends, and lights a lost bunny's way home.",
  "keywords": [
    "little skeleton",
    "skeleton",
    "magic forest",
    "firefly",
    "glimmer",
    "owl",
    "hoot",
    "bunny",
    "dewdrop",
    "kindness",
    "friends",
    "goodnight"
  ],
  "cover": "assets/books/the-little-skeleton-and-the-magic-forest/cover.webp",
  "pages": [
    "assets/books/the-little-skeleton-and-the-magic-forest/page-01.webp",
    "assets/books/the-little-skeleton-and-the-magic-forest/page-02.webp",
    "assets/books/the-little-skeleton-and-the-magic-forest/page-03.webp",
    "assets/books/the-little-skeleton-and-the-magic-forest/page-04.webp",
    "assets/books/the-little-skeleton-and-the-magic-forest/page-05.webp",
    "assets/books/the-little-skeleton-and-the-magic-forest/page-06.webp",
    "assets/books/the-little-skeleton-and-the-magic-forest/page-07.webp",
    "assets/books/the-little-skeleton-and-the-magic-forest/page-08.webp",
    "assets/books/the-little-skeleton-and-the-magic-forest/page-09.webp",
    "assets/books/the-little-skeleton-and-the-magic-forest/page-10.webp",
    "assets/books/the-little-skeleton-and-the-magic-forest/page-11.webp",
    "assets/books/the-little-skeleton-and-the-magic-forest/page-12.webp",
    "assets/books/the-little-skeleton-and-the-magic-forest/page-13.webp",
    "assets/books/the-little-skeleton-and-the-magic-forest/page-14.webp",
    "assets/books/the-little-skeleton-and-the-magic-forest/page-15.webp"
  ],
  "narration": [
    "At the edge of a sleepy village, on a soft green hill, lived the Little Skeleton.",
    "He had a round smiley head, a cozy orange scarf, and a tiny golden heart that glowed.",
    "Every night he rattled softly, clickety-clack, but he had no friend to share the stars with.",
    "One evening, a firefly named Glimmer blinked beside him. Follow me, she twinkled, to the Magic Forest!",
    "Clickety-clack went his feet as they tiptoed past the old stone wall and into the trees.",
    "The Magic Forest was full of wonders. Mushrooms glowed blue, and the leaves sparkled like tiny stars.",
    "A wise old owl named Hoot peeked down from her branch. Who-who is this new friend? she hooted.",
    "The Little Skeleton waved shyly. I'm the Little Skeleton, he said. I hope I'm not too rattly.",
    "Hoot smiled. In the Magic Forest, everyone is welcome, rattles and all.",
    "Down by the moon pond, a baby bunny named Dewdrop was crying. She had lost her way home.",
    "The Little Skeleton's golden heart glowed brighter, lighting the path like a gentle lantern.",
    "Together they followed the glowing mushrooms until they found Dewdrop's cozy burrow under the roots.",
    "Thank you, said Dewdrop's mama. A heart that glows like yours is a very special thing.",
    "Glimmer, Hoot and Dewdrop gathered close, and the Little Skeleton wasn't lonely anymore.",
    "He curled up on a soft bed of moss, his heart glowing warm, and drifted off to sleep beneath the stars."
  ]
},
{
  "id": "the-little-skeleton-goes-trick-or-treating",
  "title": "The Little Skeleton Goes Trick-or-Treating",
  "category": "Little Skeleton",
  "description": "On Halloween the Little Skeleton goes trick-or-treating with his forest friends, and his glowing heart lights Mae's dark lane.",
  "keywords": [
    "little skeleton",
    "skeleton",
    "halloween",
    "trick or treat",
    "pumpkin",
    "mae",
    "firefly",
    "glimmer",
    "owl",
    "hoot",
    "bunny",
    "dewdrop",
    "kindness",
    "goodnight"
  ],
  "cover": "assets/books/the-little-skeleton-goes-trick-or-treating/cover.webp",
  "pages": [
    "assets/books/the-little-skeleton-goes-trick-or-treating/page-01.webp",
    "assets/books/the-little-skeleton-goes-trick-or-treating/page-02.webp",
    "assets/books/the-little-skeleton-goes-trick-or-treating/page-03.webp",
    "assets/books/the-little-skeleton-goes-trick-or-treating/page-04.webp",
    "assets/books/the-little-skeleton-goes-trick-or-treating/page-05.webp",
    "assets/books/the-little-skeleton-goes-trick-or-treating/page-06.webp",
    "assets/books/the-little-skeleton-goes-trick-or-treating/page-07.webp",
    "assets/books/the-little-skeleton-goes-trick-or-treating/page-08.webp",
    "assets/books/the-little-skeleton-goes-trick-or-treating/page-09.webp",
    "assets/books/the-little-skeleton-goes-trick-or-treating/page-10.webp",
    "assets/books/the-little-skeleton-goes-trick-or-treating/page-11.webp",
    "assets/books/the-little-skeleton-goes-trick-or-treating/page-12.webp",
    "assets/books/the-little-skeleton-goes-trick-or-treating/page-13.webp",
    "assets/books/the-little-skeleton-goes-trick-or-treating/page-14.webp",
    "assets/books/the-little-skeleton-goes-trick-or-treating/page-15.webp"
  ],
  "narration": [
    "It was Halloween evening in the sleepy village, and every window glowed with a smiling pumpkin.",
    "Up in the Magic Forest, the Little Skeleton tied his orange scarf. Tonight he was going trick-or-treating!",
    "Glimmer the firefly lit the way, and Dewdrop the bunny hopped along with a little basket.",
    "Hoot the owl flew above them. Remember, she hooted, say please and thank you at every door.",
    "At the first house, a boy in a dinosaur costume opened the door. Trick or treat! they sang.",
    "What a wonderful skeleton costume! said the boy's grandma, and she gave him a shiny red apple.",
    "The Little Skeleton giggled. Clickety-clack went his bones, and the pumpkins seemed to smile back.",
    "Down the lane, a little girl named Mae sat on her front step. But her lantern had gone out.",
    "The lane feels too dark without it, Mae whispered, hugging her knees.",
    "Then the Little Skeleton's golden heart began to glow, warm and bright like a little nightlight.",
    "Glimmer and her firefly cousins came too, and the whole lane twinkled with soft golden light.",
    "Mae smiled. Thank you! she said, and she gave him her very best treat, a star-shaped cookie.",
    "The Little Skeleton shared his treats with his friends: one for Glimmer, Dewdrop, and Hoot too.",
    "They waved goodbye to Mae and walked home beneath the big round orange moon.",
    "In his mossy bed, he tucked the star cookie by his pillow, whispered happy Halloween, and drifted off to sleep."
  ]
},
{
  "id": "the-little-skeleton-turns-into-a-boy",
  "title": "The Little Skeleton Turns Into a Boy",
  "category": "Little Skeleton",
  "description": "The Little Skeleton visits the Wishing Tree, which remembers every kind thing he has done and gently turns him into a real boy with the same glowing heart.",
  "keywords": [
    "little skeleton",
    "skeleton",
    "boy",
    "wishing tree",
    "wish",
    "magic forest",
    "kindness",
    "firefly",
    "glimmer",
    "owl",
    "hoot",
    "bunny",
    "dewdrop",
    "autumn",
    "goodnight"
  ],
  "cover": "assets/books/the-little-skeleton-turns-into-a-boy/cover.webp",
  "pages": [
    "assets/books/the-little-skeleton-turns-into-a-boy/page-01.webp",
    "assets/books/the-little-skeleton-turns-into-a-boy/page-02.webp",
    "assets/books/the-little-skeleton-turns-into-a-boy/page-03.webp",
    "assets/books/the-little-skeleton-turns-into-a-boy/page-04.webp",
    "assets/books/the-little-skeleton-turns-into-a-boy/page-05.webp",
    "assets/books/the-little-skeleton-turns-into-a-boy/page-06.webp",
    "assets/books/the-little-skeleton-turns-into-a-boy/page-07.webp",
    "assets/books/the-little-skeleton-turns-into-a-boy/page-08.webp",
    "assets/books/the-little-skeleton-turns-into-a-boy/page-09.webp",
    "assets/books/the-little-skeleton-turns-into-a-boy/page-10.webp",
    "assets/books/the-little-skeleton-turns-into-a-boy/page-11.webp",
    "assets/books/the-little-skeleton-turns-into-a-boy/page-12.webp",
    "assets/books/the-little-skeleton-turns-into-a-boy/page-13.webp",
    "assets/books/the-little-skeleton-turns-into-a-boy/page-14.webp",
    "assets/books/the-little-skeleton-turns-into-a-boy/page-15.webp"
  ],
  "narration": [
    "One evening, autumn leaves were falling in the Magic Forest, and the Little Skeleton watched the village lights.",
    "He thought of Mae and the Halloween children. I wish I could play with them every day, he sighed, but I'm a skeleton.",
    "Hoot ruffled her feathers. Deep in the forest grows the Wishing Tree, she said. It listens to kind hearts.",
    "So the Little Skeleton, Glimmer and Dewdrop set off along the path of glowing mushrooms.",
    "They crossed a little bridge over a giggling brook. Clickety-clack went his feet on the boards.",
    "At last they found the Wishing Tree, its silver leaves shimmering like moonlight on water.",
    "The Little Skeleton touched the bark gently. Please, he whispered, I wish I could be a real boy.",
    "The leaves rustled softly. Every kind thing you have done, said the tree, I have kept in my branches.",
    "Shining pictures glowed in its leaves: helping Dewdrop home, lighting Mae's lane, and sharing his treats.",
    "Then a swirl of golden sparkles danced around him, soft and warm like a hug.",
    "When the sparkles settled, there stood a little boy with rosy cheeks, curly hair and the same orange scarf.",
    "He wiggled his fingers and touched his warm cheeks. Inside, his golden heart still glowed, just as before.",
    "Glimmer twinkled and Dewdrop hopped for joy. Of course you are still you, said wise old Hoot.",
    "Tomorrow you can play in the village together, she said, and come home to the forest whenever you like.",
    "That night the little boy snuggled under a soft leaf blanket, his friends close by, and drifted off to sleep."
  ]
},
{
  "id": "celine-the-seahorse-and-the-police-submarine",
  "title": "Celine the Seahorse and the Police Submarine",
  "category": "Ocean Animals",
  "description": "When little Celine the seahorse chases a shiny bubble and loses her mama, she stays put and asks a helper, and kind Officer Sonar the police submarine helps her search the reef until they find Mama.",
  "keywords": [
    "celine",
    "seahorse",
    "sea horse",
    "police submarine",
    "submarine",
    "officer sonar",
    "police",
    "mama",
    "lost",
    "helper",
    "bubble",
    "coral garden",
    "puff",
    "pufferfish",
    "kelp forest",
    "ocean animals",
    "goodnight"
  ],
  "cover": "assets/books/celine-the-seahorse-and-the-police-submarine/cover.webp",
  "pages": [
    "assets/books/celine-the-seahorse-and-the-police-submarine/page-01.webp",
    "assets/books/celine-the-seahorse-and-the-police-submarine/page-02.webp",
    "assets/books/celine-the-seahorse-and-the-police-submarine/page-03.webp",
    "assets/books/celine-the-seahorse-and-the-police-submarine/page-04.webp",
    "assets/books/celine-the-seahorse-and-the-police-submarine/page-05.webp",
    "assets/books/celine-the-seahorse-and-the-police-submarine/page-06.webp",
    "assets/books/celine-the-seahorse-and-the-police-submarine/page-07.webp",
    "assets/books/celine-the-seahorse-and-the-police-submarine/page-08.webp",
    "assets/books/celine-the-seahorse-and-the-police-submarine/page-09.webp",
    "assets/books/celine-the-seahorse-and-the-police-submarine/page-10.webp",
    "assets/books/celine-the-seahorse-and-the-police-submarine/page-11.webp",
    "assets/books/celine-the-seahorse-and-the-police-submarine/page-12.webp",
    "assets/books/celine-the-seahorse-and-the-police-submarine/page-13.webp",
    "assets/books/celine-the-seahorse-and-the-police-submarine/page-14.webp",
    "assets/books/celine-the-seahorse-and-the-police-submarine/page-15.webp"
  ],
  "narration": [
    "Deep in the warm blue sea, little Celine the seahorse woke up and curled her tail around Mama's tail in the swaying seagrass.",
    "Celine loved to play bubble chase. Pop, pop! She giggled as tiny bubbles wiggled up toward the shimmering light.",
    "One big shiny bubble drifted away on a gentle current, and Celine swam after it, past the coral and far, far along.",
    "When the bubble popped, Celine looked around. Mama? The seagrass was gone, and Mama was missing.",
    "Her little heart went thump, thump. But Celine remembered what Mama always said: if you get lost, stay put and find a helper.",
    "So Celine held on to a soft sea fan and waited. Then a friendly blue light glowed through the water: blink, blink.",
    "A little round submarine hummed up beside her. Hello, I'm Officer Sonar, the police submarine. Are you lost, little one?",
    "I can't find my mama, Celine whispered. Officer Sonar smiled kindly. Don't worry, we will find her together.",
    "What does your mama look like? asked Officer Sonar. She's pink like me, but bigger, said Celine, with shiny pearls.",
    "Officer Sonar switched on a warm searchlight and sent out a soft sonar song: ping, ping, ping.",
    "They peeked into the coral garden, where Puff the pufferfish yawned. I saw a pink seahorse near the kelp forest, he said.",
    "Off they went together to the tall kelp forest. The searchlight glowed softly between the swaying green ribbons.",
    "Then Celine heard a voice she knew. Celine! There was Mama, swimming toward her with her pearls shining in the light.",
    "Mama wrapped Celine in a big tail hug. You stayed put and found a helper, said Officer Sonar. You did just right!",
    "Back home in the seagrass, Celine waved goodnight to Officer Sonar, snuggled close to Mama, and drifted off to sleep."
  ]
},
{
  "id": "rolo-the-steamroller-and-the-bumpy-bike-path",
  "title": "Rolo the Steamroller and the Bumpy Bike Path",
  "category": "Construction Vehicles",
  "description": "The park's brand-new bike path is lumpy and full of holes, so Rolo the steamroller and Tilly the little dump truck work into the night, one slow, flat roll at a time, until it is smooth for the kids to ride tomorrow.",
  "keywords": [
    "rolo",
    "steamroller",
    "road roller",
    "tilly",
    "dump truck",
    "bike path",
    "park",
    "smooth",
    "gravel",
    "construction",
    "duck pond",
    "goodnight"
  ],
  "cover": "assets/books/rolo-the-steamroller-and-the-bumpy-bike-path/cover.webp",
  "pages": [
    "assets/books/rolo-the-steamroller-and-the-bumpy-bike-path/page-01.webp",
    "assets/books/rolo-the-steamroller-and-the-bumpy-bike-path/page-02.webp",
    "assets/books/rolo-the-steamroller-and-the-bumpy-bike-path/page-03.webp",
    "assets/books/rolo-the-steamroller-and-the-bumpy-bike-path/page-04.webp",
    "assets/books/rolo-the-steamroller-and-the-bumpy-bike-path/page-05.webp",
    "assets/books/rolo-the-steamroller-and-the-bumpy-bike-path/page-06.webp",
    "assets/books/rolo-the-steamroller-and-the-bumpy-bike-path/page-07.webp",
    "assets/books/rolo-the-steamroller-and-the-bumpy-bike-path/page-08.webp",
    "assets/books/rolo-the-steamroller-and-the-bumpy-bike-path/page-09.webp",
    "assets/books/rolo-the-steamroller-and-the-bumpy-bike-path/page-10.webp",
    "assets/books/rolo-the-steamroller-and-the-bumpy-bike-path/page-11.webp",
    "assets/books/rolo-the-steamroller-and-the-bumpy-bike-path/page-12.webp",
    "assets/books/rolo-the-steamroller-and-the-bumpy-bike-path/page-13.webp",
    "assets/books/rolo-the-steamroller-and-the-bumpy-bike-path/page-14.webp",
    "assets/books/rolo-the-steamroller-and-the-bumpy-bike-path/page-15.webp"
  ],
  "narration": [
    "One sunny evening, Rolo the steamroller rolled into the park, his big round roller shining in the golden light.",
    "The park had a brand-new bike path for the neighborhood kids. But the path was lumpy, bumpy and full of little holes.",
    "A bike can't ride on this, said Rolo. The kids need a smooth path by tomorrow morning.",
    "Tilly the little dump truck beeped hello. I brought a load of soft gravel to fill the holes, she said.",
    "Tilly tipped her bed, and the gravel slid out with a gentle swish into every little hole.",
    "Now it was Rolo's turn. Slow and steady, he rolled forward: rumble, rumble, flat.",
    "Up a gentle hill and down again, Rolo rolled one slow, flat roll at a time.",
    "At the big bump by the duck pond, Rolo went extra slow. Squish, squash, smooth!",
    "A sleepy duck peeked out from the reeds. What a quiet, careful machine, she quacked.",
    "The sun went down, and the park lamps glowed. Rolo switched on his headlights and kept on rolling.",
    "Around the playground and past the swings, the path grew smoother and smoother under the stars.",
    "Tilly followed behind and checked every bend. Not one bump left, she beeped. The path is ready!",
    "Rolo and Tilly looked back at the long, smooth path, shining like a ribbon in the moonlight. We did it together!",
    "Tomorrow the kids will ride their bikes here, said Tilly. Rolo smiled. It will feel as soft as a pillow.",
    "Rolo parked by the park gate, turned off his lights and yawned. Goodnight, smooth path. Goodnight, Tilly."
  ]
},
{
  "id": "lola-the-wheel-loader-and-the-giant-sandbox",
  "title": "Lola the Wheel Loader and the Giant Sandbox",
  "category": "Construction Vehicles",
  "description": "The park's giant new sandbox is empty the night before it opens, so Lola the wheel loader scoops, carries and pours a whole mountain of sand, with Nutmeg the squirrel cheering her on, until it is soft and ready by morning.",
  "keywords": [
    "lola",
    "wheel loader",
    "loader",
    "bucket",
    "sandbox",
    "sand",
    "nutmeg",
    "squirrel",
    "park",
    "construction",
    "scoop",
    "goodnight"
  ],
  "cover": "assets/books/lola-the-wheel-loader-and-the-giant-sandbox/cover.webp",
  "pages": [
    "assets/books/lola-the-wheel-loader-and-the-giant-sandbox/page-01.webp",
    "assets/books/lola-the-wheel-loader-and-the-giant-sandbox/page-02.webp",
    "assets/books/lola-the-wheel-loader-and-the-giant-sandbox/page-03.webp",
    "assets/books/lola-the-wheel-loader-and-the-giant-sandbox/page-04.webp",
    "assets/books/lola-the-wheel-loader-and-the-giant-sandbox/page-05.webp",
    "assets/books/lola-the-wheel-loader-and-the-giant-sandbox/page-06.webp",
    "assets/books/lola-the-wheel-loader-and-the-giant-sandbox/page-07.webp",
    "assets/books/lola-the-wheel-loader-and-the-giant-sandbox/page-08.webp",
    "assets/books/lola-the-wheel-loader-and-the-giant-sandbox/page-09.webp",
    "assets/books/lola-the-wheel-loader-and-the-giant-sandbox/page-10.webp",
    "assets/books/lola-the-wheel-loader-and-the-giant-sandbox/page-11.webp",
    "assets/books/lola-the-wheel-loader-and-the-giant-sandbox/page-12.webp",
    "assets/books/lola-the-wheel-loader-and-the-giant-sandbox/page-13.webp",
    "assets/books/lola-the-wheel-loader-and-the-giant-sandbox/page-14.webp",
    "assets/books/lola-the-wheel-loader-and-the-giant-sandbox/page-15.webp"
  ],
  "narration": [
    "One early evening, Lola the wheel loader rolled into the park with her big silver bucket held up high.",
    "By the swings stood a brand-new wooden sandbox, as big as a pond. But it was empty, with not one grain of sand.",
    "The park opens in the morning, said Nutmeg the squirrel. The kids need sand to dig and build!",
    "Lola looked at the tall sand pile by the gate. I can do this, one big scoop at a time, she said.",
    "Lola lowered her bucket, rolled forward, and scooped. Crunch, swoosh! Her bucket was full to the top.",
    "Beep, beep, she backed up slowly, then rolled across the grass to the sandbox.",
    "Up went the bucket, and down poured the sand like a soft golden waterfall. Swish!",
    "Scoop, roll, pour. Scoop, roll, pour. Nutmeg cheered from the fence every time.",
    "The moon came up over the trees. The sandbox was full, but the sand was lumpy and wobbly.",
    "Lola tipped her bucket flat and rolled back and forth, making the sand smooth like a blanket.",
    "Nutmeg found a few lost acorns in the sand and tucked them safely in her cheeks.",
    "Then Lola scooped one last tiny bucket and made a little sand hill for the kids to dig.",
    "Lola and Nutmeg looked at the giant sandbox, soft and smooth under the stars. It's ready, said Lola.",
    "Tomorrow there will be castles and tunnels and buckets and spades, Nutmeg whispered happily.",
    "Lola parked beside the swings and lowered her bucket to rest. Goodnight, sandbox, she yawned, and fell asleep."
  ]
},
{
  "id": "kit-the-car-carrier-and-the-long-night-drive",
  "title": "Kit the Car Carrier and the Long Night Drive",
  "category": "Delivery Vehicles",
  "description": "Kit the car carrier drives three little cars to their brand-new homes, tucking each one in at its stop, and the long drive grows quieter and sleepier until even Kit is ready for bed.",
  "keywords": [
    "kit",
    "car carrier",
    "car transporter",
    "truck",
    "little cars",
    "button",
    "new home",
    "night drive",
    "delivery",
    "farm",
    "seaside",
    "goodnight"
  ],
  "cover": "assets/books/kit-the-car-carrier-and-the-long-night-drive/cover.webp",
  "pages": [
    "assets/books/kit-the-car-carrier-and-the-long-night-drive/page-01.webp",
    "assets/books/kit-the-car-carrier-and-the-long-night-drive/page-02.webp",
    "assets/books/kit-the-car-carrier-and-the-long-night-drive/page-03.webp",
    "assets/books/kit-the-car-carrier-and-the-long-night-drive/page-04.webp",
    "assets/books/kit-the-car-carrier-and-the-long-night-drive/page-05.webp",
    "assets/books/kit-the-car-carrier-and-the-long-night-drive/page-06.webp",
    "assets/books/kit-the-car-carrier-and-the-long-night-drive/page-07.webp",
    "assets/books/kit-the-car-carrier-and-the-long-night-drive/page-08.webp",
    "assets/books/kit-the-car-carrier-and-the-long-night-drive/page-09.webp",
    "assets/books/kit-the-car-carrier-and-the-long-night-drive/page-10.webp",
    "assets/books/kit-the-car-carrier-and-the-long-night-drive/page-11.webp",
    "assets/books/kit-the-car-carrier-and-the-long-night-drive/page-12.webp",
    "assets/books/kit-the-car-carrier-and-the-long-night-drive/page-13.webp",
    "assets/books/kit-the-car-carrier-and-the-long-night-drive/page-14.webp",
    "assets/books/kit-the-car-carrier-and-the-long-night-drive/page-15.webp"
  ],
  "narration": [
    "One evening, Kit the car carrier rolled out onto the road with three little cars riding in a row on his back.",
    "There was a little red car, a little yellow car and Button, the littlest purple car. Each one was going to a new home.",
    "It's a long drive, said Kit. But don't worry, I'll tuck each of you in at your stop.",
    "Kit hummed down the road past fields and hills while the sky turned pink and orange.",
    "Button peeked over the edge. What if my new home cannot find me in the dark? he whispered.",
    "Kit smiled and switched on his warm headlights. Every new home has a light on for you, he said.",
    "The first stop was a red barn on a farm. Kit lowered his ramp, and the little red car rolled down to its cozy new garage.",
    "Goodnight, little red car, said Kit softly. The farm lamp blinked, and the little red car closed its eyes.",
    "On rolled Kit, a little slower now, under the first twinkling stars. The road felt sleepy and quiet.",
    "The second stop was a seaside cottage. The little yellow car rolled down into a garage with a seashell lamp.",
    "Goodnight, little yellow car, Kit yawned. The waves whispered shh, shh, and the little yellow car fell asleep.",
    "Now only Button was left. Kit drove slowly over the hill, his headlights glowing softly.",
    "There it was, a little blue house with a lamp glowing just for Button. He rolled down the ramp, safe and sound.",
    "Button snuggled into his new garage. Thank you for tucking me in, Kit, he whispered with a yawn.",
    "Kit rolled home on the quiet road under the moon, empty and happy, and parked for a long, sleepy rest. Goodnight, Kit."
  ]
},
{
  "id": "wes-the-camper-van-and-the-starry-campsite",
  "title": "Wes the Camper Van and the Starry Campsite",
  "category": "Pick-Up Trucks",
  "description": "Wes the camper van takes his family on a cozy road trip to a lakeside campsite, and when clouds hide the stars, they wait together until the sky sparkles and they stargaze from his pop-up roof.",
  "keywords": [
    "wes",
    "camper van",
    "camper",
    "camping",
    "road trip",
    "campsite",
    "stars",
    "stargazing",
    "pop-up roof",
    "family",
    "lake",
    "goodnight"
  ],
  "cover": "assets/books/wes-the-camper-van-and-the-starry-campsite/cover.webp",
  "pages": [
    "assets/books/wes-the-camper-van-and-the-starry-campsite/page-01.webp",
    "assets/books/wes-the-camper-van-and-the-starry-campsite/page-02.webp",
    "assets/books/wes-the-camper-van-and-the-starry-campsite/page-03.webp",
    "assets/books/wes-the-camper-van-and-the-starry-campsite/page-04.webp",
    "assets/books/wes-the-camper-van-and-the-starry-campsite/page-05.webp",
    "assets/books/wes-the-camper-van-and-the-starry-campsite/page-06.webp",
    "assets/books/wes-the-camper-van-and-the-starry-campsite/page-07.webp",
    "assets/books/wes-the-camper-van-and-the-starry-campsite/page-08.webp",
    "assets/books/wes-the-camper-van-and-the-starry-campsite/page-09.webp",
    "assets/books/wes-the-camper-van-and-the-starry-campsite/page-10.webp",
    "assets/books/wes-the-camper-van-and-the-starry-campsite/page-11.webp",
    "assets/books/wes-the-camper-van-and-the-starry-campsite/page-12.webp",
    "assets/books/wes-the-camper-van-and-the-starry-campsite/page-13.webp",
    "assets/books/wes-the-camper-van-and-the-starry-campsite/page-14.webp",
    "assets/books/wes-the-camper-van-and-the-starry-campsite/page-15.webp"
  ],
  "narration": [
    "Early one morning, Wes the camper van woke up in the driveway. Today was the family's big camping trip!",
    "Mom packed the blankets, Dad packed the snacks, and their little girl packed her favorite star book.",
    "Wes hummed down the winding road past hills, farms and a sparkling river. Beep, beep, here we go!",
    "At lunchtime they stopped under a big oak tree for a picnic. Wes rested his wheels in the cool shade.",
    "In the afternoon they reached the campsite by a quiet lake, ringed with tall pine trees.",
    "Tonight we'll look at the stars from my pop-up roof, said Wes. The little girl clapped her happy hands.",
    "But as the sun went down, big gray clouds rolled across the sky. The stars were missing!",
    "We need the stars, said the little girl. Wes winked a headlight. Let's be patient together.",
    "They roasted marshmallows by a small, safe campfire, and Dad told a funny story about a sleepy bear.",
    "Then a soft breeze blew over the lake, and the clouds drifted away like sheep going home.",
    "One star, two stars, a hundred stars! The whole sky began to twinkle.",
    "Wes popped up his roof with a gentle click, and the family climbed up into the cozy top bunk.",
    "Snuggled in blankets, they found the Big Dipper and watched a shooting star zoom by.",
    "I wish for more camping trips with Wes, the little girl whispered. Wes smiled a sleepy smile.",
    "The campfire glowed low, the stars kept twinkling, and everyone, even Wes, drifted off to sleep."
  ]
},
{
  "id": "pia-the-paver-and-the-night-road-crew",
  "title": "Pia the Paver and the Night Road Crew",
  "category": "Construction Vehicles",
  "description": "While the town sleeps, Pia the paver and her night road crew, Duke the dump truck and Rolo the steamroller, lay a fresh, smooth new road under bright work lights, working softly so no one wakes.",
  "keywords": [
    "pia",
    "paver",
    "asphalt paver",
    "road crew",
    "night crew",
    "duke",
    "dump truck",
    "rolo",
    "steamroller",
    "new road",
    "work lights",
    "construction",
    "goodnight"
  ],
  "cover": "assets/books/pia-the-paver-and-the-night-road-crew/cover.webp",
  "pages": [
    "assets/books/pia-the-paver-and-the-night-road-crew/page-01.webp",
    "assets/books/pia-the-paver-and-the-night-road-crew/page-02.webp",
    "assets/books/pia-the-paver-and-the-night-road-crew/page-03.webp",
    "assets/books/pia-the-paver-and-the-night-road-crew/page-04.webp",
    "assets/books/pia-the-paver-and-the-night-road-crew/page-05.webp",
    "assets/books/pia-the-paver-and-the-night-road-crew/page-06.webp",
    "assets/books/pia-the-paver-and-the-night-road-crew/page-07.webp",
    "assets/books/pia-the-paver-and-the-night-road-crew/page-08.webp",
    "assets/books/pia-the-paver-and-the-night-road-crew/page-09.webp",
    "assets/books/pia-the-paver-and-the-night-road-crew/page-10.webp",
    "assets/books/pia-the-paver-and-the-night-road-crew/page-11.webp",
    "assets/books/pia-the-paver-and-the-night-road-crew/page-12.webp",
    "assets/books/pia-the-paver-and-the-night-road-crew/page-13.webp",
    "assets/books/pia-the-paver-and-the-night-road-crew/page-14.webp",
    "assets/books/pia-the-paver-and-the-night-road-crew/page-15.webp"
  ],
  "narration": [
    "Once upon a time, in a quiet little town, Pia the paver lived in the road crew garage with her friends.",
    "Every evening, when the town went to sleep, the night road crew rolled out to work. Tonight was a big job.",
    "Main Street was old and cracked and full of bumps. The town needs a fresh new road by morning, said Pia.",
    "Duke the dump truck rumbled up with a load of warm, black road mix. Rolo the steamroller rolled along behind.",
    "Click, click! Bright work lights glowed on tall stands, and the sleeping street turned golden.",
    "Duke tipped his bed, and the warm road mix slid into Pia's big front hopper with a soft whoosh.",
    "Pia rolled forward slow and steady. Out of her back came a wide, flat ribbon of brand-new road.",
    "Behind her came Rolo. Squish, press, smooth! He made the new road flat and firm.",
    "Shh, said Pia. We have to work softly so we don't wake the town. Everyone tiptoed on their tires.",
    "A little cat watched from a windowsill as the crew worked together under the stars.",
    "Block by block, the old bumpy road disappeared, and a shiny new road stretched down Main Street.",
    "Duke rolled the last load to the very end of the street, and Pia laid the final stretch.",
    "Rolo gave one last careful roll. The road is ready, whispered Pia, and the crew beamed in the glow.",
    "Click, click, off went the work lights. Pink morning light peeked over the rooftops as the town began to wake.",
    "The night road crew rolled home to their garage, yawned big yawns and fell fast asleep. Goodnight, new road!"
  ]
},
{
  "id": "bree-the-school-bus-and-the-first-snow",
  "title": "Bree the School Bus and the First Snow",
  "category": "City Service Vehicles",
  "description": "On her last route of the day, Bree the school bus drives each child safely home, and just as she reaches the final stop, the first snow of the year begins to fall.",
  "keywords": [
    "bree",
    "school bus",
    "bus",
    "school",
    "first snow",
    "snow",
    "snowflakes",
    "winter",
    "kids",
    "route",
    "goodnight"
  ],
  "cover": "assets/books/bree-the-school-bus-and-the-first-snow/cover.webp",
  "pages": [
    "assets/books/bree-the-school-bus-and-the-first-snow/page-01.webp",
    "assets/books/bree-the-school-bus-and-the-first-snow/page-02.webp",
    "assets/books/bree-the-school-bus-and-the-first-snow/page-03.webp",
    "assets/books/bree-the-school-bus-and-the-first-snow/page-04.webp",
    "assets/books/bree-the-school-bus-and-the-first-snow/page-05.webp",
    "assets/books/bree-the-school-bus-and-the-first-snow/page-06.webp",
    "assets/books/bree-the-school-bus-and-the-first-snow/page-07.webp",
    "assets/books/bree-the-school-bus-and-the-first-snow/page-08.webp",
    "assets/books/bree-the-school-bus-and-the-first-snow/page-09.webp",
    "assets/books/bree-the-school-bus-and-the-first-snow/page-10.webp",
    "assets/books/bree-the-school-bus-and-the-first-snow/page-11.webp",
    "assets/books/bree-the-school-bus-and-the-first-snow/page-12.webp",
    "assets/books/bree-the-school-bus-and-the-first-snow/page-13.webp",
    "assets/books/bree-the-school-bus-and-the-first-snow/page-14.webp",
    "assets/books/bree-the-school-bus-and-the-first-snow/page-15.webp"
  ],
  "narration": [
    "One cold afternoon, Bree the school bus rolled up to the school with her yellow paint shining.",
    "Ding, ding went the school bell, and the children climbed aboard, cozy in their hats and mittens.",
    "Look at the gray sky, said a girl by the window. Maybe it will snow! But no flakes had fallen yet.",
    "Bree hummed down the road to her first stop. The girl in the red hat hopped off and waved goodbye.",
    "Bree drove on past the bakery and the frosty park. The sky grew darker and the air grew colder.",
    "At the second stop, two little brothers ran up their path to a house with a glowing porch light.",
    "Will the snow come before I get home? asked the boy in the green hat. We need to hurry!",
    "Not too fast, said Bree softly. Safe and steady is the school bus way.",
    "Then, just as they turned onto the last street, one tiny snowflake drifted past the window.",
    "Then two, then ten, then a hundred! The first snow of the year was falling all around.",
    "Bree slowed down and turned on her warm headlights. The snowflakes sparkled like little stars.",
    "At the very last stop, Bree opened her doors, and the boy stepped out into the snow, right in front of his home.",
    "Thank you, Bree! he called, catching a snowflake on his tongue. We got home together, just in time!",
    "Every child was home, warm and safe, watching the first snow from their windows.",
    "Bree drove back to the bus barn as the snow made a soft white blanket. Goodnight, Bree, whispered the snowy night."
  ]
},
{
  "id": "richard-the-raccoon-and-the-lost-little-friend",
  "title": "Richard the Raccoon and the Lost Little Friend",
  "category": "Animal Friends",
  "description": "When Richard the little raccoon and his best friend Bio the bear cub get separated in the forest, Richard stays calm and finds a helper, and kind Ranger June helps him follow the clues until they find Bio.",
  "keywords": [
    "richard",
    "raccoon",
    "bio",
    "bear",
    "bear cub",
    "ranger",
    "forest ranger",
    "ranger june",
    "lost",
    "friend",
    "best friend",
    "helper",
    "stay calm",
    "forest",
    "paw prints",
    "lantern",
    "butterfly",
    "tree hollow",
    "animal friends",
    "goodnight"
  ],
  "cover": "assets/books/richard-the-raccoon-and-the-lost-little-friend/cover.webp",
  "pages": [
    "assets/books/richard-the-raccoon-and-the-lost-little-friend/page-01.webp",
    "assets/books/richard-the-raccoon-and-the-lost-little-friend/page-02.webp",
    "assets/books/richard-the-raccoon-and-the-lost-little-friend/page-03.webp",
    "assets/books/richard-the-raccoon-and-the-lost-little-friend/page-04.webp",
    "assets/books/richard-the-raccoon-and-the-lost-little-friend/page-05.webp",
    "assets/books/richard-the-raccoon-and-the-lost-little-friend/page-06.webp",
    "assets/books/richard-the-raccoon-and-the-lost-little-friend/page-07.webp",
    "assets/books/richard-the-raccoon-and-the-lost-little-friend/page-08.webp",
    "assets/books/richard-the-raccoon-and-the-lost-little-friend/page-09.webp",
    "assets/books/richard-the-raccoon-and-the-lost-little-friend/page-10.webp",
    "assets/books/richard-the-raccoon-and-the-lost-little-friend/page-11.webp",
    "assets/books/richard-the-raccoon-and-the-lost-little-friend/page-12.webp",
    "assets/books/richard-the-raccoon-and-the-lost-little-friend/page-13.webp",
    "assets/books/richard-the-raccoon-and-the-lost-little-friend/page-14.webp",
    "assets/books/richard-the-raccoon-and-the-lost-little-friend/page-15.webp"
  ],
  "narration": [
    "One sunny morning, Richard the little raccoon met his best friend Bio the bear cub by the big mossy log.",
    "They played all morning, hopping over roots, splashing in the little creek, and giggling under the tall pine trees.",
    "Then Richard found a pile of shiny acorns, while Bio followed a fluttery blue butterfly down a twisty path.",
    "When Richard looked up, the forest was quiet and Bio was gone. Bio, where are you? he called, but only the leaves rustled.",
    "Richard's tummy felt fluttery. He took a slow, deep breath, in and out. Stay calm and find a helper, he told himself.",
    "Then he heard soft footsteps and a cheerful whistle. A kind forest ranger in a big round hat came down the trail.",
    "Hello there, I'm Ranger June. You look like you could use a little help, she said, kneeling down with a warm smile.",
    "I lost my friend Bio, said Richard. He's a little brown bear with a blue scarf. Let's find him together, said Ranger June.",
    "Ranger June showed Richard how to look for clues. Look, little round paw prints in the soft mud!",
    "They followed the paw prints past the ferns and over a little wooden bridge. Richard called, Bio! Bio!",
    "The sun was getting low, so Ranger June held up her lantern. Its warm glow lit the path like a tiny firefly.",
    "Then they heard a small voice near the old oak tree. Richard? It was Bio, sitting by the butterfly flowers!",
    "Richard and Bio shared a big, happy hug. You stayed calm and asked for help, said Ranger June. You were very brave!",
    "Ranger June walked them home along the lantern-lit trail, as the first stars twinkled through the trees.",
    "That night, Bio slept over in Richard's cozy tree hollow. Ranger June waved goodnight, and the two friends snuggled close and drifted off to sleep."
  ]
},
{
  "id": "gavin-the-goose-and-his-dinosaur-friend",
  "title": "Gavin the Goose and His Dinosaur Friend",
  "category": "Animal Friends",
  "description": "Gavin the little goose is lonely by his quiet pond until Fairy Marigold pops out of an old tree trunk and gives him a big, gentle dinosaur friend named Daniel, and the two play happily ever after.",
  "keywords": [
    "gavin",
    "goose",
    "little goose",
    "daniel",
    "dinosaur",
    "friendly dinosaur",
    "fairy",
    "fairy marigold",
    "marigold",
    "wish",
    "lonely",
    "new friend",
    "best friend",
    "pond",
    "tree trunk",
    "sparkles",
    "hide-and-seek",
    "fireflies",
    "animal friends",
    "goodnight"
  ],
  "cover": "assets/books/gavin-the-goose-and-his-dinosaur-friend/cover.webp",
  "pages": [
    "assets/books/gavin-the-goose-and-his-dinosaur-friend/page-01.webp",
    "assets/books/gavin-the-goose-and-his-dinosaur-friend/page-02.webp",
    "assets/books/gavin-the-goose-and-his-dinosaur-friend/page-03.webp",
    "assets/books/gavin-the-goose-and-his-dinosaur-friend/page-04.webp",
    "assets/books/gavin-the-goose-and-his-dinosaur-friend/page-05.webp",
    "assets/books/gavin-the-goose-and-his-dinosaur-friend/page-06.webp",
    "assets/books/gavin-the-goose-and-his-dinosaur-friend/page-07.webp",
    "assets/books/gavin-the-goose-and-his-dinosaur-friend/page-08.webp",
    "assets/books/gavin-the-goose-and-his-dinosaur-friend/page-09.webp",
    "assets/books/gavin-the-goose-and-his-dinosaur-friend/page-10.webp",
    "assets/books/gavin-the-goose-and-his-dinosaur-friend/page-11.webp",
    "assets/books/gavin-the-goose-and-his-dinosaur-friend/page-12.webp",
    "assets/books/gavin-the-goose-and-his-dinosaur-friend/page-13.webp",
    "assets/books/gavin-the-goose-and-his-dinosaur-friend/page-14.webp",
    "assets/books/gavin-the-goose-and-his-dinosaur-friend/page-15.webp"
  ],
  "narration": [
    "By a quiet little pond lived a little goose named Gavin, with soft white feathers and a bright orange beak.",
    "Every morning Gavin waddled all around the pond, but there was no one to play with. He felt very lonely.",
    "He tried to play tag with the dragonflies, but they zipped away much too fast.",
    "He tried to splash with the frogs, but they hopped away with a plip and a plop.",
    "Gavin sat down by a big old tree trunk and gave a tiny, sad honk. I wish I had a friend, he whispered.",
    "Then, pop! Out of the old tree trunk popped a tiny fairy, with shimmery wings and a swirl of golden sparkles.",
    "Hello, Gavin! I'm Fairy Marigold, she said with a smile. I heard your wish, and I know just what to do.",
    "Fairy Marigold waved her little wand. The sparkles swirled and twirled, round and round, bigger and bigger.",
    "When the sparkles floated away, there stood a big, gentle dinosaur with a long neck and a kind smile. Hi, I'm Daniel, he said.",
    "Gavin felt a little shy. But Daniel smiled his kindest smile and asked, Will you be my friend? Gavin flapped his wings and honked, Yes!",
    "They played hide-and-seek around the trees. Daniel was much too big to hide, and Gavin giggled and giggled.",
    "Down by the pond, Daniel bent his long neck down low. Splish, splash! Gavin flapped in the water and made Daniel giggle.",
    "Fairy Marigold sprinkled sparkles over the water, and the two friends splashed and laughed together.",
    "When the sun went down, they watched the fireflies twinkle, and Gavin cuddled up close to his big new friend.",
    "That night, Gavin snuggled up close to Daniel by the old tree. Goodnight, whispered Fairy Marigold. And every day after that, the two friends played happily ever after."
  ]
},
{
  "id": "arlo-the-little-snowmobile-and-the-snowy-lantern-path",
  "title": "Arlo the Little Snowmobile and the Snowy Lantern Path",
  "category": "Snow Vehicles",
  "description": "Arlo the little snowmobile and his friend Odette, a little arctic fox, follow the snowy lantern path to Grandma's starlight supper, finding each little lantern hidden under the fresh snow. Goodnight, snowy lantern path.",
  "keywords": [
    "arlo",
    "snowmobile",
    "little snowmobile",
    "odette",
    "arctic fox",
    "grandma",
    "snow",
    "lantern",
    "lantern path",
    "snowy lantern path",
    "starlight supper",
    "cocoa",
    "snow vehicles",
    "goodnight"
  ],
  "cover": "assets/books/arlo-the-little-snowmobile-and-the-snowy-lantern-path/cover.webp",
  "pages": [
    "assets/books/arlo-the-little-snowmobile-and-the-snowy-lantern-path/page-01.webp",
    "assets/books/arlo-the-little-snowmobile-and-the-snowy-lantern-path/page-02.webp",
    "assets/books/arlo-the-little-snowmobile-and-the-snowy-lantern-path/page-03.webp",
    "assets/books/arlo-the-little-snowmobile-and-the-snowy-lantern-path/page-04.webp",
    "assets/books/arlo-the-little-snowmobile-and-the-snowy-lantern-path/page-05.webp",
    "assets/books/arlo-the-little-snowmobile-and-the-snowy-lantern-path/page-06.webp",
    "assets/books/arlo-the-little-snowmobile-and-the-snowy-lantern-path/page-07.webp",
    "assets/books/arlo-the-little-snowmobile-and-the-snowy-lantern-path/page-08.webp",
    "assets/books/arlo-the-little-snowmobile-and-the-snowy-lantern-path/page-09.webp",
    "assets/books/arlo-the-little-snowmobile-and-the-snowy-lantern-path/page-10.webp",
    "assets/books/arlo-the-little-snowmobile-and-the-snowy-lantern-path/page-11.webp",
    "assets/books/arlo-the-little-snowmobile-and-the-snowy-lantern-path/page-12.webp",
    "assets/books/arlo-the-little-snowmobile-and-the-snowy-lantern-path/page-13.webp",
    "assets/books/arlo-the-little-snowmobile-and-the-snowy-lantern-path/page-14.webp",
    "assets/books/arlo-the-little-snowmobile-and-the-snowy-lantern-path/page-15.webp"
  ],
  "narration": [
    "As the sun set behind the snowy hills, Arlo the little snowmobile rested beside his cozy log cabin.",
    "Arlo loved the quiet winter evenings, when soft snowflakes drifted down and the pine trees turned silver.",
    "His friend Odette, a little white arctic fox, came trotting through the snow with a happy smile.",
    "“Tonight is Grandma’s starlight supper,” said Odette. “Will you ride with me along the lantern path?”",
    "“I would love to,” said Arlo, and he switched on his warm golden headlight.",
    "But fresh snow had fallen all afternoon, and the little lantern posts were hidden under soft white caps.",
    "“Oh,” said Odette, looking down the snowy trail. “How will we find the way to Grandma’s den?”",
    "“We can look together,” said Arlo. “Let’s go slowly and watch for little golden glows.”",
    "Swish, swish went Arlo’s track through the snow, and Odette padded softly beside him.",
    "There! A warm golden glow peeked out from under a snowy cap beside the trail.",
    "Odette gently brushed away the snow with her fluffy tail, and the little lantern twinkled hello.",
    "One by one, they found each lantern glowing under the snow, and the path shone gold all the way.",
    "At last, Grandma’s den appeared beneath the hill, with warm light spilling from her round little door.",
    "Grandma hugged Odette, thanked Arlo, and shared warm cocoa while the first stars twinkled overhead.",
    "Then Arlo parked beside the den, Odette curled up in the snow, and everyone whispered, “Goodnight, snowy lantern path.”"
  ]
}
];

stories.forEach(story=>{ if(!Array.isArray(story.narration)) story.narration=[]; });

const $ = id => document.getElementById(id);
let selectedCategory = 'all';
let activeStory = null;
let currentPage = 0; // -1 cover, 0-14 pages
let touchStartX = null;
let visibleStories = stories;
let libraryScrollY = 0;
let timerInterval = null;
const speechSupported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
let narrationUtterance = null;
let narrationActive = false;
let narrationPaused = false;
let narrationPreparing = false;
let readAlongEnabled = false;
let readAlongStoryId = null;
let narrationGeneration = 0;
let selectedNarrationVoice = null;
let narrationVoicePromise = null;
let resolveNarrationVoice = null;
let availableNarrationVoices = [];
let narrationVoicesLogged = false;
let narrationVoiceLocked = false;
let pageRenderGeneration = 0;
// Pre-made narration audio (one MP3 per page) for stories listed in assets/narration/manifest.json.
// Stories without audio keep using the browser voice below.
const NARRATION_AUDIO_ROOT = 'assets/narration';
let narrationAudioManifest = null;
const narrationAudioElement = typeof Audio==='function' ? new Audio() : null;
const narrationAudioBlobs = new Map();
const narrationAudioFailed = new Set();
let narrationAudioActive = false;
const narrationAudioManifestReady = (narrationAudioElement ? fetch(`${NARRATION_AUDIO_ROOT}/manifest.json`) : Promise.reject())
  .then(response=>response.ok ? response.json() : null)
  .then(manifest=>{ narrationAudioManifest=manifest && typeof manifest.stories==='object' ? manifest : null; if(activeStory) updateNarrationControls(); })
  .catch(()=>{});
const storage = {
  favorites: 'nolan:favorites',
  fontSize: 'nolan:font-size',
  highContrast: 'nolan:high-contrast',
  timerMinutes: 'nolan:timer-minutes',
  timerEndsAt: 'nolan:timer-ends-at',
  narratorVoiceURI: 'nolan:narratorVoiceURI',
  narratorVoiceWasUserSelected: 'nolan:narratorVoiceWasUserSelected',
  legacyNarrationVoiceURI: 'nolan:narration-voice-uri',
  narrationRate: 'nolan:narration-rate',
  narrationPitch: 'nolan:narration-pitch',
  narrationVolume: 'nolan:narration-volume'
};

function readNarratorPreference(){
  let voiceURI=localStorage.getItem(storage.narratorVoiceURI) || '';
  const storedUserSelection=localStorage.getItem(storage.narratorVoiceWasUserSelected);
  let wasUserSelected=storedUserSelection==='true';
  const legacyVoiceURI=localStorage.getItem(storage.legacyNarrationVoiceURI) || '';
  if(!voiceURI && legacyVoiceURI){
    voiceURI=legacyVoiceURI;
    wasUserSelected=false;
    localStorage.setItem(storage.narratorVoiceURI,voiceURI);
    localStorage.setItem(storage.narratorVoiceWasUserSelected,'false');
  }
  if(voiceURI && storedUserSelection===null) localStorage.setItem(storage.narratorVoiceWasUserSelected,'false');
  if(!voiceURI){
    wasUserSelected=false;
    localStorage.removeItem(storage.narratorVoiceWasUserSelected);
  }
  if(legacyVoiceURI) localStorage.removeItem(storage.legacyNarrationVoiceURI);
  return {voiceURI,wasUserSelected};
}

let narratorPreference=readNarratorPreference();

const SPEECH_SOUND_PRONUNCIATIONS = Object.freeze([
  {pattern:/\bvro{2,}m+\b/gi, replacement:'vroom'},
  {pattern:/\brumbl(e{2,})\b/gi, replacement:'rumble'},
  {pattern:/\bbe{3,}p\b/gi, replacement:'beep'},
  {pattern:/\b(?:honk{2,}|ho{2,}nk)\b/gi, replacement:'honk'},
  {pattern:/\b(?:zo{3,}m|zoom{2,})\b/gi, replacement:'zoom'},
  {pattern:/\bscre{3,}ch\b/gi, replacement:'screech'},
  {pattern:/\b(?:spla{3,}sh|splash{2,})\b/gi, replacement:'splash'},
  {pattern:/\bcru{3,}nch\b/gi, replacement:'crunch'},
  {pattern:/\bratatata\b/gi, replacement:'rat-a-tat-a'}
]);
const VOICE_QUALITY_INDICATORS = Object.freeze(['natural','neural','premium','online','enhanced']);

function readFavorites(){
  try {
    const saved = JSON.parse(localStorage.getItem(storage.favorites) || '[]');
    return new Set(Array.isArray(saved) ? saved.filter(id=>stories.some(story=>story.id===id)) : []);
  } catch { return new Set(); }
}

let favoriteIds = readFavorites();
let fontSize = localStorage.getItem(storage.fontSize)==='large' ? 'large' : 'normal';
let highContrast = localStorage.getItem(storage.highContrast)==='true';
let timerEndsAt = Number(localStorage.getItem(storage.timerEndsAt)) || 0;

function storedNarrationSetting(key,fallback,min,max){
  const storedValue=localStorage.getItem(key);
  if(storedValue===null) return fallback;
  const value=Number(storedValue);
  return Number.isFinite(value) && value>=min && value<=max ? value : fallback;
}

const narrationSettings = {
  rate: storedNarrationSetting(storage.narrationRate,.9,.5,2),
  pitch: storedNarrationSetting(storage.narrationPitch,1,0,2),
  volume: storedNarrationSetting(storage.narrationVolume,1,0,1)
};

function showView(view){
  if(view!=='reader') stopNarration({disableReadAlong:true});
  if (window.JasperQuizmo) window.JasperQuizmo.leave();
  if (window.NolanGames) window.NolanGames.leave();
  if (window.NolanVideos) window.NolanVideos.close();
  document.getElementById('storiesTab').setAttribute('aria-selected', String(!['games','videos','quizmo'].includes(view)));
  document.getElementById('videosTab').setAttribute('aria-selected', String(view==='videos'));
  document.getElementById('gamesTab').setAttribute('aria-selected', String(view==='games'));
  document.getElementById('quizmoTab').setAttribute('aria-selected', String(view==='quizmo'));
  ['library','reader','finished','games','videos','quizmo'].forEach(name=>$(`${name}View`).classList.toggle('active', view===name));
  window.scrollTo(0,0);
}

function returnToLibrary(){
  showView('library');
  renderLibrary();
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    if($('libraryView').classList.contains('active')) window.scrollTo(0,libraryScrollY);
  }));
}

function getCurrentNarrationText(){
  if(!activeStory || currentPage<0 || !Array.isArray(activeStory.narration)) return '';
  const text=activeStory.narration[currentPage];
  return typeof text==='string' ? text.trim() : '';
}

function narrationAudioPath(story=activeStory,page=currentPage){
  const entry=narrationAudioManifest?.stories?.[story?.id];
  if(!narrationAudioElement || !entry || page<0 || page>=Number(entry.pages)) return '';
  const path=`${NARRATION_AUDIO_ROOT}/${story.id}/p${page+1}.mp3`;
  return narrationAudioFailed.has(path) ? '' : path;
}

function hasNarrationAudio(){ return Boolean(narrationAudioPath()); }

function loadNarrationAudio(path){
  if(!narrationAudioBlobs.has(path)){
    // Fetch the whole file (no Range request) so the service worker can cache it, then play a blob URL.
    const pending=fetch(path)
      .then(response=>{ if(!response.ok) throw new Error(`Narration audio HTTP ${response.status}`); return response.arrayBuffer(); })
      .then(buffer=>URL.createObjectURL(new Blob([buffer],{type:'audio/mpeg'})))
      .catch(error=>{ narrationAudioBlobs.delete(path); throw error; });
    narrationAudioBlobs.set(path,pending);
  }
  return narrationAudioBlobs.get(path);
}

function preloadNarrationAudio(){
  if(!activeStory) return;
  const prefix=`${NARRATION_AUDIO_ROOT}/${activeStory.id}/`;
  for(const [path,pending] of narrationAudioBlobs){
    if(!path.startsWith(prefix)){ narrationAudioBlobs.delete(path); pending.then(url=>URL.revokeObjectURL(url)).catch(()=>{}); }
  }
  [0,1].forEach(delta=>{ const path=narrationAudioPath(activeStory,currentPage+delta); if(path) loadNarrationAudio(path).catch(()=>{}); });
}

async function playNarrationAudio(path){
  stopNarration();
  const generation=narrationGeneration;
  const storyId=activeStory?.id;
  const page=currentPage;
  const audio=narrationAudioElement;
  const isCurrent=()=>narrationGeneration===generation && activeStory?.id===storyId && currentPage===page;
  const fallBackToBrowserVoice=()=>{
    narrationAudioFailed.add(path);
    narrationAudioActive=false;
    narrationActive=false;
    narrationPaused=false;
    narrationPreparing=false;
    readCurrentPage({enableReadAlong:false});
  };
  narrationPreparing=true;
  setNarrationState('Preparing voice…');
  updateNarrationControls();
  let src;
  try{ src=await loadNarrationAudio(path); }
  catch{ if(isCurrent()) fallBackToBrowserVoice(); return; }
  if(!isCurrent()) return;
  narrationPreparing=false;
  audio.onended=()=>{ if(isCurrent()){ narrationAudioActive=false; narrationActive=false; narrationPaused=false; setNarrationState('Ready'); updateNarrationControls(); } };
  audio.onerror=()=>{ if(isCurrent() && narrationAudioActive) fallBackToBrowserVoice(); };
  if(audio.src!==src) audio.src=src;
  audio.currentTime=0;
  audio.volume=narrationSettings.volume;
  narrationAudioActive=true;
  narrationActive=true;
  narrationPaused=false;
  setNarrationState('Reading');
  updateNarrationControls();
  try{ await audio.play(); }
  catch(error){
    if(!isCurrent()) return;
    if(error?.name==='NotAllowedError'){
      narrationAudioActive=false;
      narrationActive=false;
      setNarrationState('Tap Read page to listen');
      updateNarrationControls();
      return;
    }
    fallBackToBrowserVoice();
  }
}

function setNarrationState(state){
  $('narrationStatus').textContent=state;
}

function updateNarrationControls(){
  const hasText=Boolean(getCurrentNarrationText());
  const canNarrate=speechSupported || hasNarrationAudio();
  $('readPageButton').disabled=!canNarrate || !hasText;
  $('pauseNarrationButton').disabled=!canNarrate || !hasText || !narrationActive;
  $('restartNarrationButton').disabled=!canNarrate || !hasText;
  $('stopNarrationButton').disabled=!canNarrate || (!narrationActive && !narrationPreparing && !readAlongEnabled);
  $('narrationUnsupported').hidden=canNarrate;
  $('narrationUnavailable').hidden=!canNarrate || currentPage<0 || hasText;
}

function prepareSpeechText(displayText){
  return SPEECH_SOUND_PRONUNCIATIONS.reduce(
    (speechText,rule)=>speechText.replace(rule.pattern,rule.replacement),
    String(displayText || '')
  );
}

function isEnglishVoice(voice){
  return /^en(?:[-_]|$)/i.test(voice?.lang || '');
}

function isUsEnglishVoice(voice){
  return /^en[-_]us$/i.test(voice?.lang || '');
}

function voiceIdentity(voice){
  return `${voice?.name || ''} ${voice?.voiceURI || ''}`.toLowerCase();
}

function isMockVoice(voice){
  return /(?:^|\s)mock:/i.test(`${voice?.name || ''} ${voice?.voiceURI || ''}`);
}

function filterBrowserVoices(voices){
  return Array.from(voices || []).filter(voice=>voice && !isMockVoice(voice));
}

function findAriaVoice(voices){
  return voices.find(voice=>isEnglishVoice(voice) && voiceIdentity(voice).includes('aria')) || null;
}

function chooseNarrationVoice(voices,{voiceURI='',wasUserSelected=false}={}){
  const browserVoices=filterBrowserVoices(voices);
  const savedVoice=browserVoices.find(voice=>voice.voiceURI===voiceURI);
  if(wasUserSelected && savedVoice) return savedVoice;
  const englishVoices=browserVoices.filter(isEnglishVoice);
  return findAriaVoice(englishVoices)
    || englishVoices.find(voice=>isUsEnglishVoice(voice) && VOICE_QUALITY_INDICATORS.some(indicator=>voiceIdentity(voice).includes(indicator)))
    || englishVoices.find(isUsEnglishVoice)
    || englishVoices[0]
    || browserVoices.find(voice=>voice.default)
    || browserVoices[0]
    || null;
}

function clearNarratorPreference(){
  localStorage.removeItem(storage.narratorVoiceURI);
  localStorage.removeItem(storage.narratorVoiceWasUserSelected);
  localStorage.removeItem(storage.legacyNarrationVoiceURI);
  narratorPreference={voiceURI:'',wasUserSelected:false};
}

function saveNarratorPreference(voice,wasUserSelected){
  narratorPreference={voiceURI:voice.voiceURI,wasUserSelected:Boolean(wasUserSelected)};
  localStorage.setItem(storage.narratorVoiceURI,voice.voiceURI);
  localStorage.setItem(storage.narratorVoiceWasUserSelected,String(Boolean(wasUserSelected)));
}

function logNarrationVoicesOnce(voices){
  if(narrationVoicesLogged || !voices.length) return;
  narrationVoicesLogged=true;
  console.info('Available speech synthesis voices',voices.map(voice=>({
    name:voice.name,
    voiceURI:voice.voiceURI,
    language:voice.lang,
    localService:Boolean(voice.localService),
    default:Boolean(voice.default)
  })));
}

function refreshNarratorSelector(){
  const englishVoices=availableNarrationVoices.filter(isEnglishVoice);
  const ariaVoice=findAriaVoice(englishVoices);
  const control=$('narratorControl');
  const select=$('narratorSelect');
  control.hidden=!speechSupported;
  select.disabled=!englishVoices.length;
  const options=englishVoices.map(voice=>{
    const option=document.createElement('option');
    option.value=voice.voiceURI;
    const isActive=selectedNarrationVoice?.voiceURI===voice.voiceURI;
    option.textContent=`${voice.name} — ${voice.lang}${isActive?' — Active':''}`;
    return option;
  });
  if(!options.length){
    const option=document.createElement('option');
    option.textContent='No English voices available';
    options.push(option);
  }
  select.replaceChildren(...options);
  if(selectedNarrationVoice && englishVoices.some(voice=>voice.voiceURI===selectedNarrationVoice.voiceURI)){
    select.value=selectedNarrationVoice.voiceURI;
  }
  $('ariaAvailability').textContent=ariaVoice ? `Aria detected: ${ariaVoice.name}` : 'Aria not available in this browser';
  const voice=selectedNarrationVoice;
  $('narratorDiagnosticText').textContent=voice
    ? `Selected: ${voice.name} | voiceURI: ${voice.voiceURI} | Language: ${voice.lang || 'unknown'} | localService: ${Boolean(voice.localService)} | Selection: ${narratorPreference.wasUserSelected?'user-selected':'automatic'} | English voices: ${englishVoices.length} | Aria detected: ${ariaVoice?'yes':'no'}`
    : `Selected: none | English voices: ${englishVoices.length} | Aria detected: ${ariaVoice?'yes':'no'}`;
}

function setSelectedNarrationVoice(voice,{wasUserSelected=false,persist=true}={}){
  if(!voice) return null;
  selectedNarrationVoice=voice;
  if(persist) saveNarratorPreference(voice,wasUserSelected);
  if(resolveNarrationVoice){
    resolveNarrationVoice(voice);
    resolveNarrationVoice=null;
  }
  refreshNarratorSelector();
  return voice;
}

function selectNarrationVoiceFromAvailable(){
  if(!speechSupported) return null;
  availableNarrationVoices=filterBrowserVoices(window.speechSynthesis.getVoices());
  logNarrationVoicesOnce(availableNarrationVoices);
  if(selectedNarrationVoice && narrationVoiceLocked){
    refreshNarratorSelector();
    return selectedNarrationVoice;
  }
  if(availableNarrationVoices.length && narratorPreference.voiceURI && !availableNarrationVoices.some(voice=>voice.voiceURI===narratorPreference.voiceURI)){
    clearNarratorPreference();
  }
  const voice=chooseNarrationVoice(availableNarrationVoices,narratorPreference);
  if(!voice){
    selectedNarrationVoice=null;
    refreshNarratorSelector();
    return null;
  }
  return setSelectedNarrationVoice(voice,{wasUserSelected:narratorPreference.wasUserSelected});
}

function initializeNarrationVoice(){
  if(!speechSupported) return Promise.resolve(null);
  const availableVoice=selectNarrationVoiceFromAvailable();
  if(availableVoice) return Promise.resolve(availableVoice);
  if(!narrationVoicePromise){
    narrationVoicePromise=new Promise(resolve=>{ resolveNarrationVoice=resolve; });
  }
  return Promise.race([
    narrationVoicePromise,
    new Promise(resolve=>setTimeout(()=>resolve(null),3000))
  ]);
}

if(speechSupported){
  window.speechSynthesis.addEventListener('voiceschanged',()=>{
    selectNarrationVoiceFromAvailable();
  });
}

function chooseNarratorFromSelector(event){
  const voice=availableNarrationVoices.find(candidate=>isEnglishVoice(candidate) && candidate.voiceURI===event.target.value);
  if(!voice) return;
  stopNarration({disableReadAlong:true});
  narrationVoiceLocked=false;
  setSelectedNarrationVoice(voice,{wasUserSelected:true});
}

function resetNarrator(){
  stopNarration({disableReadAlong:true});
  narrationVoiceLocked=false;
  selectedNarrationVoice=null;
  narrationVoicePromise=null;
  resolveNarrationVoice=null;
  clearNarratorPreference();
  selectNarrationVoiceFromAvailable();
}

function stopNarration({disableReadAlong=false}={}){
  narrationGeneration++;
  if(disableReadAlong){
    readAlongEnabled=false;
    readAlongStoryId=null;
  }
  const hadNarration=narrationActive || narrationUtterance;
  if(narrationAudioElement && (narrationAudioActive || !narrationAudioElement.paused)) narrationAudioElement.pause();
  narrationAudioActive=false;
  narrationUtterance=null;
  narrationActive=false;
  narrationPaused=false;
  narrationPreparing=false;
  if(speechSupported && (hadNarration || window.speechSynthesis.speaking || window.speechSynthesis.pending)) window.speechSynthesis.cancel();
  setNarrationState('Ready');
  updateNarrationControls();
}

async function readCurrentPage({enableReadAlong=true}={}){
  if(enableReadAlong && activeStory){
    readAlongEnabled=true;
    readAlongStoryId=activeStory.id;
  }
  const text=getCurrentNarrationText();
  if(text && narrationAudioElement && !narrationAudioManifest){
    const waitingStoryId=activeStory?.id;
    const waitingPage=currentPage;
    await Promise.race([narrationAudioManifestReady,new Promise(resolve=>setTimeout(resolve,1500))]);
    if(activeStory?.id!==waitingStoryId || currentPage!==waitingPage) return;
  }
  const audioPath=text ? narrationAudioPath() : '';
  if(audioPath){ await playNarrationAudio(audioPath); return; }
  if(!speechSupported || !text){ updateNarrationControls(); return; }
  stopNarration();
  const generation=narrationGeneration;
  const storyId=activeStory?.id;
  const page=currentPage;
  narrationPreparing=true;
  setNarrationState('Preparing voice…');
  updateNarrationControls();
  const voice=await initializeNarrationVoice();
  if(!voice){
    narrationPreparing=false;
    if(
      narrationGeneration===generation
      && activeStory?.id===storyId
      && currentPage===page
    ){
      setNarrationState('No narrator voices available');
      updateNarrationControls();
    }
    return;
  }
  if(
    narrationGeneration!==generation
    || activeStory?.id!==storyId
    || currentPage!==page
  ) return;
  narrationVoiceLocked=true;
  narrationPreparing=false;
  const packageSpeechText=Array.isArray(activeStory?.speechText) ? activeStory.speechText[page] : text;
  const utterance=new SpeechSynthesisUtterance(prepareSpeechText(packageSpeechText || text));
  utterance.lang=voice.lang || 'en-US';
  utterance.rate=narrationSettings.rate;
  utterance.pitch=narrationSettings.pitch;
  utterance.volume=narrationSettings.volume;
  utterance.voice=voice;
  narrationUtterance=utterance;
  narrationActive=true;
  narrationPaused=false;
  utterance.onstart=()=>{ if(narrationGeneration===generation && narrationUtterance===utterance){ setNarrationState('Reading'); updateNarrationControls(); } };
  utterance.onpause=()=>{ if(narrationGeneration===generation && narrationUtterance===utterance){ narrationPaused=true; setNarrationState('Paused'); updateNarrationControls(); } };
  utterance.onresume=()=>{ if(narrationGeneration===generation && narrationUtterance===utterance){ narrationPaused=false; setNarrationState('Reading'); updateNarrationControls(); } };
  utterance.onend=()=>{ if(narrationGeneration===generation && narrationUtterance===utterance){ narrationUtterance=null; narrationActive=false; narrationPaused=false; setNarrationState('Ready'); updateNarrationControls(); } };
  utterance.onerror=()=>{ if(narrationGeneration===generation && narrationUtterance===utterance){ narrationUtterance=null; narrationActive=false; narrationPaused=false; setNarrationState('Ready'); updateNarrationControls(); } };
  setNarrationState('Reading');
  updateNarrationControls();
  window.speechSynthesis.speak(utterance);
}

function pauseOrResumeNarration(){
  if(narrationAudioActive && narrationActive){
    if(narrationPaused){
      narrationAudioElement.play().catch(()=>{});
      narrationPaused=false;
      setNarrationState('Reading');
    } else {
      narrationAudioElement.pause();
      narrationPaused=true;
      setNarrationState('Paused');
    }
    updateNarrationControls();
    return;
  }
  if(!speechSupported || !narrationActive) return;
  if(narrationPaused){
    window.speechSynthesis.resume();
    narrationPaused=false;
    setNarrationState('Reading');
  } else {
    window.speechSynthesis.pause();
    narrationPaused=true;
    setNarrationState('Paused');
  }
  updateNarrationControls();
}

function restartCurrentPageNarration(){
  const storyId=activeStory?.id;
  const page=currentPage;
  if((!speechSupported && !hasNarrationAudio()) || !getCurrentNarrationText()) return;
  stopNarration();
  setTimeout(()=>{ if(activeStory?.id===storyId && currentPage===page) readCurrentPage({enableReadAlong:false}); },0);
}

function isFavorite(story){ return favoriteIds.has(story.id); }
function saveFavorites(){ localStorage.setItem(storage.favorites,JSON.stringify([...favoriteIds])); }

function toggleFavorite(id){
  if(favoriteIds.has(id)) favoriteIds.delete(id); else favoriteIds.add(id);
  saveFavorites();
  renderLibrary();
}

function renderCategoryCounts(){
  const countFor = category => stories.filter(story=>story.category===category).length;
  [['Emergency Vehicles','emergencyCount'],['Construction Vehicles','constructionCount'],['Monster Jam','monsterCount'],['Race Cars','raceCarsCount']].forEach(([category,id])=>{
    const count=countFor(category);
    $(id).textContent=`${count} ${count===1?'story':'stories'} available`;
  });
}

function renderLibrary(){
  const last = stories.find(s=>s.id===localStorage.getItem('nolan:lastStory') && localStorage.getItem(`progress:${s.id}`)!==null) || Array.from({length:localStorage.length},(_,i)=>localStorage.key(i)).reverse().filter(k=>k.startsWith('progress:')).map(k=>stories.find(s=>`progress:${s.id}`===k)).find(Boolean);
  const strip=$('keepReading'); strip.hidden=!last;
  if(last){const page=Math.max(0,Number(localStorage.getItem(`progress:${last.id}`))||0);strip.innerHTML=`<img src="${last.cover}" alt=""><div><small>KEEP READING</small><strong>${last.title}</strong><span>Page ${page+1} of 15</span></div><button type="button">▶ Continue</button>`;strip.querySelector('button').onclick=()=>openStory(last.id);}
  const chips=document.querySelector('.category-tabs');chips.insertBefore(chips.querySelector('[data-category="favorites"]'),chips.children[1]);
  chips.querySelectorAll('button').forEach(b=>{const c=b.dataset.category;const n=stories.filter(s=>c==='all'||(c==='favorites'?isFavorite(s):s.category===c)).length;b.dataset.label ||= b.textContent;b.innerHTML=`${b.dataset.label} <small>${n}</small>`;});

  const q = $('searchInput').value.trim().toLowerCase();
  visibleStories = stories.filter(story => {
    const categoryMatch = selectedCategory==='all' || (selectedCategory==='favorites' ? isFavorite(story) : story.category===selectedCategory);
    const haystack = [story.title,story.category,story.description,...story.keywords].join(' ').toLowerCase();
    return categoryMatch && (!q || haystack.includes(q));
  });
  $('storyGrid').innerHTML = visibleStories.map(story => `
    <article class="story-card">
      <div class="cover-wrap"><img src="${story.cover}" alt="Cover of ${story.title}"></div>
      <div class="story-info">
        <span class="story-category">${story.category}</span>
        <h3>${story.title}</h3><p>${story.description}</p>
        <div class="story-meta"><span>📖 ${story.pages.length} pages</span><span>🌙 About 5 min</span></div>
        <div class="card-actions">
          <button class="favorite-button" type="button" data-favorite="${story.id}" aria-pressed="${isFavorite(story)}">${isFavorite(story)?'★ Favorited':'☆ Favorite'}</button>
          <button class="read-button" type="button" data-story="${story.id}">${getProgressLabel(story)}</button>
        </div>
      </div>
    </article>`).join('');
  $('sectionNote').hidden = selectedCategory!=='Monster Jam';
  $('storyCount').textContent = `${visibleStories.length} ${visibleStories.length===1?'story':'stories'}`;
  $('emptyState').hidden = visibleStories.length>0;
  document.querySelectorAll('.read-button').forEach(button=>button.addEventListener('click',()=>openStory(button.dataset.story)));
  document.querySelectorAll('.favorite-button').forEach(button=>button.addEventListener('click',()=>toggleFavorite(button.dataset.favorite)));
  renderCategoryCounts();
}

function getProgressLabel(story){
  const saved = Number(localStorage.getItem(`progress:${story.id}`) ?? NaN);
  return Number.isFinite(saved) && saved>=0 && saved<story.pages.length ? `Continue from page ${saved+1}` : 'Read tonight';
}

function openStory(id){
  stopNarration({disableReadAlong:true});
  const story = stories.find(item=>item.id===id);
  if(!story) return;
  if($('libraryView').classList.contains('active')) libraryScrollY=window.scrollY;
  activeStory = story;
  localStorage.setItem("nolan:lastStory",id);
  const saved = Number(localStorage.getItem(`progress:${id}`) ?? NaN);
  currentPage = Number.isFinite(saved) && saved>=0 && saved<activeStory.pages.length ? saved : -1;
  $('readerTitle').textContent = activeStory.title;
  showView('reader');
  renderPage();
  setTimeout(()=>$('bookStage').focus(),100);
}

function renderPage({autoRead=false}={}){
  if(!activeStory) return;
  stopNarration();
  const renderGeneration=++pageRenderGeneration;
  const renderedStoryId=activeStory.id;
  const renderedPage=currentPage;
  const isCover=currentPage===-1;
  const src=isCover?activeStory.cover:activeStory.pages[currentPage];
  $('loadingIndicator').style.display='block';
  $('pageImage').style.opacity='.35';
  let renderSettled=false;
  const finishRender=()=>{
    if(renderSettled || renderGeneration!==pageRenderGeneration) return;
    renderSettled=true;
    $('loadingIndicator').style.display='none';
    $('pageImage').style.opacity='1';
    if(autoRead) setTimeout(()=>{
      if(
        renderGeneration===pageRenderGeneration
        && activeStory?.id===renderedStoryId
        && currentPage===renderedPage
        && readAlongEnabled
        && readAlongStoryId===renderedStoryId
      ) readCurrentPage({enableReadAlong:false});
    },0);
  };
  $('pageImage').onload=finishRender;
  $('pageImage').onerror=finishRender;
  $('pageImage').src=src;
  $('pageImage').alt=isCover?`Cover of ${activeStory.title}`:`${activeStory.title}, page ${currentPage+1}`;
  $('pageCounter').textContent=isCover?'Cover':`Page ${currentPage+1} of ${activeStory.pages.length}`;
  $('prevButton').disabled=isCover;
  $('prevOverlay').disabled=isCover;
  const atEnd=currentPage===activeStory.pages.length-1;
  $('nextButton').textContent=atEnd?'Finish ✓':'Next →';
  $('progressFill').style.width=`${isCover?0:((currentPage+1)/activeStory.pages.length)*100}%`;
  if(!isCover) localStorage.setItem(`progress:${activeStory.id}`,currentPage);
  updateNarrationControls();
  preloadNearby();
  preloadNarrationAudio();
}

function nextPage(){
  if(!activeStory) return;
  if(currentPage<activeStory.pages.length-1){
    const autoRead=readAlongEnabled && readAlongStoryId===activeStory.id;
    currentPage++;
    renderPage({autoRead});
  }
  else { localStorage.removeItem(`progress:${activeStory.id}`); finishStorytime('story'); }
}

function prevPage(){ if(currentPage>-1){ currentPage--; renderPage(); } }

function preloadNearby(){
  [-1,1].forEach(delta=>{const page=currentPage+delta;if(page>=0&&page<activeStory.pages.length){const image=new Image();image.src=activeStory.pages[page];}});
}

function finishStorytime(reason){
  const finishedByTimer=reason==='timer';
  $('finishedTitle').textContent='Storytime is finished';
  $('finishedMessage').textContent=finishedByTimer
    ? 'The gentle timer is done. You can snuggle, say good night, or keep reading whenever you are ready.'
    : 'That was a lovely story. Thank you for sharing a cozy reading moment together.';
  $('readAgainButton').hidden=!activeStory;
  showView('finished');
}

function applyPreferences(){
  document.documentElement.dataset.fontSize=fontSize;
  document.documentElement.dataset.contrast=highContrast ? 'high' : 'normal';
  $('fontSizeSelect').value=fontSize;
  $('contrastToggle').checked=highContrast;
  $('timerSelect').value=localStorage.getItem(storage.timerMinutes) || '0';
}

function openSettings(){
  $('settingsPanel').hidden=false;
  applyPreferences();
  setTimeout(()=>$('closeSettingsButton').focus(),0);
}

function closeSettings(){
  $('settingsPanel').hidden=true;
  $('settingsButton').focus();
}

function formatTimer(milliseconds){
  const seconds=Math.max(0,Math.ceil(milliseconds/1000));
  return `${Math.floor(seconds/60)}:${String(seconds%60).padStart(2,'0')}`;
}

function stopTimer(){
  if(timerInterval) clearInterval(timerInterval);
  timerInterval=null;
  timerEndsAt=0;
  localStorage.removeItem(storage.timerEndsAt);
  $('timerStatus').hidden=true;
}

function updateTimerStatus(){
  if(!timerEndsAt){ $('timerStatus').hidden=true; return; }
  const remaining=timerEndsAt-Date.now();
  if(remaining<=0){ stopTimer(); finishStorytime('timer'); return; }
  $('timerStatus').hidden=false;
  $('timerStatus').textContent=`Timer ${formatTimer(remaining)}`;
}

function startTimer(){
  const minutes=Number($('timerSelect').value);
  localStorage.setItem(storage.timerMinutes,String(minutes));
  stopTimer();
  if(!minutes) return;
  timerEndsAt=Date.now()+minutes*60*1000;
  localStorage.setItem(storage.timerEndsAt,String(timerEndsAt));
  updateTimerStatus();
  timerInterval=setInterval(updateTimerStatus,1000);
  closeSettings();
}

function restoreTimer(){
  if(!timerEndsAt) return;
  updateTimerStatus();
  if(timerEndsAt) timerInterval=setInterval(updateTimerStatus,1000);
}

function resetReadingProgress(){
  if(!window.confirm('Reset reading progress for every story on this device?')) return;
  for(let index=localStorage.length-1;index>=0;index--){
    const key=localStorage.key(index);
    if(key && key.startsWith('progress:')) localStorage.removeItem(key);
  }
  renderLibrary();
}

function resetPreferences(){
  if(!window.confirm('Reset favorites and bedtime settings on this device?')) return;
  stopTimer();
  [storage.favorites,storage.fontSize,storage.highContrast,storage.timerMinutes].forEach(key=>localStorage.removeItem(key));
  favoriteIds=new Set();
  fontSize='normal';
  highContrast=false;
  applyPreferences();
  renderLibrary();
}

$('searchInput').addEventListener('input',renderLibrary);
const snowCategoryTab = document.createElement('button');
snowCategoryTab.className = 'category-tab';
snowCategoryTab.dataset.category = 'Snow Vehicles';
snowCategoryTab.textContent = 'Snow Vehicles';
document.querySelector('.category-tabs').insertBefore(snowCategoryTab, document.querySelector('[data-category="favorites"]'));
const skyCategoryTab = document.createElement('button');
skyCategoryTab.className = 'category-tab';
skyCategoryTab.dataset.category = 'Sky Rides';
skyCategoryTab.textContent = 'Sky Rides';
document.querySelector('.category-tabs').insertBefore(skyCategoryTab, document.querySelector('[data-category="favorites"]'));
const cityServiceCategoryTab = document.createElement('button');
cityServiceCategoryTab.className = 'category-tab';
cityServiceCategoryTab.dataset.category = 'City Service Vehicles';
cityServiceCategoryTab.textContent = 'City Service Vehicles';
document.querySelector('.category-tabs').insertBefore(cityServiceCategoryTab, document.querySelector('[data-category="favorites"]'));
const littleSkeletonCategoryTab = document.createElement('button');
littleSkeletonCategoryTab.className = 'category-tab';
littleSkeletonCategoryTab.dataset.category = 'Little Skeleton';
littleSkeletonCategoryTab.textContent = 'Little Skeleton';
document.querySelector('.category-tabs').insertBefore(littleSkeletonCategoryTab, document.querySelector('[data-category="favorites"]'));
document.querySelectorAll('.category-tab').forEach(tab=>tab.addEventListener('click',()=>{
  selectedCategory=tab.dataset.category;
  document.querySelectorAll('.category-tab').forEach(item=>item.classList.toggle('selected',item===tab));
  $('resultsTitle').textContent=selectedCategory==='all'?'Available stories':selectedCategory==='favorites'?'Favorite stories':selectedCategory;
  renderLibrary();
}));
$('surpriseButton').addEventListener('click',()=>{
  const choices=visibleStories.length?visibleStories:stories;
  openStory(choices[Math.floor(Math.random()*choices.length)].id);
});
$('homeButton').addEventListener('click',()=>{ showView('library'); renderLibrary(); });
$('backButton').addEventListener('click',returnToLibrary);
$('restartButton').addEventListener('click',()=>{ currentPage=-1; renderPage(); });
$('nextButton').addEventListener('click',nextPage); $('nextOverlay').addEventListener('click',nextPage);
$('prevButton').addEventListener('click',prevPage); $('prevOverlay').addEventListener('click',prevPage);
$('readPageButton').addEventListener('click',()=>readCurrentPage());
$('pauseNarrationButton').addEventListener('click',pauseOrResumeNarration);
$('restartNarrationButton').addEventListener('click',restartCurrentPageNarration);
$('stopNarrationButton').addEventListener('click',()=>stopNarration({disableReadAlong:true}));
$('narratorSelect').addEventListener('change',chooseNarratorFromSelector);
$('resetNarratorButton').addEventListener('click',resetNarrator);
$('finishedLibraryButton').addEventListener('click',returnToLibrary);
$('readAgainButton').addEventListener('click',()=>{ if(activeStory) openStory(activeStory.id); });
$('settingsButton').addEventListener('click',openSettings);
$('closeSettingsButton').addEventListener('click',closeSettings);
document.querySelector('[data-close-settings]').addEventListener('click',closeSettings);
$('timerStatus').addEventListener('click',openSettings);
$('fontSizeSelect').addEventListener('change',event=>{ fontSize=event.target.value; localStorage.setItem(storage.fontSize,fontSize); applyPreferences(); });
$('contrastToggle').addEventListener('change',event=>{ highContrast=event.target.checked; localStorage.setItem(storage.highContrast,String(highContrast)); applyPreferences(); });
$('timerSelect').addEventListener('change',event=>localStorage.setItem(storage.timerMinutes,event.target.value));
$('startTimerButton').addEventListener('click',startTimer);
$('resetProgressButton').addEventListener('click',resetReadingProgress);
$('resetPreferencesButton').addEventListener('click',resetPreferences);
$('fullscreenButton').addEventListener('click',async()=>{try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen();}catch{}});
document.addEventListener('keydown',event=>{
  if(!$('settingsPanel').hidden && event.key==='Escape'){ closeSettings(); return; }
  if(!$('readerView').classList.contains('active')) return;
  if(event.target.closest?.('.narration-panel') && event.key!=='Escape') return;
  if(['ArrowRight',' ','Enter'].includes(event.key)){ event.preventDefault(); nextPage(); }
  if(['ArrowLeft','Backspace'].includes(event.key)){ event.preventDefault(); prevPage(); }
  if(event.key==='Escape'&&!document.fullscreenElement) returnToLibrary();
});
$('bookStage').addEventListener('touchstart',event=>touchStartX=event.changedTouches[0].clientX,{passive:true});
$('bookStage').addEventListener('touchend',event=>{if(touchStartX===null)return;const distance=event.changedTouches[0].clientX-touchStartX;if(Math.abs(distance)>55)(distance<0?nextPage:prevPage)();touchStartX=null;},{passive:true});

applyPreferences();
renderLibrary();
restoreTimer();
updateNarrationControls();
if(speechSupported) selectNarrationVoiceFromAvailable();
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(()=>{});

document.getElementById('grownupNarrator').append(document.getElementById('narratorControl'));
