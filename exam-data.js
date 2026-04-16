window.EXAM_DATA = {
  meta: { testNumber: 'ETS-PT5' },

  // ── MODULE 1 ────────────────────────────────────────────────────────────────
  m1: {
    r1: {
      segs: [
        "Film and television play a powerful role in shaping cultural norms and public opinion. ",
        " industry ",
        " a wide ",
        " of ",
        " and ",
        " processes, ",
        " scriptwriting ",
        " directing ",
        " post-production. ",
        " innovations—",
        " as digital effects and streaming platforms—have significantly altered both how content is produced and how audiences engage with it. Studying film offers insights into narrative structure, visual storytelling, and the broader social impact of media.",
        " It also involves examining genres, audience responses, and the economic forces behind production."
      ],
      blanks: [
        { prefix: "T",      suffix: "he",      ans: "The"          },
        { prefix: "encom",  suffix: "passes",  ans: "encompasses"  },
        { prefix: "ra",     suffix: "nge",     ans: "range"        },
        { prefix: "arti",   suffix: "stic",    ans: "artistic"     },
        { prefix: "tech",   suffix: "nical",   ans: "technical"    },
        { prefix: "fr",     suffix: "om",      ans: "from"         },
        { prefix: "a",      suffix: "nd",      ans: "and"          },
        { prefix: "t",      suffix: "o",       ans: "to"           },
        { prefix: "Techno", suffix: "logical", ans: "Technological" },
        { prefix: "su",     suffix: "ch",      ans: "such"         }
      ]
    },
    reading: {
      texts: [
        {
          title: "TechHub Shipment",
          tag: "Email",
          content: "Subject: TechHub shipment\n\nDear Ms. Turner,\n\nTechHub has shipped the order you placed on Thursday. It should arrive by Monday. Please make sure the package contains what you ordered. Returns will only be accepted within 3 business days of your package's arrival. Thank you for your purchase.\n\nRegards,\nJames Lee",
          qi: [0, 1]
        },
        {
          title: "Summer Book Festival",
          tag: "Notice",
          content: "Come join us at the\n\nSummer Book Festival!\n\nDate: July 18\nTime: 10:00 A.M. – 4:00 P.M.\nLocation: Town Square\n\nEnjoy author signings, book readings, and literary workshops. This event is perfect for book lovers of all ages, with a special area dedicated to young readers.\n\nAdmission is free.\n\nA variety of food and beverages will be available for purchase from local food trucks and vendors.\n\nFree parking is available at the Town Square parking lot and nearby streets.",
          qi: [2, 3, 4]
        },
        {
          title: "Mysterious Viking Sunstones",
          tag: "Academic Passage",
          content: "The Vikings, seafaring warriors from Scandinavia, are believed to have navigated their ships with remarkable precision across the North Atlantic during the medieval period (about 500-1500 C.E.). [A] One key to their navigational success may have been the use of so-called \"sunstones,\" as described in Icelandic sagas (medieval Icelandic texts). Some argue the sagas' content is mythical, while others suggest these stones were real tools used by the Vikings, probably crystals, such as Iceland spar. Iceland spar is a transparent variety of calcite that possesses unique optical properties. [B] It polarizes light by splitting light into two beams, creating a double image when the stone is held up to the sky. By rotating the crystal, the Vikings could determine the location of the sun in the sky on cloudy days, which would help them maintain their course. [C] However, evidence of actual sunstone use remains scarce. Archaeologists have yet to uncover these stones in the remains of Viking settlements or ships. But an Iceland spar sunstone was recovered from a ship that sank in 1592, suggesting that this navigational tool was indeed used for quite some time. [D] The theoretical use of sunstones remains a fascinating example of Viking ingenuity.",
          qi: [5, 6, 7, 8, 9]
        }
      ],
      qs: [
        { q: "When is the latest Ms. Turner will receive her order?", opts: ["By Monday", "By Tuesday", "By Wednesday", "By Thursday"], ans: 0 },
        { q: "What is Ms. Turner advised to do?", opts: ["Review the return policy", "Return the completed warranty form", "Send in the final payment", "Check the contents of the package"], ans: 3 },
        { q: "What is the main purpose of the notice?", opts: ["To advertise a used-book sales event", "To announce an event for people who like reading", "To promote an event celebrating the publication of a new book", "To advertise prices for a series of writing workshops"], ans: 1 },
        { q: "Where will the event take place?", opts: ["At a local bookstore", "At the library", "At the town square", "At the community center"], ans: 2 },
        { q: "What can be concluded about the Summer Book Festival?", opts: ["It is suitable for children.", "It has a registration fee.", "It will last all day.", "It requires tickets."], ans: 0 },
        { q: "Why does debate continue about the sunstones mentioned in Icelandic sagas?", opts: ["The sagas describe other uses for sunstones.", "Archaeologists have not found any such stones when examining Viking sites.", "Research indicates that sunstones are not actually an effective navigation tool.", "Researchers suspect that sunstones were not easy to obtain in the medieval period."], ans: 1 },
        { q: "In what way was Iceland spar useful to Vikings?", opts: ["It helped them predict when clouds would disappear.", "It was used as a tool to help maintain ships.", "It helped them figure out where the sun was when it could not be seen.", "It was used to improve seafarers' vision."], ans: 2 },
        { q: "Why does the author mention a ship that sank in 1592?", opts: ["To explain how Elizabethans refined a technology invented by Vikings", "To support the theory that Vikings used Iceland spar for navigation", "To give an example of a more modern navigational tool", "To provide information about archaeological methods"], ans: 1 },
        { q: "The word \"ingenuity\" in the passage is closest in meaning to", opts: ["education", "cleverness", "luck", "fame"], ans: 1 },
        { q: "There are four locations in the passage that indicate where the following sentence could be added: 'This is all the more remarkable considering the lack of technology at the time.' Where would it best fit?", opts: ["Option A", "Option B", "Option C", "Option D"], ans: 0 }
      ]
    }
  },

  // ── MODULE 2 ────────────────────────────────────────────────────────────────
  m2: {
    r1: {
      segs: [
        "Geology is the scientific study of Earth's physical makeup and the dynamic forces that shape its surface. Geologists ",
        " the ",
        " and ",
        " of ",
        " and ",
        " to ",
        " the ",
        " that ",
        " influenced ",
        " planet ",
        " time. This field helps explain natural events such as earthquakes and volcanic eruptions and provides essential knowledge for managing natural resources and mitigating environmental risks.",
        " Understanding geological systems is also key to addressing sustainability challenges in a rapidly changing world."
      ],
      blanks: [
        { prefix: "inves",  suffix: "tigate",  ans: "investigate"  },
        { prefix: "compo",  suffix: "sition",  ans: "composition"  },
        { prefix: "form",   suffix: "ation",   ans: "formation"    },
        { prefix: "ro",     suffix: "cks",     ans: "rocks"        },
        { prefix: "mine",   suffix: "rals",    ans: "minerals"     },
        { prefix: "unc",    suffix: "over",    ans: "uncover"      },
        { prefix: "proc",   suffix: "esses",   ans: "processes"    },
        { prefix: "ha",     suffix: "ve",      ans: "have"         },
        { prefix: "t",      suffix: "he",      ans: "the"          },
        { prefix: "ov",     suffix: "er",      ans: "over"         }
      ]
    },
    reading: {
      texts: [
        {
          title: "Workshop Registration",
          tag: "Email",
          content: "Subject: Workshop registration\n\nDear Ms. Thompson,\n\nThis is to confirm your registration for the online coding workshop on November 3. We recommend that you check your video and audio settings before joining the class. Login details will be sent to this email address on November 2.\n\nRegards,\nAlex Kim",
          qi: [0, 1]
        },
        {
          title: "Downtown Books",
          tag: "Article",
          content: "BRUCKVILLE\n\n(May 16)\nDowntown Books, a family-owned bookstore operating for 15 years, recently added a café area and expanded its evening hours to accommodate working customers.\n\nOwner Janet Miller explains, \"We noticed many people wanted to browse books after work but couldn't make it during our traditional hours.\"\n\nThe store now stays open until 9 P.M. on weekdays and offers coffee, pastries, and light meals alongside its selection of books, magazines, and gifts. The café area includes comfortable seating and free Wi-Fi for customers who want to read or work.",
          qi: [2, 3, 4]
        },
        {
          title: "Renaissance Art Techniques",
          tag: "Academic Passage",
          content: "During the European Renaissance (the period between the fourteenth and the seventeenth centuries), artists developed techniques that made their paintings appear more realistic. One technique, linear perspective, allowed the accurate depiction of three-dimensional space on a flat surface. Artists created the illusion of depth by using vanishing points on horizon lines, which are points in the background where parallel lines converge. Objects were depicted as increasingly smaller as they neared these points to appear farther from the viewer. This marked a significant departure from the flat, two-dimensional representations common in earlier European art.\n\nAnother innovation was chiaroscuro, the use of strong contrasts between light and dark to give the impression of volume. The Italian artist Leonardo da Vinci used this technique in such works as the Mona Lisa and The Virgin of the Rocks. In the latter, the illuminated main figures contrast with the deep brown shadows of the rocks and trees in the background. The technique added drama and emotional intensity, captivating viewers and drawing them into the scene. Additionally, oil painting became popular during the Renaissance. Because oil paints dry more slowly than tempera paints, artists could use blending and layering to create more texture and richer colors.",
          qi: [5, 6, 7, 8, 9]
        }
      ],
      qs: [
        { q: "What is the main purpose of the email?", opts: ["To confirm registration for a workshop", "To cancel registration for a workshop", "To request payment for a workshop", "To provide technical support for a workshop"], ans: 0 },
        { q: "What information should Ms. Thompson look for in her email?", opts: ["A workshop schedule", "A payment receipt", "Login details", "Equipment requirements"], ans: 2 },
        { q: "What is this article mainly about?", opts: ["The history of a family-owned bookstore", "How a small bookstore is competing with online retailers", "The growing popularity of bookstore cafés", "Changes that a local bookstore has made"], ans: 3 },
        { q: "Why does the bookstore stay open until 9 P.M. on weekdays?", opts: ["To compete with other bookstores in the area", "To serve customers who work during traditional business hours", "To provide a place for people to use free Wi-Fi", "To increase sales of coffee and pastries"], ans: 1 },
        { q: "What new service is the bookstore offering?", opts: ["Online ordering and home delivery", "Book club meetings and author readings", "A café area with food, drinks, and Wi-Fi", "Gift wrapping and special ordering"], ans: 2 },
        { q: "What were artists able to achieve by using linear perspective?", opts: ["Paintings that appeared to have depth", "Paintings that could depict a wide variety of objects", "The creation of more uniform representations", "The creation of smaller artworks"], ans: 0 },
        { q: "The word \"departure\" in the passage is closest in meaning to", opts: ["practice", "change", "work", "choice"], ans: 1 },
        { q: "Why does the author discuss Leonardo da Vinci's The Virgin of the Rocks?", opts: ["To explain why much of Leonardo's art was so dark", "To indicate that Leonardo often painted rocks and trees", "To illustrate Leonardo's use of chiaroscuro", "To show how Leonardo's style changed after he painted the Mona Lisa"], ans: 2 },
        { q: "What does the author suggest about the impact of chiaroscuro?", opts: ["It made paintings more engaging to viewers.", "It allowed artists to depict nighttime landscapes.", "It reduced the need for linear perspective.", "It led to the development of more colors."], ans: 0 },
        { q: "What was one benefit of oil paints over tempera paints?", opts: ["They were easier to make.", "They could be applied in layers.", "They were available in more realistic colors.", "They could be easily removed if necessary."], ans: 1 }
      ]
    }
  },

  // ── WRITING ─────────────────────────────────────────────────────────────────

  // w1: prefix = pre-filled text shown BEFORE the chip area (not arranged by student)
  //     suffix = pre-filled text shown AFTER the chip area (not arranged by student)
  //     words  = chips available to arrange (may include one distractor)
  //     ans    = the part the student must arrange (excluding prefix and suffix)
  w1: [
    {
      ctx:    "Your presentation yesterday was impressive.",
      prefix: "Thanks.",
      suffix: "?",
      words:  ["you want", "of it", "me", "you", "to send", "do", "a copy"],
      ans:    "Do you want me to send you a copy"
    },
    {
      ctx:    "I wish I hadn't missed the conference last week.",
      prefix: "",
      suffix: "?",
      words:  ["the recordings", "where", "don't", "know", "the sessions", "of", "to get", "you"],
      ans:    "Don't you know where to get the recordings of the sessions"
    },
    {
      ctx:    "The new yoga class was very relaxing.",
      prefix: "",
      suffix: "on Saturdays.",
      words:  ["are", "a few", "classes", "wonder", "I", "held", "if"],
      ans:    "I wonder if a few classes are held"
    },
    {
      ctx:    "We had a blast at the national park yesterday.",
      prefix: "",
      suffix: "all year long?",
      words:  ["does", "it", "anybody", "whether", "is open", "know", "they"],
      ans:    "Does anybody know whether it is open"
    },
    {
      ctx:    "The film festival this weekend was amazing.",
      prefix: "",
      suffix: "?",
      words:  ["they", "if", "are", "can", "we", "find out", "planning", "another one"],
      ans:    "Can we find out if they are planning another one"
    },
    {
      ctx:    "The workshop on graphic design was very helpful.",
      prefix: "Could you",
      suffix: "?",
      words:  ["why", "each", "tell me", "how long", "was", "workshop session"],
      ans:    "tell me how long each workshop session was"
    },
    {
      ctx:    "The new art exhibit at the museum is stunning.",
      prefix: "",
      suffix: "exhibit information?",
      words:  ["would", "to know", "how", "I", "you", "happen", "can get"],
      ans:    "Would you happen to know how I can get"
    },
    {
      ctx:    "Let's go to that new gym this afternoon.",
      prefix: "",
      suffix: "at this time?",
      words:  ["know", "you", "do", "is", "usually crowded", "if", "it"],
      ans:    "Do you know if it is usually crowded"
    },
    {
      ctx:    "I really enjoyed the documentary we watched yesterday.",
      prefix: "",
      suffix: "?",
      words:  ["you", "how", "heard", "it", "they filmed", "any details", "have", "about"],
      ans:    "Have you heard any details about how they filmed it"
    },
    {
      ctx:    "I'm applying for a position at that new technology hub.",
      prefix: "",
      suffix: "?",
      words:  ["do", "they", "have", "how many", "you", "open positions", "know"],
      ans:    "Do you know how many open positions they have"
    }
  ],

  w2: {
    situation: "You recently attended a workshop on digital marketing and found it to be very informative. You want to thank the presenter, Ms. Clark, and ask for additional resources to further your understanding of the topic.",
    tasks: [
      "Thank her for the workshop.",
      "Provide a detailed explanation of why you found the workshop to be informative.",
      "Ask for additional resources or recommendations for further study."
    ],
    toLine:  "Ms. Clark",
    subLine: "Appreciation and request for additional resources",
    range:   [80, 120],
    rubric:  "A student writing an email to thank a workshop presenter and requesting additional resources for further study on digital marketing."
  },

  w3: {
    course: "Environmental Science",
    prof: {
      name: "Dr. Gupta",
      msg:  "Human activities like pollution and deforestation harm the environment. Some argue we must reduce or eliminate these actions to mitigate their impact. Others support technologies and initiatives that lessen the damage without stopping the activities—such as pollution cleanup or forest restoration. This alternative approach focuses on managing consequences rather than prevention. What do you think is the most effective way to address environmental issues—eliminating harmful activities or minimizing their impact? Why?"
    },
    sa: {
      name: "Student A",
      txt:  "The best way to protect the environment is to stop harmful activities like pollution and deforestation. If we don't end them, the damage will continue and get worse. Prevention is more effective than trying to fix problems after they happen. Reducing future damage only delays the inevitable destruction these activities cause."
    },
    sb: {
      name: "Student B",
      txt:  "Human development has increased to the extent that stopping all harmful activities in time for it to make a difference would be nearly impossible. Instead, we should focus on smarter solutions that reduce harm. Innovations like carbon capture to reduce climate change help limit damage while allowing progress. This approach supports environmental protection without demanding drastic lifestyle changes."
    },
    inst:  "Express and support your opinion on whether eliminating harmful activities or minimizing their impact is the most effective way to address environmental issues. Your response should be between 100 and 150 words.",
    range: [100, 150],
    rubric: "Student contributing to a discussion on the most effective way to address environmental issues—eliminating harmful activities or minimizing their impact."
  },

  // ── LISTENING ────────────────────────────────────────────────────────────────
  l1: {
    sections: [
      {
        type: 'listenResponse',
        title: 'Choose the Best Response',
        qStart: 0,
        audios: [
          'audio/Listening/Listen and Response/Listening1_Listen_Response_Question1.ogg',
          'audio/Listening/Listen and Response/Listening1_Listen_Response_Question2.ogg',
          'audio/Listening/Listen and Response/Listening1_Listen_Response_Question3.ogg',
          'audio/Listening/Listen and Response/Listening1_Listen_Response_Question4.ogg',
          'audio/Listening/Listen and Response/Listening1_Listen_Response_Question5.ogg',
          'audio/Listening/Listen and Response/Listening1_Listen_Response_Question6.ogg',
          'audio/Listening/Listen and Response/Listening1_Listen_Response_Question7.ogg',
          'audio/Listening/Listen and Response/Listening1_Listen_Response_Question8.ogg'
        ],
        qs: [
          { prompt: "Woman: Is the gym open right now?", opts: ["I think so.", "He is tired.", "Yesterday evening.", "Last time."], ans: 0 },
          { prompt: "Woman: Could you help me review this report?", opts: ["It's on the table.", "Not right now.", "Yes, last Monday.", "Sure, let's have some."], ans: 1 },
          { prompt: "Man: Could you please forward me the e-mail?", opts: ["Yes, in the computer.", "I had the same complaint.", "It's facing forward.", "I'll send it immediately."], ans: 3 },
          { prompt: "Man: It's quite chilly outside, isn't it?", opts: ["Last night, I think.", "Perhaps soon.", "The soup is great.", "Not really."], ans: 3 },
          { prompt: "Woman: Did you finalize the proposal?", opts: ["Sure, I'm free.", "That's a good choice.", "Sorry—I forgot.", "We saved you a seat."], ans: 2 },
          { prompt: "Man: Is the meeting at ten a.m.?", opts: ["This evening is fine.", "Sure, let's talk soon.", "No, in the conference room.", "I believe it was cancelled."], ans: 3 },
          { prompt: "Man: Where is the nearest pharmacy?", opts: ["They are open late.", "The shipment arrived this morning.", "There's one inside the supermarket.", "I had a good experience there."], ans: 2 },
          { prompt: "Man: Which room is the meeting in?", opts: ["The same one as last week.", "A lot of people can't make it.", "Right after lunch.", "There wasn't enough room for everyone last time."], ans: 0 }
        ]
      },
      {
        type: 'conversation',
        title: 'Short Conversation',
        qStart: 8,
        dirAudio: 'audio/Listening/Short Conversation/Listening1_Conversation_Directions_9-10.ogg',
        qAudio:   'audio/Listening/Short Conversation/Listening1_Conversation_Questions_9-10.ogg',
        script: "Woman: My lease is up at the end of the month.\n\nMan: Have you started looking for a new apartment to rent yet?\n\nWoman: Yes, but I haven't found anything that I like.\n\nMan: Have you tried looking downtown? Now that they've finally finished building the giant new hotel there, it's a much cleaner and quieter area.\n\nWoman: That's a good idea. I'll check online tonight.",
        qs: [
          { q: "What is the woman trying to do?", opts: ["Find a new job", "Rent a new apartment", "Renew a lease", "Book a hotel room"], ans: 1 },
          { q: "What does the man imply when he mentions a new hotel?", opts: ["The woman should book a room in the new hotel.", "The woman should check information about the new hotel online.", "Downtown apartments are very expensive.", "The downtown area was not a nice place to live until recently."], ans: 3 }
        ]
      },
      {
        type: 'conversation',
        title: 'Short Conversation',
        qStart: 10,
        dirAudio: 'audio/Listening/Short Conversation/Listening1_Conversation_Directions_11-12.ogg',
        qAudio:   'audio/Listening/Short Conversation/Listening1_Conversation_Questions_11-12.ogg',
        script: "Man: Did you manage to fix the issue with your computer?\n\nWoman: I did. It turned out to be a software problem.\n\nMan: Great. What did you do to resolve it?\n\nWoman: I updated the operating system, and now everything is working fine.\n\nMan: It's always a relief when it's something simple and not hardware-related.\n\nWoman: Absolutely. My manager told me his computer suddenly powered off last month; it turned out to be a hardware issue, and he had to buy a new computer.",
        qs: [
          { q: "What problem did the woman have with her computer?", opts: ["A hardware issue", "A software issue", "A network issue", "A power issue"], ans: 1 },
          { q: "Why does the woman mention her manager?", opts: ["To explain why she needed her computer urgently", "To indicate that hardware issues can be particularly problematic", "To provide details about how she solved a problem", "To describe the benefits of a new operating system"], ans: 1 }
        ]
      },
      {
        type: 'announcement',
        title: 'Announcement',
        qStart: 12,
        dirAudio: 'audio/Listening/Announcements/Listening1_Announcement_Directions_13-14.ogg',
        qAudio:   'audio/Listening/Announcements/Listening1_Announcement_Questions_13-14.ogg',
        script: "Woman: Please note that we will not be meeting on Friday. I just received a last-minute invitation to present at a conference this weekend, and I'll be flying on Friday. I know that you were going to start your presentations then. Julie and Max, we'll just move you to Monday, and those scheduled for Monday will move to Wednesday, and so on. This will actually give everyone a few extra days to work on your presentations.",
        qs: [
          { q: "What will the speaker be doing on Friday?", opts: ["Traveling to a conference", "Listening to student presentations", "Grading student projects", "Giving a presentation to her colleagues"], ans: 0 },
          { q: "What can be concluded about Julie and Max?", opts: ["They asked for extra time to work on a project.", "They recently attended a conference.", "They will have to miss class on Monday.", "They are the first students who will give presentations."], ans: 3 }
        ]
      },
      {
        type: 'academicTalk',
        title: 'Academic Talk',
        subject: 'Psychology',
        qStart: 14,
        dirAudio: 'audio/Listening/Academic Talk/Listening1_Academic_Talk_Directions_15-18.ogg',
        qAudio:   'audio/Listening/Academic Talk/Listening1_Academic_Talk_Questions_15-18.ogg',
        script: "Woman: The placebo effect occurs when people experience real health improvements after receiving a treatment with no medical value—like a sugar pill—simply because they believe it's real. Clinical trials use various placebos, including creams, gels, or even fake devices. It's important that these are designed to closely resemble actual treatments. This ensures that participants can't tell whether they're receiving the real treatment or the placebo, which in turn keeps the study fair and the results scientifically reliable. The placebo effect highlights the powerful connection between mind and body. It's influenced by factors such as patient expectations, how the treatment is delivered, and the provider's credibility. In fact, a recent study found that when people expect relief, their brains respond as if real medicine has been given. This expectation alone can trigger specific brain activity, activating a pathway that links regions involved in thought, emotion, and movement. When these areas work together, they create a kind of bridge, connecting mind and body—mental belief and physical response. While placebos don't actually cure diseases, the belief that a treatment will work can lead to real improvements in how a patient feels. So, when combined with actual medicine, I believe this psychological boost can enhance overall care.",
        qs: [
          { q: "What does the speaker mainly discuss?", opts: ["How scientists first discovered the placebo effect", "How the brain drives the placebo effect", "What types of medications are used in clinical trials", "What role pharmaceutical companies play in placebo research"], ans: 1 },
          { q: "What point does the speaker make about the various types of placebos?", opts: ["They should be cheaper than the actual treatment.", "They should be colorful and eye-catching.", "They must undergo testing before clinical use.", "They must resemble real treatments."], ans: 3 },
          { q: "Why does the speaker discuss \"creating a kind of bridge\"?", opts: ["To illustrate how expectation can lead to physical response", "To describe how medicine travels through the body", "To clarify how emotions can block medical progress", "To discuss the chemical composition of placebos"], ans: 0 },
          { q: "What is the speaker's opinion about the use of placebos in health care?", opts: ["Placebos are not very relevant to patient care.", "Placebos can complement traditional therapies.", "Placebos are only beneficial in psychological experiments.", "Placebos should be studied more before being used in clinical settings."], ans: 1 }
        ]
      }
    ]
  },

  l2: {
    sections: [
      {
        type: 'listenResponse',
        title: 'Choose the Best Response',
        qStart: 0,
        audios: [
          'audio/Listening/Listen and Response/Listening2_Listen_Response_Question1.ogg',
          'audio/Listening/Listen and Response/Listening2_Listen_Response_Question2.ogg',
          'audio/Listening/Listen and Response/Listening2_Listen_Response_Question3.ogg',
          'audio/Listening/Listen and Response/Listening2_Listen_Response_Question4.ogg',
          'audio/Listening/Listen and Response/Listening2_Listen_Response_Question5.ogg',
          'audio/Listening/Listen and Response/Listening2_Listen_Response_Question6.ogg',
          'audio/Listening/Listen and Response/Listening2_Listen_Response_Question7.ogg',
          'audio/Listening/Listen and Response/Listening2_Listen_Response_Question8.ogg'
        ],
        qs: [
          { prompt: "Woman: How do you turn on the projector?", opts: ["The images are a little fuzzy.", "I think it might be broken.", "It printed ten copies by mistake.", "I've needed a new monitor for a while."], ans: 1 },
          { prompt: "Woman: Should we meet today or tomorrow?", opts: ["I'm available either day.", "I will forward it to the team.", "We were short-staffed yesterday.", "It was printed this morning."], ans: 0 },
          { prompt: "Man: When is the next train to London?", opts: ["Later this evening.", "Not too far from here.", "It stops in Oxford.", "It's often crowded."], ans: 0 },
          { prompt: "Woman: Why did you leave early?", opts: ["I'll add it to the agenda.", "I wasn't interested in the second half.", "As soon as possible.", "I'll need to check the schedule."], ans: 1 },
          { prompt: "Woman: Do you prefer tea or coffee?", opts: ["With milk, please.", "On Thursday.", "Try some sugar.", "Coffee would be great."], ans: 3 },
          { prompt: "Man: Could you assist with the presentation?", opts: ["Here's your receipt.", "At the library.", "On the right.", "Maybe later."], ans: 3 },
          { prompt: "Man: Where did you leave the keys?", opts: ["At five p.m.", "In the drawer.", "Every Sunday.", "Under the weather."], ans: 1 },
          { prompt: "Woman: It's really noisy in the lobby, isn't it?", opts: ["Yes, I turned mine down.", "I haven't been able to work with them yet.", "They don't know how to do it.", "It's the first day of the big medical conference."], ans: 3 }
        ]
      },
      {
        type: 'conversation',
        title: 'Short Conversation',
        qStart: 8,
        dirAudio: 'audio/Listening/Short Conversation/Listening2_Conversation_Directions_9-10.ogg',
        qAudio:   'audio/Listening/Short Conversation/Listening2_Conversation_Questions_9-10.ogg',
        script: "Man: What main dish should we prepare for our dinner party this weekend?\n\nWoman: The steak we ate at your parents' place last week was fabulous. We could do something similar.\n\nMan: Hmm, I don't think the Johnsons eat meat. I was thinking more along the lines of veggie lasagna.\n\nWoman: Oh, I do have a great recipe for that actually.\n\nMan: We have a winner then. I'll need the list of ingredients for my trip to the supermarket tonight.",
        qs: [
          { q: "Why does the woman mention the man's parents?", opts: ["To identify people that should be invited", "To request an item from the supermarket", "To explain the source of a lasagna recipe", "To propose a dish for a party"], ans: 3 },
          { q: "What will the man most likely do in the evening?", opts: ["Buy some food", "Speak with the Johnsons", "Cook steak", "Visit his parents"], ans: 0 }
        ]
      },
      {
        type: 'announcement',
        title: 'Announcement',
        qStart: 10,
        dirAudio: 'audio/Listening/Announcements/Listening2_Announcement_Directions_11-12.ogg',
        qAudio:   'audio/Listening/Announcements/Listening2_Announcement_Questions_11-12.ogg',
        script: "Man: Tickets for this year's spring music extravaganza at Gladstone Auditorium are now available for purchase online and at the student union box office. As always, the event will feature a lineup of your fellow students performing music from various genres, including rock, jazz, and country. This year features a special guest performer, internationally renowned cellist Ben Bernal, who graduated from our university twenty years ago. Tickets are expected to sell out quickly, so make sure to get yours today.",
        qs: [
          { q: "What is the main topic of the announcement?", opts: ["A new process for ordering tickets", "A survey of student music preferences", "A change of venue for concert", "An upcoming musical performance"], ans: 3 },
          { q: "What is different about this year's event?", opts: ["It will be held outdoors.", "It will include a performance by a former student.", "It will focus on music from various countries.", "It will feature dance performances."], ans: 1 }
        ]
      },
      {
        type: 'academicTalk',
        title: 'Academic Talk',
        subject: 'Environmental Science',
        qStart: 12,
        dirAudio: 'audio/Listening/Academic Talk/Listening2_Academic_Talk_Directions_13-16.ogg',
        qAudio:   'audio/Listening/Academic Talk/Listening2_Academic_Talk_Questions_13-16.ogg',
        script: "Man: Today, we're discussing the concept of the carbon footprint and its implications for environmental sustainability. A carbon footprint measures the total amount of greenhouse gases produced directly and indirectly by human activities, usually expressed in equivalent tons of carbon dioxide. This includes emissions from activities such as driving a car, using electricity, and manufacturing goods.\n\nThe importance of understanding our carbon footprint lies in its impact on global warming and climate change. Greenhouse gases trap heat in the atmosphere, leading to rising global temperatures, melting ice caps, and more extreme weather events. By measuring our carbon footprint, we can identify the main sources of emissions and take steps to reduce them. For instance, individuals can lower their carbon footprint by opting for public transportation, using energy-efficient appliances, and reducing meat consumption, since livestock farming is a significant source of methane emissions, a potent greenhouse gas.\n\nBusinesses can also play a crucial role by adopting sustainable practices like using renewable energy sources, improving energy efficiency, and minimizing waste. Moreover, governments can implement policies that promote carbon reduction, such as setting emissions targets, providing incentives for green technologies, and investing in sustainable infrastructure. Reducing our carbon footprint is essential for mitigating climate change and promoting a healthier planet for future generations. It requires collective effort and awareness to make meaningful progress.",
        qs: [
          { q: "What is the main topic of the talk?", opts: ["The effects of global warming", "The concept of the carbon footprint", "The benefits of renewable energy", "The role of governments in sustainability"], ans: 1 },
          { q: "According to the talk, what can individuals do to lower their carbon footprint?", opts: ["Increase meat consumption", "Use public transportation", "Manufacture more goods", "Trap heat in the atmosphere"], ans: 1 },
          { q: "Why does the speaker mention livestock farming?", opts: ["To explain a source of methane emissions", "To discuss public transportation options", "To highlight energy-efficient practices", "To illustrate the impact of manufacturing goods"], ans: 0 },
          { q: "What can be inferred about the role of governments in reducing carbon footprints?", opts: ["They can only set emissions targets.", "They are the primary source of greenhouse gases.", "They can implement policies to promote carbon reduction.", "They have a minimal impact on sustainability."], ans: 2 }
        ]
      }
    ]
  },

  // ── SPEAKING ─────────────────────────────────────────────────────────────────
  sp: {
    listenRepeat: {
      context: "You are being trained to help customers use gym equipment properly. Listen to your trainer and repeat what he says. Repeat only once.",
      dirAudio: 'audio/Speaking/Listen and Repeat/Speaking_Listen_Repeat_Directions.ogg',
      items: [
        { text: "Here is how to start and adjust the treadmill.", audio: 'audio/Speaking/Listen and Repeat/Speaking_Listen_Repeat_1.ogg' },
        { text: "There are many benches in the weightlifting area.", audio: 'audio/Speaking/Listen and Repeat/Speaking_Listen_Repeat_2.ogg' },
        { text: "We do encourage the use of yoga mats for stretching out.", audio: 'audio/Speaking/Listen and Repeat/Speaking_Listen_Repeat_3.ogg' },
        { text: "The rowing machine is excellent for a full-body workout.", audio: 'audio/Speaking/Listen and Repeat/Speaking_Listen_Repeat_4.ogg' },
        { text: "We have plenty of exercise bikes for cardio training.", audio: 'audio/Speaking/Listen and Repeat/Speaking_Listen_Repeat_5.ogg' },
        { text: "Please use the wipes provided at each station for cleaning equipment after use.", audio: 'audio/Speaking/Listen and Repeat/Speaking_Listen_Repeat_6.ogg' },
        { text: "If you want to see great results quickly, consider joining our daily fitness classes.", audio: 'audio/Speaking/Listen and Repeat/Speaking_Listen_Repeat_7.ogg' }
      ]
    },
    interview: {
      context: "You have agreed to participate in a research study about career choices. You will have a short online interview with a researcher. The researcher will ask you some questions.",
      dirAudio: 'audio/Speaking/Interview/Speaking_Interview_Directions.ogg',
      qs: [
        { q: "From what you've seen, what kinds of careers do people around you tend to pursue? For example, do they work in healthcare, education, technology, or something else?", audio: 'audio/Speaking/Interview/Speaking_Interview_1.mp4' },
        { q: "When choosing a career, is job satisfaction your first priority, or do you focus more on salary? Why?", audio: 'audio/Speaking/Interview/Speaking_Interview_2.mp4' },
        { q: "In recent years, there has been a trend towards people changing careers multiple times throughout their lives instead of sticking to one profession. What are your thoughts on this trend? Do you think it's helpful or hurtful to workers?", audio: 'audio/Speaking/Interview/Speaking_Interview_3.mp4' },
        { q: "Some people believe that artificial intelligence will greatly change the kinds of jobs available in the future. Do you think this trend will continue in your chosen field? Why or why not?", audio: 'audio/Speaking/Interview/Speaking_Interview_4.mp4' }
      ]
    }
  }
};
