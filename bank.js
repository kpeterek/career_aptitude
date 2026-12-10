/* Question bank: 50 slots, 4 parallel variants per slot (200 questions).
   Each test draws one variant per slot, so every form keeps the same mix of
   question types and the same rise in difficulty. Numeric items have no "o". */
window.BANK = [
/* 1 antonym, easy */ [
{t:"Verbal",q:"Which word means the opposite of EXPAND?",o:["Grow","Contract","Extend","Inflate","Open"],a:1,e:"Contract is the opposite of expand."},
{t:"Verbal",q:"Which word means the opposite of ANCIENT?",o:["Old","Modern","Historic","Aged","Worn"],a:1,e:"Modern is the opposite of ancient."},
{t:"Verbal",q:"Which word means the opposite of ARRIVE?",o:["Come","Reach","Depart","Enter","Land"],a:2,e:"Depart is the opposite of arrive."},
{t:"Verbal",q:"Which word means the opposite of FRAGILE?",o:["Delicate","Sturdy","Brittle","Weak","Thin"],a:1,e:"Sturdy is the opposite of fragile."}],
/* 2 unit price, easy */ [
{t:"Numeric",q:"A pen costs $1.20. How many dollars do 5 pens cost?",a:6,e:"5 × 1.20 = 6.00."},
{t:"Numeric",q:"A notebook costs $2.50. How many dollars do 4 notebooks cost?",a:10,e:"4 × 2.50 = 10.00."},
{t:"Numeric",q:"A ticket costs $7.25. How many dollars do 3 tickets cost?",a:21.75,e:"3 × 7.25 = 21.75."},
{t:"Numeric",q:"A coffee costs $3.40. How many dollars do 5 coffees cost?",a:17,e:"5 × 3.40 = 17.00."}],
/* 3 arithmetic series */ [
{t:"Pattern",q:"What number comes next? 3, 6, 9, 12, ?",a:15,e:"Add 3 each time."},
{t:"Pattern",q:"What number comes next? 5, 10, 15, 20, ?",a:25,e:"Add 5 each time."},
{t:"Pattern",q:"What number comes next? 4, 11, 18, 25, ?",a:32,e:"Add 7 each time."},
{t:"Pattern",q:"What number comes next? 50, 44, 38, 32, ?",a:26,e:"Subtract 6 each time."}],
/* 4 analogy, easy */ [
{t:"Verbal",q:"HAND is to GLOVE as FOOT is to:",o:["Toe","Sock","Leg","Ankle","Walk"],a:1,e:"A glove covers a hand; a sock covers a foot."},
{t:"Verbal",q:"BIRD is to NEST as BEE is to:",o:["Honey","Hive","Flower","Sting","Wing"],a:1,e:"A bird lives in a nest; a bee lives in a hive."},
{t:"Verbal",q:"PEN is to WRITE as KNIFE is to:",o:["Cut","Fork","Sharp","Kitchen","Blade"],a:0,e:"A pen is used to write; a knife is used to cut."},
{t:"Verbal",q:"PUPPY is to DOG as KITTEN is to:",o:["Mouse","Cat","Litter","Fur","Pet"],a:1,e:"A puppy grows into a dog; a kitten grows into a cat."}],
/* 5 odd one out, category */ [
{t:"Verbal",q:"Which word does not belong?",o:["Apple","Pear","Carrot","Plum","Cherry"],a:2,e:"Carrot is a vegetable; the rest are fruit."},
{t:"Verbal",q:"Which word does not belong?",o:["Hammer","Wrench","Screwdriver","Pliers","Carpet"],a:4,e:"Carpet is not a hand tool."},
{t:"Verbal",q:"Which word does not belong?",o:["Violin","Cello","Trumpet","Viola","Harp"],a:2,e:"Trumpet is a brass instrument; the rest have strings."},
{t:"Verbal",q:"Which word does not belong?",o:["Tuesday","Friday","March","Sunday","Monday"],a:2,e:"March is a month; the rest are days."}],
/* 6 similar / contradictory, easy */ [
{t:"Verbal",q:"RAPID and SWIFT. Are these words:",o:["Similar","Contradictory","Unrelated"],a:0,e:"Both mean fast."},
{t:"Verbal",q:"ANCIENT and ANTIQUE. Are these words:",o:["Similar","Contradictory","Unrelated"],a:0,e:"Both mean very old."},
{t:"Verbal",q:"VACANT and OCCUPIED. Are these words:",o:["Similar","Contradictory","Unrelated"],a:1,e:"Vacant means empty; occupied means in use."},
{t:"Verbal",q:"MELLOW and PURCHASE. Are these words:",o:["Similar","Contradictory","Unrelated"],a:2,e:"The meanings have nothing to do with each other."}],
/* 7 day of week arithmetic */ [
{t:"Logic",q:"If today is Wednesday, what day will it be 10 days from now?",o:["Friday","Saturday","Sunday","Monday","Tuesday"],a:1,e:"7 days returns to Wednesday; 3 more is Saturday."},
{t:"Logic",q:"If today is Monday, what day will it be 9 days from now?",o:["Tuesday","Wednesday","Thursday","Friday","Saturday"],a:1,e:"7 days returns to Monday; 2 more is Wednesday."},
{t:"Logic",q:"If today is Friday, what day was it 4 days ago?",o:["Sunday","Monday","Tuesday","Wednesday","Thursday"],a:1,e:"Thursday, Wednesday, Tuesday, Monday."},
{t:"Logic",q:"If today is Sunday, what day will it be 15 days from now?",o:["Saturday","Sunday","Monday","Tuesday","Wednesday"],a:2,e:"14 days returns to Sunday; 1 more is Monday."}],
/* 8 rate x time */ [
{t:"Numeric",q:"A train travels 60 miles in one hour. How many miles does it travel in 2.5 hours?",a:150,e:"60 × 2.5 = 150."},
{t:"Numeric",q:"A printer prints 40 pages per minute. How many pages does it print in 3.5 minutes?",a:140,e:"40 × 3.5 = 140."},
{t:"Numeric",q:"A cyclist rides 18 miles per hour. How many miles does she ride in 2.5 hours?",a:45,e:"18 × 2.5 = 45."},
{t:"Numeric",q:"A pump moves 25 gallons per minute. How many gallons does it move in 12 minutes?",a:300,e:"25 × 12 = 300."}],
/* 9 rearrange, true or false */ [
{t:"Verbal",q:"Rearrange these words into a sentence: <b>fly / birds / can / most</b>. Is the sentence true or false?",o:["True","False","Cannot tell"],a:0,e:"Most birds can fly. True."},
{t:"Verbal",q:"Rearrange these words into a sentence: <b>rises / the / west / sun / the / in</b>. Is the sentence true or false?",o:["True","False","Cannot tell"],a:1,e:"The sun rises in the west. False."},
{t:"Verbal",q:"Rearrange these words into a sentence: <b>has / week / seven / a / days</b>. Is the sentence true or false?",o:["True","False","Cannot tell"],a:0,e:"A week has seven days. True."},
{t:"Verbal",q:"Rearrange these words into a sentence: <b>heated / freezes / when / water</b>. Is the sentence true or false?",o:["True","False","Cannot tell"],a:1,e:"Water freezes when heated. False."}],
/* 10 compare numbers */ [
{t:"Numeric",q:"Which number is the smallest?",o:["0.5","0.09","0.25","0.1","0.45"],a:1,e:"0.09 is less than 0.1."},
{t:"Numeric",q:"Which number is the largest?",o:["0.7","0.65","0.072","0.699","0.6"],a:0,e:"0.7 equals 0.700, which beats 0.699."},
{t:"Numeric",q:"Which fraction is the smallest?",o:["1/3","2/5","1/4","3/8","2/7"],a:2,e:"1/4 = 0.25; the others are 0.29 or more."},
{t:"Numeric",q:"Which number is the smallest?",o:["1.05","1.5","1.005","1.055","1.15"],a:2,e:"1.005 has the smallest decimal part."}],
/* 11 clerical duplicates */ [
{t:"Clerical",q:"How many of these pairs are exact duplicates?<table><tr><td>Halvorsen, K.J.</td><td>Halvorsen, K.J.</td></tr><tr><td>Mitchell, A.R.</td><td>Mitchel, A.R.</td></tr><tr><td>Okafor, P.B.</td><td>Okafor, P.D.</td></tr><tr><td>Ramirez, L.T.</td><td>Ramirez, L.T.</td></tr></table>",o:["0","1","2","3","4"],a:2,e:"Rows 1 and 4 match. Row 2 drops an L; row 3 changes B to D."},
{t:"Clerical",q:"How many of these pairs are exact duplicates?<table><tr><td>4471 Birch Ln</td><td>4471 Birch Ln</td></tr><tr><td>1290 Oak St</td><td>1209 Oak St</td></tr><tr><td>88 Elm Ave</td><td>88 Elm Ave</td></tr><tr><td>302 Pine Rd</td><td>302 Pine Rd</td></tr></table>",o:["0","1","2","3","4"],a:3,e:"Only row 2 differs: 1290 against 1209."},
{t:"Clerical",q:"How many of these pairs are exact duplicates?<table><tr><td>J. Thornton</td><td>J. Thornton</td></tr><tr><td>M. Okonkwo</td><td>M. Okonkow</td></tr><tr><td>R. Castellano</td><td>R. Castellanno</td></tr><tr><td>S. Whitfield</td><td>S. Whitfeld</td></tr></table>",o:["0","1","2","3","4"],a:1,e:"Only row 1 matches."},
{t:"Clerical",q:"How many of these pairs are exact duplicates?<table><tr><td>7730 1192</td><td>7730 1192</td></tr><tr><td>5521 0846</td><td>5521 0864</td></tr><tr><td>9014 3375</td><td>9014 3375</td></tr><tr><td>2268 7701</td><td>2268 7710</td></tr></table>",o:["0","1","2","3","4"],a:2,e:"Rows 1 and 3 match; rows 2 and 4 swap two digits."}],
/* 12 antonym, medium */ [
{t:"Verbal",q:"Which word means the opposite of SCARCE?",o:["Rare","Plentiful","Costly","Hidden","Small"],a:1,e:"Scarce means in short supply."},
{t:"Verbal",q:"Which word means the opposite of HOSTILE?",o:["Angry","Friendly","Distant","Bitter","Loud"],a:1,e:"Hostile means unfriendly."},
{t:"Verbal",q:"Which word means the opposite of TEMPORARY?",o:["Brief","Passing","Recent","Permanent","Short"],a:3,e:"Temporary means lasting a short time."},
{t:"Verbal",q:"Which word means the opposite of CONCEAL?",o:["Reveal","Hide","Cover","Mask","Store"],a:0,e:"Conceal means hide."}],
/* 13 percent off */ [
{t:"Numeric",q:"A $40 shirt is marked 25% off. What is the sale price in dollars?",a:30,e:"25% of 40 is 10; 40 − 10 = 30."},
{t:"Numeric",q:"An $80 jacket is marked 15% off. What is the sale price in dollars?",a:68,e:"15% of 80 is 12; 80 − 12 = 68."},
{t:"Numeric",q:"A $250 chair is marked 30% off. What is the sale price in dollars?",a:175,e:"30% of 250 is 75; 250 − 75 = 175."},
{t:"Numeric",q:"A $60 pair of shoes is marked 35% off. What is the sale price in dollars?",a:39,e:"35% of 60 is 21; 60 − 21 = 39."}],
/* 14 geometric series */ [
{t:"Pattern",q:"What number comes next? 2, 4, 8, 16, ?",a:32,e:"Double each time."},
{t:"Pattern",q:"What number comes next? 3, 6, 12, 24, ?",a:48,e:"Double each time."},
{t:"Pattern",q:"What number comes next? 1, 3, 9, 27, ?",a:81,e:"Multiply by 3 each time."},
{t:"Pattern",q:"What number comes next? 5, 10, 20, 40, ?",a:80,e:"Double each time."}],
/* 15 synonym, medium */ [
{t:"Verbal",q:"Which word is closest in meaning to PRUDENT?",o:["Reckless","Careful","Proud","Hasty","Generous"],a:1,e:"Prudent means acting with care and good judgment."},
{t:"Verbal",q:"Which word is closest in meaning to DILIGENT?",o:["Lazy","Hardworking","Clever","Polite","Nervous"],a:1,e:"Diligent means showing steady effort."},
{t:"Verbal",q:"Which word is closest in meaning to OBSOLETE?",o:["Outdated","Hidden","Broken","Costly","Rare"],a:0,e:"Obsolete means no longer in use."},
{t:"Verbal",q:"Which word is closest in meaning to BENEVOLENT?",o:["Strict","Kind","Wealthy","Wise","Quiet"],a:1,e:"Benevolent means well meaning and kind."}],
/* 16 syllogism */ [
{t:"Logic",q:"All roses are flowers. Some flowers fade quickly. Therefore some roses fade quickly. This conclusion is:",o:["True","False","Not certain"],a:2,e:"The flowers that fade quickly may not include any roses."},
{t:"Logic",q:"All managers attend the meeting. Sam attends the meeting. Therefore Sam is a manager. This conclusion is:",o:["True","False","Not certain"],a:2,e:"People other than managers may also attend."},
{t:"Logic",q:"Some employees are engineers. Some engineers work remotely. Therefore some employees work remotely. This conclusion is:",o:["True","False","Not certain"],a:2,e:"The remote engineers may not be the ones who are employees."},
{t:"Logic",q:"No fish are mammals. All whales are mammals. Therefore no whales are fish. This conclusion is:",o:["True","False","Not certain"],a:0,e:"Every whale is a mammal, and no mammal is a fish."}],
/* 17 inverse work rate */ [
{t:"Numeric",q:"4 workers paint a fence in 6 hours. At the same rate, how many hours would 3 workers take?",a:8,e:"24 worker hours ÷ 3 workers = 8."},
{t:"Numeric",q:"6 workers build a wall in 10 hours. At the same rate, how many hours would 4 workers take?",a:15,e:"60 worker hours ÷ 4 workers = 15."},
{t:"Numeric",q:"5 machines finish an order in 12 hours. At the same rate, how many hours would 6 machines take?",a:10,e:"60 machine hours ÷ 6 machines = 10."},
{t:"Numeric",q:"3 people clean an office in 8 hours. At the same rate, how many hours would 4 people take?",a:6,e:"24 person hours ÷ 4 people = 6."}],
/* 18 odd one out, property */ [
{t:"Verbal",q:"Which does not belong?",o:["Triangle","Square","Circle","Pentagon","Hexagon"],a:2,e:"The circle has no straight sides."},
{t:"Verbal",q:"Which does not belong?",o:["Cube","Sphere","Pyramid","Square","Cylinder"],a:3,e:"A square is flat; the rest are solids."},
{t:"Numeric",q:"Which does not belong?",o:["2","3","5","9","11"],a:3,e:"9 is not prime; the rest are."},
{t:"Verbal",q:"Which does not belong?",o:["Mercury","Venus","Moon","Mars","Saturn"],a:2,e:"The Moon is not a planet."}],
/* 19 unit price, two step */ [
{t:"Numeric",q:"A dozen eggs costs $3.60. How many dollars do 4 eggs cost?",a:1.2,e:"3.60 ÷ 12 = 0.30 each; × 4 = 1.20."},
{t:"Numeric",q:"6 cans of soup cost $4.50. How many dollars do 10 cans cost?",a:7.5,e:"4.50 ÷ 6 = 0.75 each; × 10 = 7.50."},
{t:"Numeric",q:"A 12 pack of batteries costs $9.00. How many dollars do 5 batteries cost?",a:3.75,e:"9.00 ÷ 12 = 0.75 each; × 5 = 3.75."},
{t:"Numeric",q:"8 pencils cost $2.00. How many dollars do 20 pencils cost?",a:5,e:"2.00 ÷ 8 = 0.25 each; × 20 = 5.00."}],
/* 20 letter series */ [
{t:"Pattern",q:"Which letter comes next? A, C, E, G, ?",o:["H","I","J","K","L"],a:1,e:"Skip one letter each time."},
{t:"Pattern",q:"Which letter comes next? B, D, G, K, ?",o:["N","O","P","Q","R"],a:2,e:"The gaps grow: 2, 3, 4, then 5."},
{t:"Pattern",q:"Which letter comes next? Z, X, V, T, ?",o:["S","R","Q","P","U"],a:1,e:"Go back two letters each time."},
{t:"Pattern",q:"Which letter comes next? A, B, D, G, ?",o:["J","K","L","I","M"],a:1,e:"The gaps grow: 1, 2, 3, then 4."}],
/* 21 similar / contradictory, medium */ [
{t:"Verbal",q:"CANDID and FRANK. Are these words:",o:["Similar","Contradictory","Unrelated"],a:0,e:"Both mean open and honest."},
{t:"Verbal",q:"COMMENCE and CONCLUDE. Are these words:",o:["Similar","Contradictory","Unrelated"],a:1,e:"Commence means begin; conclude means end."},
{t:"Verbal",q:"AFFLUENT and WEALTHY. Are these words:",o:["Similar","Contradictory","Unrelated"],a:0,e:"Both mean rich."},
{t:"Verbal",q:"TRIVIAL and SIGNIFICANT. Are these words:",o:["Similar","Contradictory","Unrelated"],a:1,e:"Trivial means unimportant."}],
/* 22 units and clocks */ [
{t:"Numeric",q:"How many degrees does the hour hand of a clock move in 2 hours?",a:60,e:"360° ÷ 12 hours = 30° per hour."},
{t:"Numeric",q:"How many minutes are in 3.5 hours?",a:210,e:"3.5 × 60 = 210."},
{t:"Numeric",q:"How many degrees does the minute hand of a clock move in 20 minutes?",a:120,e:"360° ÷ 60 minutes = 6° per minute."},
{t:"Numeric",q:"How many seconds are in a quarter of an hour?",a:900,e:"15 minutes × 60 = 900."}],
/* 23 part to whole analogy */ [
{t:"Verbal",q:"BOOK is to CHAPTER as:",o:["House is to room","Tree is to forest","Car is to road","Pen is to ink","River is to bridge"],a:0,e:"A chapter is a part of a book; a room is a part of a house."},
{t:"Verbal",q:"PAGE is to BOOK as:",o:["Leaf is to tree","Cup is to saucer","Shoe is to sock","Lamp is to light","Road is to car"],a:0,e:"A page is one of many parts of a book; a leaf is one of many parts of a tree."},
{t:"Verbal",q:"SOLDIER is to ARMY as:",o:["Player is to team","Doctor is to patient","Teacher is to lesson","Chef is to food","Pilot is to plane"],a:0,e:"A soldier is a member of an army; a player is a member of a team."},
{t:"Verbal",q:"KEY is to KEYBOARD as:",o:["Tooth is to comb","Mouse is to cable","Screen is to light","Ink is to paper","Paper is to desk"],a:0,e:"Keys are the repeated parts of a keyboard; teeth are the repeated parts of a comb."}],
/* 24 misspelled */ [
{t:"Verbal",q:"Which word is misspelled?",o:["Separate","Necessary","Occurence","Accommodate","Definitely"],a:2,e:"The correct spelling is occurrence."},
{t:"Verbal",q:"Which word is misspelled?",o:["Receive","Calendar","Embarass","Privilege","Rhythm"],a:2,e:"The correct spelling is embarrass."},
{t:"Verbal",q:"Which word is misspelled?",o:["Maintenance","Recommend","Occasion","Neccessary","Conscience"],a:3,e:"The correct spelling is necessary."},
{t:"Verbal",q:"Which word is misspelled?",o:["Millennium","Accomodate","Guarantee","Restaurant","Weird"],a:1,e:"The correct spelling is accommodate."}],
/* 25 age and algebra */ [
{t:"Numeric",q:"A father is 4 times as old as his son. In 20 years he will be twice as old as his son. How old is the son now?",a:10,e:"4s + 20 = 2(s + 20), so s = 10."},
{t:"Numeric",q:"A mother is 3 times as old as her daughter. In 12 years she will be twice as old as her daughter. How old is the daughter now?",a:12,e:"3d + 12 = 2(d + 12), so d = 12."},
{t:"Numeric",q:"Tom is 6 years older than Ana. In 4 years their ages will add up to 50. How old is Ana now?",a:18,e:"(a + 10) + (a + 4) = 50, so a = 18."},
{t:"Numeric",q:"A father is 30 years older than his son. In 5 years he will be 3 times as old as his son. How old is the son now?",a:10,e:"s + 35 = 3(s + 5), so s = 10."}],
/* 26 additive series */ [
{t:"Pattern",q:"What number comes next? 1, 1, 2, 3, 5, 8, ?",a:13,e:"Each term is the sum of the two before it."},
{t:"Pattern",q:"What number comes next? 2, 3, 5, 8, 13, ?",a:21,e:"Each term is the sum of the two before it."},
{t:"Pattern",q:"What number comes next? 1, 4, 5, 9, 14, ?",a:23,e:"Each term is the sum of the two before it."},
{t:"Pattern",q:"What number comes next? 3, 3, 6, 9, 15, ?",a:24,e:"Each term is the sum of the two before it."}],
/* 27 similar / contradictory, hard */ [
{t:"Verbal",q:"EPHEMERAL and ENDURING. Are these words:",o:["Similar","Contradictory","Unrelated"],a:1,e:"Ephemeral means short lived."},
{t:"Verbal",q:"VERBOSE and CONCISE. Are these words:",o:["Similar","Contradictory","Unrelated"],a:1,e:"Verbose means using too many words."},
{t:"Verbal",q:"TACIT and IMPLICIT. Are these words:",o:["Similar","Contradictory","Unrelated"],a:0,e:"Both mean understood without being stated."},
{t:"Verbal",q:"GREGARIOUS and SOCIABLE. Are these words:",o:["Similar","Contradictory","Unrelated"],a:0,e:"Both mean fond of company."}],
/* 28 valid syllogism */ [
{t:"Logic",q:"Some A are B. All B are C. Therefore some A are C. This conclusion is:",o:["True","False","Not certain"],a:0,e:"The A that are B must also be C."},
{t:"Logic",q:"All analysts use Excel. Priya is an analyst. Therefore Priya uses Excel. This conclusion is:",o:["True","False","Not certain"],a:0,e:"Priya is in a group that all uses Excel."},
{t:"Logic",q:"All squares are rectangles. No rectangles are circles. Therefore no squares are circles. This conclusion is:",o:["True","False","Not certain"],a:0,e:"Every square is a rectangle, and no rectangle is a circle."},
{t:"Logic",q:"Some brokers are lawyers. No lawyers are pilots. Therefore some brokers are not pilots. This conclusion is:",o:["True","False","Not certain"],a:0,e:"The brokers who are lawyers cannot be pilots."}],
/* 29 bundle pricing */ [
{t:"Numeric",q:"Notebooks sell at 3 for $2. How many notebooks can you buy with $14?",a:21,e:"$14 buys 7 sets of 3."},
{t:"Numeric",q:"Pens sell at 4 for $3. How many pens can you buy with $15?",a:20,e:"$15 buys 5 sets of 4."},
{t:"Numeric",q:"Bagels sell at 6 for $5. How many bagels can you buy with $20?",a:24,e:"$20 buys 4 sets of 6."},
{t:"Numeric",q:"Socks sell at 3 pairs for $10. How many pairs can you buy with $40?",a:12,e:"$40 buys 4 sets of 3."}],
/* 30 odd one out, knowledge */ [
{t:"Verbal",q:"Which does not belong?",o:["Copper","Iron","Bronze","Zinc","Tin"],a:2,e:"Bronze is an alloy; the others are elements."},
{t:"Verbal",q:"Which does not belong?",o:["Oxygen","Nitrogen","Water","Helium","Hydrogen"],a:2,e:"Water is a compound; the others are elements."},
{t:"Verbal",q:"Which does not belong?",o:["Shark","Dolphin","Whale","Seal","Otter"],a:0,e:"A shark is a fish; the others are mammals."},
{t:"Verbal",q:"Which does not belong?",o:["Pound","Euro","Yen","Peso","Kilogram"],a:4,e:"Kilogram is a unit of mass; the rest are currencies."}],
/* 31 ordering */ [
{t:"Logic",q:"Jim is taller than Ann. Ann is taller than Raj. Raj is taller than Lee. Who is second shortest?",o:["Jim","Ann","Raj","Lee","Cannot tell"],a:2,e:"Order from tallest: Jim, Ann, Raj, Lee."},
{t:"Logic",q:"Maria finished before Ken. Ken finished before Lou. Ava finished after Lou. Who finished second?",o:["Maria","Ken","Lou","Ava","Cannot tell"],a:1,e:"Order: Maria, Ken, Lou, Ava."},
{t:"Logic",q:"A is heavier than B. C is lighter than B. D is heavier than A. Who is lightest?",o:["A","B","C","D","Cannot tell"],a:2,e:"Order from heaviest: D, A, B, C."},
{t:"Logic",q:"Ruth is older than Sam. Tia is older than Sam. Who is oldest?",o:["Ruth","Sam","Tia","Cannot tell"],a:3,e:"Nothing compares Ruth with Tia."}],
/* 32 proportion */ [
{t:"Numeric",q:"3 cups of flour make 24 cookies. How many cups make 40 cookies?",a:5,e:"1/8 cup per cookie × 40 = 5."},
{t:"Numeric",q:"5 gallons of paint cover 1,750 square feet. How many gallons cover 2,800 square feet?",a:8,e:"350 square feet per gallon; 2,800 ÷ 350 = 8."},
{t:"Numeric",q:"A car uses 4 gallons of fuel to drive 120 miles. How many gallons does it use for 210 miles?",a:7,e:"30 miles per gallon; 210 ÷ 30 = 7."},
{t:"Numeric",q:"9 bricks weigh 27 pounds. How many pounds do 14 bricks weigh?",a:42,e:"3 pounds each × 14 = 42."}],
/* 33 proverbs */ [
{t:"Verbal",q:"\"Look before you leap\" and \"Measure twice, cut once.\" These sayings are:",o:["Similar","Contradictory","Unrelated"],a:0,e:"Both advise checking before you act."},
{t:"Verbal",q:"\"Strike while the iron is hot\" and \"Make hay while the sun shines.\" These sayings are:",o:["Similar","Contradictory","Unrelated"],a:0,e:"Both advise acting while conditions are good."},
{t:"Verbal",q:"\"Many hands make light work\" and \"Too many cooks spoil the broth.\" These sayings are:",o:["Similar","Contradictory","Unrelated"],a:1,e:"One says more people help; the other says more people hurt."},
{t:"Verbal",q:"\"Absence makes the heart grow fonder\" and \"Out of sight, out of mind.\" These sayings are:",o:["Similar","Contradictory","Unrelated"],a:1,e:"One says distance strengthens feeling; the other says it fades."}],
/* 34 division series */ [
{t:"Pattern",q:"What number comes next? 81, 27, 9, 3, ?",a:1,e:"Divide by 3 each time."},
{t:"Pattern",q:"What number comes next? 64, 32, 16, 8, ?",a:4,e:"Halve each time."},
{t:"Pattern",q:"What number comes next? 1000, 200, 40, 8, ?",a:1.6,e:"Divide by 5 each time."},
{t:"Pattern",q:"What number comes next? 96, 48, 24, 12, ?",a:6,e:"Halve each time."}],
/* 35 sequential percent */ [
{t:"Numeric",q:"A $25,000 car loses 20% of its value in year one and 10% in year two. What is it worth in dollars after two years?",a:18000,e:"25,000 × 0.8 = 20,000; × 0.9 = 18,000."},
{t:"Numeric",q:"A $40,000 salary rises 10% one year and 5% the next. What is it in dollars after two years?",a:46200,e:"40,000 × 1.1 = 44,000; × 1.05 = 46,200."},
{t:"Numeric",q:"A $1,200 investment gains 50% and then loses 50%. What is it worth in dollars?",a:900,e:"1,200 × 1.5 = 1,800; × 0.5 = 900."},
{t:"Numeric",q:"A $500 item is discounted 20%, and then a further 10% comes off the sale price. What is the final price in dollars?",a:360,e:"500 × 0.8 = 400; × 0.9 = 360."}],
/* 36 odd one out, meaning */ [
{t:"Verbal",q:"Which does not belong?",o:["Ponder","Contemplate","Deliberate","Muse","Proclaim"],a:4,e:"The others mean to think; proclaim means to announce."},
{t:"Verbal",q:"Which does not belong?",o:["Happy","Joyful","Cheerful","Gloomy","Elated"],a:3,e:"Gloomy is the only unhappy word."},
{t:"Verbal",q:"Which does not belong?",o:["Begin","Commence","Initiate","Launch","Terminate"],a:4,e:"Terminate means end; the rest mean start."},
{t:"Verbal",q:"Which does not belong?",o:["Rapid","Swift","Brisk","Sluggish","Hasty"],a:3,e:"Sluggish means slow; the rest mean fast."}],
/* 37 anagram */ [
{t:"Verbal",q:"The letters TOCRAR can be rearranged to spell a:",o:["Fruit","Vegetable","Animal","Country","Tool"],a:1,e:"CARROT."},
{t:"Verbal",q:"The letters LPEAP can be rearranged to spell a:",o:["Fruit","Vegetable","Animal","Country","Tool"],a:0,e:"APPLE."},
{t:"Verbal",q:"The letters AMNRYGE can be rearranged to spell a:",o:["Fruit","Vegetable","Animal","Country","Tool"],a:3,e:"GERMANY."},
{t:"Verbal",q:"The letters RHEMAM can be rearranged to spell a:",o:["Fruit","Vegetable","Animal","Country","Tool"],a:4,e:"HAMMER."}],
/* 38 net rate */ [
{t:"Numeric",q:"A tank fills at 12 liters per minute and drains at 4 liters per minute. Starting empty, how many minutes until it holds 200 liters?",a:25,e:"Net 8 liters per minute; 200 ÷ 8 = 25."},
{t:"Numeric",q:"A tank fills at 15 liters per minute and leaks 5 liters per minute. Starting empty, how many minutes until it holds 120 liters?",a:12,e:"Net 10 liters per minute; 120 ÷ 10 = 12."},
{t:"Numeric",q:"An account gets $300 a month in deposits and is charged $50 a month in fees. Starting at zero, how many months until it holds $2,000?",a:8,e:"Net $250 a month; 2,000 ÷ 250 = 8."},
{t:"Numeric",q:"A snail climbs 5 feet each day and slides back 3 feet each night. Starting at the bottom of a 20 foot wall, on which day does it reach the top?",a:9,e:"After 8 nights it is at 16 feet; on day 9 it climbs to 21."}],
/* 39 growing differences */ [
{t:"Pattern",q:"What number comes next? 2, 6, 12, 20, 30, ?",a:42,e:"Gaps rise by 2: 4, 6, 8, 10, 12."},
{t:"Pattern",q:"What number comes next? 1, 4, 9, 16, 25, ?",a:36,e:"Square numbers: 6 × 6."},
{t:"Pattern",q:"What number comes next? 3, 4, 7, 12, 19, ?",a:28,e:"Gaps are odd numbers: 1, 3, 5, 7, 9."},
{t:"Pattern",q:"What number comes next? 2, 5, 11, 20, 32, ?",a:47,e:"Gaps rise by 3: 3, 6, 9, 12, 15."}],
/* 40 relative days */ [
{t:"Logic",q:"The day before yesterday was Thursday. What day is the day after tomorrow?",o:["Saturday","Sunday","Monday","Tuesday","Wednesday"],a:2,e:"Today is Saturday, so the day after tomorrow is Monday."},
{t:"Logic",q:"The day after tomorrow is Friday. What day was yesterday?",o:["Monday","Tuesday","Wednesday","Thursday","Sunday"],a:1,e:"Today is Wednesday, so yesterday was Tuesday."},
{t:"Logic",q:"Three days after the day before yesterday is Sunday. What day is today?",o:["Thursday","Friday","Saturday","Sunday","Monday"],a:2,e:"That day is tomorrow, so today is Saturday."},
{t:"Logic",q:"Yesterday was two days after Monday. What day is tomorrow?",o:["Wednesday","Thursday","Friday","Saturday","Sunday"],a:2,e:"Yesterday was Wednesday, today is Thursday."}],
/* 41 missing value from average */ [
{t:"Numeric",q:"Five numbers average 18. Four of them are 12, 15, 20 and 25. What is the fifth?",a:18,e:"Total is 90; the four sum to 72."},
{t:"Numeric",q:"Four numbers average 25. Three of them are 18, 22 and 30. What is the fourth?",a:30,e:"Total is 100; the three sum to 70."},
{t:"Numeric",q:"Six test scores average 80. Five of them are 72, 85, 90, 78 and 75. What is the sixth?",a:80,e:"Total is 480; the five sum to 400."},
{t:"Numeric",q:"Three numbers average 14. Adding a fourth number raises the average to 16. What is the fourth number?",a:22,e:"Totals go from 42 to 64."}],
/* 42 hard analogy */ [
{t:"Verbal",q:"OBSTINATE is to YIELD as TACITURN is to:",o:["Speak","Listen","Argue","Obey","Rest"],a:0,e:"An obstinate person will not yield; a taciturn person will not speak."},
{t:"Verbal",q:"LOQUACIOUS is to TALK as VORACIOUS is to:",o:["Eat","Sleep","Read","Shout","Run"],a:0,e:"Loquacious means talking a lot; voracious means eating a lot."},
{t:"Verbal",q:"ARCHIPELAGO is to ISLAND as CONSTELLATION is to:",o:["Star","Sky","Planet","Galaxy","Orbit"],a:0,e:"An archipelago is a group of islands; a constellation is a group of stars."},
{t:"Verbal",q:"PARCHED is to WATER as FAMISHED is to:",o:["Food","Rest","Air","Money","Light"],a:0,e:"Parched means badly needing water; famished means badly needing food."}],
/* 43 must be true */ [
{t:"Logic",q:"No managers are interns. Some analysts are interns. Which statement must be true?",o:["Some analysts are not managers","No analysts are managers","Some managers are analysts","All interns are analysts","None of these"],a:0,e:"The analysts who are interns cannot be managers."},
{t:"Logic",q:"All auditors are accountants. No accountants are lawyers. Which statement must be true?",o:["No auditors are lawyers","Some lawyers are auditors","All accountants are auditors","Some auditors are not accountants","None of these"],a:0,e:"Every auditor is an accountant, and no accountant is a lawyer."},
{t:"Logic",q:"Some pilots are veterans. All veterans are trained in first aid. Which statement must be true?",o:["Some pilots are trained in first aid","All pilots are veterans","Everyone trained in first aid is a veteran","No pilots are trained in first aid","None of these"],a:0,e:"The pilots who are veterans are trained in first aid."},
{t:"Logic",q:"Every board member owns shares. Some shareholders are employees. Which statement must be true?",o:["Some board members are employees","No board members are employees","All shareholders are board members","Some employees own shares","None of these"],a:3,e:"The shareholders who are employees are employees who own shares."}],
/* 44 probability */ [
{t:"Numeric",q:"A bag holds 3 red and 5 blue marbles. Two are drawn without replacement. What is the chance both are red?",o:["3/28","9/64","3/14","1/8","3/16"],a:0,e:"3/8 × 2/7 = 6/56 = 3/28."},
{t:"Numeric",q:"A fair coin is tossed 3 times. What is the chance of exactly 2 heads?",o:["1/4","3/8","1/2","1/8","3/4"],a:1,e:"3 of the 8 outcomes have exactly 2 heads."},
{t:"Numeric",q:"Two fair dice are rolled. What is the chance the total is 7?",o:["1/12","1/9","1/6","1/7","5/36"],a:2,e:"6 of the 36 outcomes total 7."},
{t:"Numeric",q:"A box has 4 good parts and 2 faulty parts. Two are picked without replacement. What is the chance both are good?",o:["2/5","4/9","1/3","8/15","1/2"],a:0,e:"4/6 × 3/5 = 12/30 = 2/5."}],
/* 45 combined work */ [
{t:"Numeric",q:"A job takes 120 hours. Alice works 6 hours a day and Ben 4 hours a day. Working together, how many days does it take?",a:12,e:"10 hours a day; 120 ÷ 10 = 12."},
{t:"Numeric",q:"A job takes 90 hours. Two workers put in 5 and 4 hours a day. Working together, how many days does it take?",a:10,e:"9 hours a day; 90 ÷ 9 = 10."},
{t:"Numeric",q:"Pipe A fills a tank in 6 hours and pipe B fills it in 3 hours. Running together, how many hours does it take?",a:2,e:"1/6 + 1/3 = 1/2 of the tank per hour."},
{t:"Numeric",q:"One printer finishes a run in 4 hours and another in 12 hours. Working together, how many hours does it take?",a:3,e:"1/4 + 1/12 = 1/3 of the run per hour."}],
/* 46 doubling gaps and products */ [
{t:"Pattern",q:"What number comes next? 3, 5, 9, 17, 33, ?",a:65,e:"Gaps double: 2, 4, 8, 16, 32."},
{t:"Pattern",q:"What number comes next? 2, 3, 5, 9, 17, ?",a:33,e:"Gaps double: 1, 2, 4, 8, 16."},
{t:"Pattern",q:"What number comes next? 4, 7, 13, 25, 49, ?",a:97,e:"Gaps double: 3, 6, 12, 24, 48."},
{t:"Pattern",q:"What number comes next? 1, 2, 6, 24, 120, ?",a:720,e:"Multiply by 2, 3, 4, 5, then 6."}],
/* 47 net percent change */ [
{t:"Numeric",q:"A price rises 25% and then falls 20%. The net change is:",o:["Up 5%","Down 5%","No change","Up 2%","Down 2%"],a:2,e:"1.25 × 0.80 = 1.00."},
{t:"Numeric",q:"A price falls 50% and then rises 50%. The net change is:",o:["No change","Down 25%","Up 25%","Down 50%","Up 50%"],a:1,e:"0.5 × 1.5 = 0.75."},
{t:"Numeric",q:"Sales rise 20% one year and 20% the next. The total increase is:",o:["40%","42%","44%","48%","24%"],a:2,e:"1.2 × 1.2 = 1.44."},
{t:"Numeric",q:"A stock rises 10% and then falls 10%. The net change is:",o:["No change","Down 1%","Up 1%","Down 10%","Down 2%"],a:1,e:"1.1 × 0.9 = 0.99."}],
/* 48 hard synonym */ [
{t:"Verbal",q:"Which word is closest in meaning to PERFUNCTORY?",o:["Thorough","Cursory","Prompt","Official","Mandatory"],a:1,e:"Perfunctory means done with minimal effort."},
{t:"Verbal",q:"Which word is closest in meaning to EQUIVOCAL?",o:["Equal","Ambiguous","Certain","Fair","Calm"],a:1,e:"Equivocal means open to more than one reading."},
{t:"Verbal",q:"Which word is closest in meaning to MAGNANIMOUS?",o:["Generous","Enormous","Arrogant","Magnetic","Hostile"],a:0,e:"Magnanimous means generous in spirit."},
{t:"Verbal",q:"Which word is closest in meaning to PERNICIOUS?",o:["Harmful","Fussy","Persistent","Precise","Curious"],a:0,e:"Pernicious means harmful, often subtly."}],
/* 49 clock angle */ [
{t:"Numeric",q:"How many degrees apart are the hour and minute hands at 3:30?",a:75,e:"Hour hand at 105°, minute hand at 180°."},
{t:"Numeric",q:"How many degrees apart are the hour and minute hands at 2:20?",a:50,e:"Hour hand at 70°, minute hand at 120°."},
{t:"Numeric",q:"How many degrees apart are the hour and minute hands at 6:15?",a:97.5,e:"Hour hand at 187.5°, minute hand at 90°."},
{t:"Numeric",q:"How many degrees apart are the hour and minute hands at 4:40?",a:100,e:"Hour hand at 140°, minute hand at 240°."}],
/* 50 arrangement puzzle */ [
{t:"Logic",q:"Five chairs in a row are numbered 1 to 5 from the left. Cole sits in chair 3. Dana sits immediately left of Cole. Eli sits at one end. Ava is not at an end. Ben is not next to Dana. Who sits in chair 1?",o:["Ava","Ben","Dana","Eli","Cannot tell"],a:3,e:"Dana is in 2. Ava must take 4, Ben cannot take 1, so Ben takes 5 and Eli takes 1."},
{t:"Logic",q:"Four runners finish a race. Dee did not finish first or last. Ian finished immediately after Dee. Kim finished before Lin. Who finished first?",o:["Dee","Ian","Kim","Lin","Cannot tell"],a:2,e:"Dee and Ian take 2 and 3 or 3 and 4; either way Kim must be first."},
{t:"Logic",q:"Five offices in a row are numbered 1 to 5. Finance is in office 1 and IT is in office 4. HR is next to Legal. Sales is not next to Finance. Legal is not in office 3. Which department is in office 2?",o:["HR","Legal","Sales","IT","Cannot tell"],a:1,e:"HR and Legal must share offices 2 and 3, Sales takes 5, and Legal cannot be in 3."},
{t:"Logic",q:"Four colleagues each drive a different colored car: red, blue, green or white. Jo's car is not red or blue. Raj drives the white car. Mia's car is not red. Lee's car is not green. Who drives the red car?",o:["Jo","Raj","Mia","Lee","Cannot tell"],a:3,e:"Jo has green, so Mia has blue and Lee has red."}]
];
