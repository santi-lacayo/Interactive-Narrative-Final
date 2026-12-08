const STORY = {
  tabla: [
    "el_cotorro",
    "la_mano",
    "el_catrin",
    "la_sirena",
    "la_bandera",
    "la_dama",
    "el_valiente",
    "el_alacran",
    "la_rosa",
  ],

  intro: [
    { text: "Friday, October 11, 1968. Mexico City." },
    {
      text: "Tomorrow, the Olympic Games begin, the first ever in Latin America. Tonight, the whole world is arriving in Mexico City.",
    },
    {
      text: "And many of them are staying at Hotel Marías, one of the most fashionable hotels in the city, known for its location in the center and for service like nowhere else. It isn't a big hotel. Just six rooms. But tonight, every one of them is full.",
    },
    {
      text: `"Before we begin, let me introduce our guests. I've dealt each of them a card. Look closely, because the card often says more than they will."`,
    },
    {
      text: "El Valiente and El Alacrán: Étienne and Laurent, two fencers from the French Olympic team. Teammates since they were kids.",
      deal: ["el_valiente", "el_alacran"],
    },
    {
      text: "La Dama: Dolores, 78, widow of one of the hotel's biggest investors. She has lived here for years and knows everything that happens inside these walls.",
      deal: ["la_dama"],
    },
    {
      text: "La Sirena and La Rosa: Linda and Carol, two young Americans on a girls' trip to see the Games.",
      deal: ["la_sirena", "la_rosa"],
    },
    {
      text: "El Cotorro: Raúl, a reporter for Excélsior, here to cover the Olympics.",
      deal: ["el_cotorro"],
    },
    {
      text: "El Catrín and La Mano: Marc, a businessman, and his wife Elena.",
      deal: ["el_catrin", "la_mano"],
    },
    {
      text: "La Bandera: Señor Ruiz, a Mexican guest, traveling alone.",
      deal: ["la_bandera"],
    },
  ],
  prologue: [
    {
      text: "Now let me tell you how Saturday went. Or at least, Étienne's version.",
      flipDown: [
        "el_alacran",
        "la_dama",
        "la_sirena",
        "la_rosa",
        "el_cotorro",
        "el_catrin",
        "la_mano",
        "la_bandera",
      ],
      light: ["el_valiente"],
    },
    {
      title: "Room 1",
      notes: [
        { who: "el_valiente", source: "Étienne's version", time: "Sat 06:00", text: "Laurent is up at six and goes down to breakfast. Étienne says he stayed in bed with his eyes closed." },
        { who: "el_valiente", source: "Étienne's version", time: "Sat 09:00", text: "Laurent comes back pale and sweating. Étienne tells him to skip the lobby and use the back exit." }
      ],
      light: ["el_valiente"],
      text: `Mexico City. Saturday, October 12, 1968. Hotel Marías.
  
  Laurent had been up since six, anxious but ready to start a day he’s been waiting for a long time.
  
  Étienne heard him leave for breakfast and kept his eyes closed. Last night had gone on too long: thehotel hosted an event the night before, the lobby was full of athletes from a dozen countries, mezcal, two American girls, and an old widow who wouldn’t stop talking about her husband.
  
  When Laurent came back, something was wrong. He was pale and sweating, holding on to the door frame.
  
  “The first bus leaves at nine thirty,” Laurent said. “I’m not going to be late for this. Not by one minute.”
  
  “You look terrible,” Étienne said. “ It must be the nerves, don’t go through the lobby. Use the back exit, it’s faster.”
  
  Laurent nodded and left. Étienne listened to his footsteps until he couldn’t hear them anymore.
  
  Then he got up.`,
    },
    {
      title: "CU",
      notes: [
        { who: "el_valiente", source: "Étienne's version", time: "Sat 10:00", text: "He catches the last bus to the stadium. Laurent isn't on the French list." },
        { who: "el_valiente", source: "Étienne's version", time: "Sat 12:35", text: "He marches in the opening parade, next to the empty space where Laurent should have been." }
      ],
      light: ["el_valiente", "la_sirena", "la_rosa", "el_cotorro"],
      deal: ["la_sirena", "la_rosa", "el_cotorro"],
      text: `There was no time for breakfast. Étienne caught the last bus at ten.
  
  The Estadio Olímpico Universitario was louder than anything he had ever heard. A hundred thousand people, flags from every country, and the black and white lines of MÉXICO 68 on every wall.
  
  At registration, an official ran his finger down the French list. MOREAU, Étienne: checked. GIRARD, Laurent: empty.
  
  Near the tunnel, he spotted the two American girls from last night. Linda waved.
  
  “Have you seen Laurent?” he asked.
  
  “Only at breakfast,” Linda said. “He seemed in a rush.”
  
  Her friend looked at Linda like she wanted to say something, then didn’t.
  
  Before the parade, a man with an Excélsior press badge stepped in front of him. Raúl Esquivel.
  
  “Two minutes. Your teammate isn’t here. Do you know why?”
  
  “It’s not a good time, I’ll talk to you later once I find him so you can interview both of us” Étienne said
  
  At 12:35, the president declared the Games open. The crowd booed him so loudly the speakers crackled. Étienne marched with the French team, next to an empty space where Laurent should have been.`,
    },
    {
      title: "The Taxi",
      notes: [
        { who: "el_valiente", source: "Étienne's version", time: "Sat 13:00", text: "He shares a taxi back with Marc, who says a pale young man was sitting alone at breakfast." }
      ],
      light: ["el_valiente", "el_catrin"],
      flipDown: ["la_sirena", "la_rosa", "el_cotorro"],
      deal: ["el_catrin"],
      text: `Outside the stadium, it was chaos. Étienne was opening the door of a taxi when a man in an expensive suit grabbed it too.
  
  “You’re staying at the Marías, right? Let’s share. It’ll take hours otherwise.” Marc.
  
  In the car, Marc talked without stopping.
  
  “So what’s your sport? Fencing? I’m just a boring businessman. I’m not even here for the Olympics, just meetings with clients.” He laughed. “Strange morning at breakfast, though. That widow who lives at the hotel, Dolores? She made them change every single plate in the restaurant. Screaming at the waiters.”
  
  “Did you see my teammate?” Étienne asked. “Tall, dark hair. French.”
  
  Marc thought about it. “There was a young man sitting alone. Pale. Could have been him.”
  
  Then he looked out the window for the rest of the ride.`,
    },
    {
      title: "The Return",
      notes: [
        { who: "el_valiente", source: "Étienne's version", time: "Sat 14:00", text: "Almost two. Room 1 is empty and Laurent's suitcase is gone. He dials the wrong room and Raúl answers. Linda knocks, and he doesn't open." }
      ],
      light: ["el_valiente", "la_dama"],
      flipDown: ["el_catrin"],
      deal: ["la_dama"],
      text: `It was almost two when they reached the hotel. Étienne was out of the taxi before it fully stopped.
  
  Dolores was in her usual armchair in the lobby, a glass in her hand. She grabbed his wrist.
  
  “Something bad has been happening in this place, joven.” She looked at him a second too long. Then she let go.
  
  Room 1 was empty. Laurent’s bed was made. His suitcase was gone, as if he had never been there at all.
  
  Étienne picked up the phone and dialed room service from the card on the desk, because he’s nervous he mistakes a number and ends up calling another room. A man answered “Who is this?”.
  
  “Étienne! I’m glad you’re ready to continue our interview.”
  
  It was Raúl. Étienne hung up.
  
  Someone knocked. He froze.
  
  “Étienne? It’s Linda. We’re going to lunch, do you want to come? Is Laurent back?”
  
  He didn’t answer. She waited. Then her footsteps went down the hall`,
    },
    {
      title: "The Search",
      notes: [
        { who: "el_valiente", source: "Étienne's version", time: "Sat 14:00", text: "For four hours, everyone searches the hotel for Laurent. Étienne says he searched too." },
        { who: "el_valiente", source: "Étienne's version", time: "Sat 17:45", text: "Dolores stops him in the lobby: she heard Laurent, and she warns him about the businessman. He runs. He can't say where." }
      ],
      light: ["el_valiente"],
      flipDown: ["la_dama"],
      text: `For four hours, they searched. The kitchen, the laundry room, the roof, every hallway. The staff, the guests, Étienne. Nobody had seen Laurent since breakfast.
  
  At a quarter to six, Dolores stopped him again in the lobby. She seemed drunker now, or wanted to seem that way.
  
  “I heard him,” she whispered. “Not long ago. And that businessman...” She pointed her glass toward the stairs. “He does strange business in this hotel. I don’t want him anywhere near me.”
  
  Étienne ran.
  
  Later, when the detective asked him where he went in the next few minutes, he wouldn’t be able to answer clearly.`,
    },
    {
      title: "The Pool",
      notes: [
        { who: "el_valiente", source: "Étienne's version", time: "Sat 18:00", text: "A splash. He reaches the pool first and pulls Laurent out." }
      ],
      light: ["el_valiente", "la_bandera"],
      deal: ["la_bandera"],
      text: `At six o’clock, there was a splash.
  
  Étienne reached the back pool first. The water was still moving. A body floated face down in the middle.
  
  He looked up. On the 4th floor, a window was open, and a curtain was moving in the wind.
  
  He jumped in and pulled Laurent to the edge, but he was already gone.
  
  One by one, the guests came out: El Cotorro, La Sirena, La Rosa, El Catrín, La Mano, La Dama, and Ruiz.
  
  It had happened right in front of them. And every one of them had been somewhere else.
  
  The detective arrives at 7:15 pm. In the lobby, the caller is already shuffling the deck.`,
    },
    {
      text: "That's his version of the day. Now it's your turn, detective.",
      flipDown: ["el_valiente", "la_bandera"],
      light: [],
    },
  ],

  rules: [
    {
      text: "You are the detective. You arrived at Hotel Marías at 7:15, and by then the story had already been decided for you.",
      clock: "7:15 pm",
    },
    {
      text: "I'll sing the cards one by one. Each guest will tell you a piece of their day, but none of them will tell you everything.",
    },
    {
      text: "You have 4 suspicions. When you don't believe a guest, click their card twice, fast. Only the cards I've already sung. A suspicion can't be taken back.",
    },
    {
      text: "Someone gave the order. Someone opened the door. Someone did it. Find those three, and you'll have your line. When they line up, shout ¡Lotería! and close the case.",
    },
    {
      text: "If you run out of suspicions or cards without a line, the official report will be the only version anyone remembers.",
    },
    { text: "Read the guest register. Their stories don't always match." },
  ],

  between: [
    {
      text: "That was the night and the morning. Now the afternoon. Same guests, new findings.",
      flipDown: [
        "el_cotorro",
        "la_mano",
        "el_catrin",
        "la_sirena",
        "la_bandera",
        "la_dama",
        "el_valiente",
        "el_alacran",
        "la_rosa",
      ],
      clock: "12:00 pm",
    },
  ],

  endings: {
    truth: [
      {
        title: "¡Lotería!",
        text: `La Bandera. El Valiente. El Catrín.

You saw it, detective. Three people, three jobs. One gave the order, one opened the door, and one did it.

Let me tell you how it really went.`,
      },
      {
        title: "The key",
        text: `At midnight, Étienne sat with Dolores in the lobby and listened to her stories. While she talked, he took the master key from her purse.

In the morning he gave it to Ruiz.`,
      },
      {
        title: "The office",
        text: `Laurent never left the hotel. He spent the whole afternoon locked in the office on the 4th floor, the one Dolores keeps closed since her husband died.

The knocking she heard at four o'clock was Laurent.`,
      },
      {
        title: "Six o'clock",
        text: `Marc went up the stairs at 5:55. At six, everyone heard the splash.

Then he planted the flyer. That's the ink you saw on his fingers.`,
      },
      {
        title: "El Valiente",
        text: `Étienne confesses. He was the one who pulled Laurent out of the pool.

He never thought it would go this far. He lost his best friend for what he thought were just exotic photos.`,
      },
      {
        title: "The film",
        text: `Raúl gets the film out of the hotel. The papers in Mexico won't touch it, so he gets it to the foreign press. The pictures Laurent took on October 2 are seen around the world.

Laurent didn't get to show them. Now everyone sees them.

But here at home, this is what the papers printed the next morning.`,
      },
    ],
    journalist: [
      {
        title: "¡Lotería!",
        text: `You called El Cotorro.

Raúl asked too many questions, and that was enough for you. It was enough for them too.`,
      },
      {
        title: "Raúl",
        text: `They take Raúl that same night. Nobody at the hotel asks where.

He was the one person who could have published the film.`,
      },
      {
        title: "The film",
        text: `Linda doesn't have the film anymore. Ruiz finds it, and he destroys it.

Even if someone finds out who killed Laurent, everything he fought for is gone.

This is what the papers printed the next morning.`,
      },
    ],
    government: [
      {
        title: "¡Lotería!",
        text: `You found La Bandera. Señor Ruiz, the quiet guest.

You were right about him. But you're missing part of the story, and he knows it.`,
      },
      {
        title: "Señor Ruiz",
        text: `Ruiz makes two phone calls. By morning, his friends in the government have cleared every accusation.

He shows his badge at the front desk, and he walks out of the hotel.`,
      },
      {
        title: "El Valiente",
        text: `Étienne is never caught. Nobody asks how Ruiz got into a locked office.

This is what the papers printed the next morning.`,
      },
    ],
    official: [
      {
        title: "Case closed",
        text: `The police thank you for your help, detective. They already have their answer.`,
      },
      {
        title: "The next morning",
        text: `Everyone checks out. Étienne flies home with the team, carrying Laurent's suitcase. Señor Ruiz pays his bill in cash. Marc and Elena leave in a taxi.`,
      },
      {
        title: "The film",
        text: `Linda's room is searched while she's at breakfast. The film is gone.
Raúl writes the story anyway. His editor doesn't print it.
Somewhere in the city, the police arrest a student. Nobody at the hotel knows his name.`,
      },
      {
        title: "El cantor",
        text: `The story was already decided.
You just signed it.`,
      },
    ],
  },

  report: [
    {
      title: "Official report",
      text: `STUDENT ARRESTED FOR DEATH OF FRENCH ATHLETE
Ciudad de México, domingo 13 de octubre de 1968

The body of French fencer Laurent Girard was found yesterday evening in the pool of the Hotel Marías.

A flyer from the student movement was found in his jacket pocket. That same night, police arrested a young agitator seen near the hotel. According to the police, he confessed. Nothing was missing from the victim's room.

Authorities say it was an isolated incident. The Games will continue as planned.`,
    },
  ],

  history: [
    {
      title: "October 2, 1968",
      text: "On October 2, 1968, ten days before the Olympic Games opened, the army and security forces opened fire on a student rally at the Plaza de las Tres Culturas in Tlatelolco, Mexico City.\n\nThe government reported a low death toll. Estimates range into the hundreds, and the true number is still unknown.",
    },
  ],
  cards: {
    el_cotorro: {
      number: 2,
      name: "El Cotorro",
      guest: "Raúl Esquivel",
      tag: "the journalist (Excélsior)",
      room: 2,
      verseEs: "Pregunta y vuelve a preguntar, el cotorro no se va a callar.",
      verseEn: "He asks and asks again, the parrot will never be quiet.",
      colors: ["#2C7984", "#B667AA"],
      round1: {
        time: "Fri 23:30",
        text: `At the bar, he writes in his notebook: "Girard, the fencer with the camera. Someone says he was near Tlatelolco on the 2nd." He also notes El Valiente talking with a stranger.`,
      },
      round2: {
        time: "Sat 15:30",
        text: "He answers Room 1's phone through the switchboard operator he bribed.",
      },
    },

    la_mano: {
      number: 7,
      name: "La Mano",
      guest: "Elena",
      tag: "the businessman's wife",
      room: 4,
      verseEs: "La mano que te saluda también te tapa los ojos.",
      verseEn: "The hand that greets you can also cover your eyes.",
      colors: ["#687C56", "#D15336"],
      round1: {
        time: "Sat 10:00",
        text: "She stays at the hotel and notices Marc's luggage is heavier than when they arrived.",
      },
      round2: {
        time: "Sat 18:00",
        text: "She tells the detective she saw El Cotorro on the 4th floor. Her hands are shaking.",
      },
    },

    el_catrin: {
      number: 6,
      name: "El Catrín",
      guest: "Marc",
      tag: "the businessman",
      room: 4,
      verseEs: "Traje fino, mano manchada, el catrín no dice nada.",
      verseEn: "Fine suit, stained hand, the dandy says nothing.",
      colors: ["#12A59D", "#E61285"],
      round1: {
        time: "Fri 23:30",
        text: "He introduces El Valiente to a polite stranger at the bar.",
      },
      round2: {
        time: "Sat 17:55",
        text: "He goes up the stairs with a folded flyer and ink on his fingers.",
      },
    },

    la_sirena: {
      number: 4,
      name: "La Sirena",
      guest: "Linda",
      tag: "the American girl",
      room: 3,
      verseEs: "Con su canto te llamó, y algo en su bolsa se quedó.",
      verseEn:
        "She called you with her song, and something stayed in her purse.",
      colors: ["#1673A9", "#45D7B4"],
      round1: {
        time: "Sat 00:30",
        text: "A note from Laurent slides under her door.",
      },
      round2: {
        time: "Sat 15:00",
        text: "She knocks on Room 1 with the roll of film in her purse. She doesn't understand why Laurent was so scared.",
      },
    },

    la_bandera: {
      number: 9,
      name: "La Bandera",
      guest: "Señor Ruiz",
      tag: "the quiet guest",
      room: 6,
      verseEs: "Verde, blanco y colorado, sonríe el que te ha vigilado.",
      verseEn: "Green, white and red, the one who watched you smiles.",
      colors: ["#71338A", "#F29911"],
      round1: {
        time: "Sat 07:00",
        text: "He has a short, quiet conversation with El Valiente in the empty lobby.",
      },
      round2: {
        time: "Sat 13:00",
        text: `He reads Linda's notes and writes: "Film not on him. Find the girl."`,
      },
    },

    la_dama: {
      number: 1,
      name: "La Dama",
      guest: "Dolores",
      tag: "the widow who lives in the hotel",
      room: 5,
      verseEs: "Copa en mano, ojos abiertos, la dama oye a vivos y muertos.",
      verseEn:
        "Glass in hand, eyes open, the lady hears the living and the dead.",
      colors: ["#D15079", "#F14E24"],
      round1: {
        time: "Sat 08:00",
        text: "She notices the man next to the French table didn't eat anything, so she has every plate changed.",
      },
      round2: {
        time: "Sat 16:00",
        text: "She hears knocking from inside her late husband's locked office on the 4th floor.",
      },
    },

    el_valiente: {
      number: 5,
      name: "El Valiente",
      guest: "Étienne Moreau",
      tag: "the French fencer",
      room: 1,
      verseEs: "Con su espada y su sonrisa, el valiente nunca avisa.",
      verseEn: "With his sword and his smile, the brave one never warns you.",
      colors: ["#456195", "#CE472F"],
      round1: {
        time: "Sat 00:00",
        text: "He sits with La Dama in the lobby and listens to her stories. His hand rests near her purse.",
      },
      round2: {
        time: "Sat 17:45",
        text: "After talking to La Dama, he runs up the stairs instead of toward anyone searching.",
      },
    },

    el_alacran: {
      number: 8,
      name: "El Alacrán",
      guest: "Laurent Girard",
      tag: "the teammate with the camera",
      room: 1,
      verseEs: "Pequeño y callado, guarda en el bolsillo su pasado.",
      verseEn: "Small and quiet, he keeps his past in his pocket.",
      colors: ["#244A66", "#DDAF3D"],
      round1: {
        time: "Sat 08:45",
        text: "Dizzy after breakfast, he gives La Sirena a roll of film and remembers the night of October 2.",
      },
      round2: {
        time: "Sat 16:00",
        text: "He's locked in a dark office, knocking on the door.",
      },
    },

    la_rosa: {
      number: 3,
      name: "La Rosa",
      guest: "Carol",
      tag: "Linda's best friend",
      room: 3,
      verseEs:
        "Bonita por fuera, espinas por dentro, sabe más de lo que cuenta.",
      verseEn: "Pretty outside, thorns inside, she knows more than she tells.",
      colors: ["#D04626", "#F47734"],
      round1: {
        time: "Sat 08:45",
        text: "She sees Laurent, pale and sweating, hand Linda something.",
      },
      round2: {
        time: "Sat 12:35",
        text: "At CU, she sees El Valiente marching in the parade.",
      },
    },
  },
};
