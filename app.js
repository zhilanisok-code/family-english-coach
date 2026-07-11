const scenes = [
  {
    id: "dinner",
    label: "吃饭",
    short: "饭桌 5 分钟",
    goal: "让孩子说出正在吃什么，以及喜不喜欢。",
    focusLine: "What are you eating?",
    adultGuides: [
      {
        en: "What are you eating?",
        zh: "你正在吃什么？",
        tip: "先让孩子看着碗里的东西回答，不需要背句子。"
      },
      {
        en: "Do you like it?",
        zh: "你喜欢吗？",
        tip: "如果孩子卡住，可以让他只回答 yes 或 no。"
      }
    ],
    familyBoosters: [
      {
        en: "Rice or noodles?",
        zh: "米饭还是面条？",
        tip: "选择题更容易让孩子接话。"
      },
      {
        en: "One more bite?",
        zh: "再吃一口？",
        tip: "适合任意家庭成员随口补一句。"
      }
    ],
    olderChildResponses: [
      { en: "I am eating rice and fish.", zh: "我正在吃米饭和鱼。" },
      { en: "The fish tastes good.", zh: "鱼很好吃。" },
      { en: "I like the soup best.", zh: "我最喜欢汤。" }
    ],
    youngerChildResponses: [
      { en: "rice", zh: "米饭" },
      { en: "fish", zh: "鱼" },
      { en: "yummy", zh: "好吃" }
    ],
    coachNotes: [
      "今天重点是让孩子愿意接话，不讲语法。孩子只说 rice 也算完成。",
      "如果 9 岁孩子嫌幼稚，直接让他说一句更像真实聊天的话：The fish tastes good.",
      "3 岁孩子只要能听到并模仿一个词就够，不需要重复训练。"
    ]
  },
  {
    id: "go_out",
    label: "出门",
    short: "玄关准备",
    goal: "让孩子用英语确认随身物品和出门动作。",
    focusLine: "Are you ready?",
    adultGuides: [
      {
        en: "Are you ready?",
        zh: "你准备好了吗？",
        tip: "站在门口问，不要提前上课式练习。"
      },
      {
        en: "Put on your shoes.",
        zh: "穿上鞋子。",
        tip: "配合真实动作，孩子更容易理解。"
      }
    ],
    familyBoosters: [
      { en: "Bag, please.", zh: "拿包。", tip: "短句适合忙乱出门时使用。" },
      { en: "Let's go.", zh: "走吧。", tip: "作为最后一句收尾。" }
    ],
    olderChildResponses: [
      { en: "I am ready.", zh: "我准备好了。" },
      { en: "I have my water bottle.", zh: "我带了水杯。" },
      { en: "I need my jacket.", zh: "我需要外套。" }
    ],
    youngerChildResponses: [
      { en: "shoes", zh: "鞋子" },
      { en: "bag", zh: "包" },
      { en: "go", zh: "走" }
    ],
    coachNotes: [
      "出门场景不要追求完整练习，能自然说出一两句就够。",
      "孩子拖拉时别用英语催太多，只保留一句 Let's go.",
      "3 岁孩子可以只做动作，不一定要开口。"
    ]
  },
  {
    id: "bath",
    label: "洗澡",
    short: "动作词输入",
    goal: "用简单动作词建立英语输入，不做句型压力。",
    focusLine: "Wash your hands.",
    adultGuides: [
      { en: "Wash your hands.", zh: "洗手。", tip: "边做动作边说，降低解释成本。" },
      { en: "The water is warm.", zh: "水是温的。", tip: "让孩子感受后再跟一句 warm。" }
    ],
    familyBoosters: [
      { en: "Soap, please.", zh: "肥皂。", tip: "用物品词补充互动。" },
      { en: "All clean.", zh: "洗干净了。", tip: "适合结束时使用。" }
    ],
    olderChildResponses: [
      { en: "The water is warm.", zh: "水是温的。" },
      { en: "I can wash my hands.", zh: "我会洗手。" },
      { en: "I need a towel.", zh: "我需要毛巾。" }
    ],
    youngerChildResponses: [
      { en: "water", zh: "水" },
      { en: "soap", zh: "肥皂" },
      { en: "towel", zh: "毛巾" }
    ],
    coachNotes: [
      "洗澡场景以听懂为主，不建议长时间练习。",
      "如果孩子正在玩水，只说 water、soap、towel 三个词即可。",
      "9 岁孩子可以用 I need... 句型表达真实需求。"
    ]
  },
  {
    id: "bedtime",
    label: "睡前",
    short: "轻声复盘",
    goal: "用温和英文回顾一天，适合低压力表达。",
    focusLine: "What was fun today?",
    adultGuides: [
      { en: "What was fun today?", zh: "今天什么事情有趣？", tip: "让孩子选一件事说，不追问细节。" },
      { en: "Good night. Sleep tight.", zh: "晚安，睡个好觉。", tip: "固定成睡前仪式句。" }
    ],
    familyBoosters: [
      { en: "Sweet dreams.", zh: "做个好梦。", tip: "可以作为全家都能说的收尾。" },
      { en: "One hug?", zh: "抱一下？", tip: "短句配合动作，孩子更愿意模仿。" }
    ],
    olderChildResponses: [
      { en: "Playing outside was fun.", zh: "在外面玩很有趣。" },
      { en: "I liked my English class.", zh: "我喜欢今天的英语课。" },
      { en: "I feel sleepy now.", zh: "我现在困了。" }
    ],
    youngerChildResponses: [
      { en: "night", zh: "夜晚" },
      { en: "hug", zh: "拥抱" },
      { en: "sleep", zh: "睡觉" }
    ],
    coachNotes: [
      "睡前不要纠错，稳定情绪比输出更重要。",
      "如果孩子只想听，你可以自己说一句并结束。",
      "把 Good night. Sleep tight. 固定下来，形成可复用仪式。"
    ]
  },
  {
    id: "weekend",
    label: "周末外出",
    short: "路上聊天",
    goal: "把路上看到的东西变成英语输入和简单表达。",
    focusLine: "What can you see?",
    adultGuides: [
      { en: "What can you see?", zh: "你能看到什么？", tip: "指着真实物体问，不要求孩子想象。" },
      { en: "Look at that tree.", zh: "看那棵树。", tip: "把注意力拉到眼前环境。" }
    ],
    familyBoosters: [
      { en: "Big or small?", zh: "大的还是小的？", tip: "用二选一降低回答难度。" },
      { en: "What color?", zh: "什么颜色？", tip: "适合给 3 岁孩子做输入。" }
    ],
    olderChildResponses: [
      { en: "I can see a big tree.", zh: "我能看到一棵大树。" },
      { en: "The car is very fast.", zh: "那辆车很快。" },
      { en: "I want to go to the park.", zh: "我想去公园。" }
    ],
    youngerChildResponses: [
      { en: "tree", zh: "树" },
      { en: "car", zh: "车" },
      { en: "red", zh: "红色" }
    ],
    coachNotes: [
      "周末外出适合做观察，不适合做背诵。",
      "9 岁孩子可以用 I can see... 造句，够用就停。",
      "3 岁孩子可以只说颜色或物品，不需要完整句。"
    ]
  }
];

const coachActions = [
  "孩子只说单词怎么办？",
  "孩子觉得英文很尴尬怎么办？",
  "今天时间很短怎么做？"
];

const coachReplies = [
  "先接住单词：Yes, rice. 再补一句 You are eating rice. 不要求孩子重复。",
  "成人先自然说，不要求孩子表演。把英文藏在真实动作里，压力会小很多。",
  "只做一问一答即可。今天完成一句成人引导和一个孩子回应，就算有效。"
];

const iconMap = {
  adultGuides:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"></path><path d="M4 21a8 8 0 0 1 16 0"></path></svg>',
  familyBoosters:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"></path></svg>',
  olderChildResponses:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5"></path><path d="M4 5h10a4 4 0 0 1 0 8H4"></path><path d="M14 13l6 6"></path></svg>',
  youngerChildResponses:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18"></path><path d="M5 8h14"></path><path d="M7 16h10"></path></svg>'
};

const groupConfig = [
  ["adultGuides", "成人引导", "谁带孩子都可以用"],
  ["familyBoosters", "家庭互动", "任意家庭成员可选补一句"],
  ["olderChildResponses", "9 岁回应", "完整短句，不强求背诵"],
  ["youngerChildResponses", "3 岁回应", "单词或短短语就够"]
];

const adultPracticeScenes = [
  {
    id: "adult_family",
    label: "家庭陪伴",
    short: "家里自然说",
    goal: "把照顾孩子、提醒动作、表达感受这些日常话说顺。",
    focusLine: "Let's get ready for dinner.",
    prompts: [
      { zh: "我们准备吃饭吧。", en: "Let's get ready for dinner." },
      { zh: "先洗手，然后我们一起吃饭。", en: "Wash your hands first, then we can eat together." },
      { zh: "你可以慢慢说，不用着急。", en: "You can say it slowly. No rush." }
    ],
    drills: [
      {
        zh: "我们准备吃饭吧。",
        en: "Let's get ready for dinner.",
        pattern: "Let's get ready for + 事情。"
      },
      {
        zh: "先洗手，然后我们一起吃饭。",
        en: "Wash your hands first, then we can eat together.",
        pattern: "first, then 用来表达先后顺序。"
      },
      {
        zh: "你可以慢慢说，不用着急。",
        en: "You can say it slowly. No rush.",
        pattern: "适合孩子卡住时降低压力。"
      }
    ]
  },
  {
    id: "adult_project",
    label: "项目会议",
    short: "进度和风险",
    goal: "练会用英文同步项目进度、风险和下一步安排。",
    focusLine: "The biggest risk right now is the acceptance timeline.",
    prompts: [
      { zh: "这个项目现在最大的风险是验收时间。", en: "The biggest risk right now is the acceptance timeline." },
      { zh: "我们需要先确认负责人和截止时间。", en: "We need to confirm the owner and the deadline first." },
      { zh: "我会在周五前同步下一步安排。", en: "I will share the next steps by Friday." }
    ],
    drills: [
      {
        zh: "这个项目现在最大的风险是验收时间。",
        en: "The biggest risk right now is the acceptance timeline.",
        pattern: "The biggest risk right now is + 风险点。"
      },
      {
        zh: "我们需要先确认负责人和截止时间。",
        en: "We need to confirm the owner and the deadline first.",
        pattern: "confirm the owner and the deadline 是管理沟通常用表达。"
      },
      {
        zh: "我会在周五前同步下一步安排。",
        en: "I will share the next steps by Friday.",
        pattern: "I will + 动作 + by + 时间。"
      }
    ]
  },
  {
    id: "adult_people",
    label: "人员沟通",
    short: "招聘和协同",
    goal: "练习人员安排、招聘需求、跨部门沟通里的英文表达。",
    focusLine: "We need to close this hiring gap as soon as possible.",
    prompts: [
      { zh: "我们需要尽快补上这个人力缺口。", en: "We need to close this hiring gap as soon as possible." },
      { zh: "这个岗位更需要沟通能力和推进能力。", en: "This role needs strong communication and follow-through skills." },
      { zh: "我想先对齐优先级，再安排下一步。", en: "I want to align on the priorities first, then plan the next steps." }
    ],
    drills: [
      {
        zh: "我们需要尽快补上这个人力缺口。",
        en: "We need to close this hiring gap as soon as possible.",
        pattern: "close this hiring gap 比 simply hire 更像管理表达。"
      },
      {
        zh: "这个岗位更需要沟通能力和推进能力。",
        en: "This role needs strong communication and follow-through skills.",
        pattern: "follow-through skills 表示能把事情推进到底。"
      },
      {
        zh: "我想先对齐优先级，再安排下一步。",
        en: "I want to align on the priorities first, then plan the next steps.",
        pattern: "align on the priorities 是会议里很常用的说法。"
      }
    ]
  },
  {
    id: "adult_travel",
    label: "出差接待",
    short: "路上和会面",
    goal: "覆盖出差、接待客户、简单寒暄和安排确认。",
    focusLine: "Thank you for making time to meet with us.",
    prompts: [
      { zh: "谢谢你抽时间和我们见面。", en: "Thank you for making time to meet with us." },
      { zh: "我先简单介绍一下今天的安排。", en: "Let me briefly walk you through today's agenda." },
      { zh: "如果时间合适，我们下午再继续讨论。", en: "If the timing works, we can continue the discussion this afternoon." }
    ],
    drills: [
      {
        zh: "谢谢你抽时间和我们见面。",
        en: "Thank you for making time to meet with us.",
        pattern: "making time 比 taking time 更自然、礼貌。"
      },
      {
        zh: "我先简单介绍一下今天的安排。",
        en: "Let me briefly walk you through today's agenda.",
        pattern: "walk you through 表示带对方过一遍。"
      },
      {
        zh: "如果时间合适，我们下午再继续讨论。",
        en: "If the timing works, we can continue the discussion this afternoon.",
        pattern: "If the timing works 是温和确认时间的表达。"
      }
    ]
  }
];

const growthProfiles = {
  older: {
    title: "大女儿进阶英语",
    kicker: "进阶英语",
    goal: "用更像大孩子的表达练听、说、读、写，慢慢铺好进阶能力。",
    checkLabel: "完成今日进阶练习",
    doneLabel: "今日进阶已完成",
    favoriteGroup: "大女儿进阶",
    modules: [
      {
        id: "daily_questions",
        label: "日常问答",
        short: "自然回答",
        focusLine: "I usually read for a while after dinner.",
        prompt: "What do you usually do after dinner?",
        zh: "晚饭后你通常做什么？",
        answer: "I usually read for a while after dinner. Sometimes I also play with my sister.",
        task: "先回答 1 句，再加一个 because 或 sometimes。",
        chips: ["usually", "sometimes", "because", "after dinner"]
      },
      {
        id: "picture_talk",
        label: "图片描述",
        short: "看图说话",
        focusLine: "There is a girl reading in the living room.",
        prompt: "Describe a family picture.",
        zh: "描述一张家庭照片。",
        answer: "There is a girl reading in the living room. Her little sister is playing with toys next to her.",
        task: "用 There is / There are 说 2 句，再补一个动作。",
        chips: ["There is", "next to", "reading", "playing"]
      },
      {
        id: "short_reading",
        label: "读一段",
        short: "理解短文",
        focusLine: "Mia likes weekends because she can spend more time with her family.",
        prompt: "Read and answer: Why does Mia like weekends?",
        zh: "读短文并回答：Mia 为什么喜欢周末？",
        answer: "Mia likes weekends because she can spend more time with her family.",
        task: "听一遍，读一遍，再用 because 回答问题。",
        chips: ["weekends", "spend time", "family", "because"]
      },
      {
        id: "write_one",
        label: "写一句",
        short: "邮件和留言",
        focusLine: "I am writing to tell you about my weekend.",
        prompt: "Write one sentence about your weekend.",
        zh: "写一句关于周末的话。",
        answer: "I am writing to tell you about my weekend. I went to the park and had a great time.",
        task: "先写 1 句，再口头换一个地点或活动。",
        chips: ["I am writing to", "weekend", "went to", "had a great time"]
      }
    ]
  },
  younger: {
    title: "听听说说",
    kicker: "启蒙输入",
    goal: "用动作、物品和固定小句做轻松输入，只要愿意听和模仿一个词就算有效。",
    checkLabel: "完成今日听说",
    doneLabel: "今日听说已完成",
    favoriteGroup: "听听说说",
    modules: [
      {
        id: "actions",
        label: "动作词",
        short: "边做边听",
        focusLine: "Jump, jump, jump.",
        prompt: "Do the action.",
        zh: "跟着动作听一听。",
        answer: "Jump, jump, jump. Clap your hands. Turn around.",
        task: "成人做动作说英文，孩子愿意跟一个动作就够。",
        chips: ["jump", "clap", "turn", "go"]
      },
      {
        id: "colors",
        label: "颜色选择",
        short: "二选一",
        focusLine: "Red or blue?",
        prompt: "Choose one color.",
        zh: "选一个颜色。",
        answer: "Red or blue? I like red. Give me the blue one, please.",
        task: "拿真实物品问二选一，不要求完整句。",
        chips: ["red", "blue", "yellow", "green"]
      },
      {
        id: "bedtime_words",
        label: "睡前小句",
        short: "固定仪式",
        focusLine: "Good night. Sweet dreams.",
        prompt: "Say good night.",
        zh: "睡前固定说一句。",
        answer: "Good night. Sweet dreams. I love you.",
        task: "每天固定同一句，孩子只听也可以。",
        chips: ["night", "sleep", "hug", "love"]
      },
      {
        id: "toys",
        label: "玩具和家人",
        short: "物品词",
        focusLine: "Where is your teddy bear?",
        prompt: "Find the toy.",
        zh: "找一找玩具。",
        answer: "Where is your teddy bear? Here it is. My teddy bear is soft.",
        task: "用玩具做输入，孩子说 teddy 或 bear 就算完成。",
        chips: ["teddy bear", "doll", "ball", "soft"]
      }
    ]
  }
};

const familyLearningByScene = {
  dinner: {
    title: "饭桌词卡和小阅读",
    goal: "把饭桌上真实会说的话留下来，先会用，再慢慢记住。",
    words: [
      { en: "spoon", zh: "勺子", example: "Can I have a spoon, please?" },
      { en: "soup", zh: "汤", example: "The soup is warm." },
      { en: "more", zh: "更多", example: "Can I have more rice?" },
      { en: "finish", zh: "吃完/完成", example: "Please finish your soup." },
      { en: "yummy", zh: "好吃", example: "This fish is yummy." }
    ],
    reading: {
      title: "Dinner at Home",
      body: "It is dinner time. Mia has rice, fish, and soup. The soup is warm. Dad asks, \"Do you like it?\" Mia says, \"Yes, it is yummy.\" Her little sister points to the spoon and says, \"spoon.\" Everyone smiles.",
      prompt: "说一句：你今天晚饭最喜欢什么？",
      favoriteLine: "The soup is warm."
    }
  },
  go_out: {
    title: "出门词卡和小阅读",
    goal: "把出门前常用的物品和动作变成自然提醒。",
    words: [
      { en: "ready", zh: "准备好了", example: "Are you ready?" },
      { en: "shoes", zh: "鞋子", example: "Put on your shoes." },
      { en: "jacket", zh: "外套", example: "I need my jacket." },
      { en: "water bottle", zh: "水杯", example: "I have my water bottle." },
      { en: "let's go", zh: "走吧", example: "Let's go to the park." }
    ],
    reading: {
      title: "Before We Go",
      body: "The family is going out. Mia puts on her shoes. She takes her water bottle. Mom says, \"Are you ready?\" Mia checks her bag and says, \"I am ready.\" Her little sister waves and says, \"go.\"",
      prompt: "说一句：出门前你要带什么？",
      favoriteLine: "I have my water bottle."
    }
  },
  bath: {
    title: "洗澡词卡和小阅读",
    goal: "用动作和物品词做轻松输入，不拉长练习时间。",
    words: [
      { en: "water", zh: "水", example: "The water is warm." },
      { en: "soap", zh: "肥皂", example: "Use the soap, please." },
      { en: "towel", zh: "毛巾", example: "I need a towel." },
      { en: "wash", zh: "洗", example: "Wash your hands." },
      { en: "clean", zh: "干净", example: "All clean." }
    ],
    reading: {
      title: "All Clean",
      body: "It is bath time. The water is warm. Mia washes her hands with soap. Her little sister plays with water and says, \"water.\" Mom gives them a towel. Now everyone is clean.",
      prompt: "说一句：洗澡时你会用到什么？",
      favoriteLine: "The water is warm."
    }
  },
  bedtime: {
    title: "睡前词卡和小阅读",
    goal: "把睡前固定小句沉淀下来，变成家庭仪式。",
    words: [
      { en: "sleepy", zh: "困了", example: "I feel sleepy now." },
      { en: "hug", zh: "拥抱", example: "Can I have one hug?" },
      { en: "dream", zh: "梦", example: "Sweet dreams." },
      { en: "story", zh: "故事", example: "Let's read one story." },
      { en: "good night", zh: "晚安", example: "Good night. Sleep tight." }
    ],
    reading: {
      title: "Good Night",
      body: "Mia is sleepy. She reads one story with Mom. Her little sister gives her a hug. Mom says, \"Good night. Sweet dreams.\" Mia says, \"Good night.\" The room is quiet.",
      prompt: "说一句：睡前你想做什么？",
      favoriteLine: "Good night. Sweet dreams."
    }
  },
  weekend: {
    title: "周末词卡和小阅读",
    goal: "用路上看到的东西做观察表达，不需要专门坐下来学。",
    words: [
      { en: "park", zh: "公园", example: "I want to go to the park." },
      { en: "tree", zh: "树", example: "I can see a big tree." },
      { en: "fast", zh: "快的", example: "The car is very fast." },
      { en: "outside", zh: "外面", example: "Let's play outside." },
      { en: "color", zh: "颜色", example: "What color is it?" }
    ],
    reading: {
      title: "A Weekend Walk",
      body: "On the weekend, Mia walks outside with her family. She sees a big tree and a red car. Her little sister points at the car. Dad asks, \"What color is it?\" Mia says, \"It is red.\"",
      prompt: "说一句：你在路上能看到什么？",
      favoriteLine: "I can see a big tree."
    }
  }
};

const learningProfiles = {
  family: {
    kicker: "家庭输入",
    title: "词卡和小阅读",
    goal: "从今天的家庭场景里挑词和短句，少量、可复用。",
    emptyTitle: "今日词卡和小阅读"
  },
  adult: {
    kicker: "我的输入",
    title: "我的词卡和小阅读",
    goal: "把自己会用到的表达变成短语、例句和一小段输入。",
    words: [
      { en: "align on", zh: "对齐", example: "Let's align on the next steps first." },
      { en: "deadline", zh: "截止时间", example: "We need to confirm the deadline." },
      { en: "follow-through", zh: "推进到底", example: "This role needs strong follow-through skills." },
      { en: "make time", zh: "抽时间", example: "Thank you for making time to meet with us." },
      { en: "briefly", zh: "简短地", example: "Let me briefly walk you through the plan." }
    ],
    reading: {
      title: "Five Useful Minutes",
      body: "Today I do not need a long study session. I only need five useful minutes. I choose one real situation, say one sentence out loud, and reuse it later with my family or at work. Small, repeated practice is easier to keep.",
      prompt: "说一句：今天你最想复用哪一句？",
      favoriteLine: "Small, repeated practice is easier to keep."
    }
  },
  older: {
    kicker: "进阶输入",
    title: "进阶词卡和小阅读",
    goal: "用短语、短文和一句回答，补足听、说、读、写的输入。",
    words: [
      { en: "usually", zh: "通常", example: "I usually read after dinner." },
      { en: "describe", zh: "描述", example: "Describe one thing in the picture." },
      { en: "because", zh: "因为", example: "I like weekends because I can play outside." },
      { en: "next to", zh: "在旁边", example: "My sister is next to me." },
      { en: "spend time", zh: "花时间/共度时间", example: "I spend time with my family." }
    ],
    reading: {
      title: "Mia's Weekend",
      body: "Mia likes weekends because she can spend more time with her family. On Saturday morning, she reads a story in the living room. Her little sister plays with a teddy bear next to her. In the afternoon, they go to the park. Mia sees a big tree and describes it to Dad.",
      prompt: "回答一句：Why does Mia like weekends?",
      favoriteLine: "Mia likes weekends because she can spend more time with her family."
    }
  },
  younger: {
    kicker: "轻输入",
    title: "听听词卡和小阅读",
    goal: "只做词、动作和固定小句，愿意听或模仿一个词就算有效。",
    words: [
      { en: "jump", zh: "跳", example: "Jump, jump, jump." },
      { en: "clap", zh: "拍手", example: "Clap your hands." },
      { en: "red", zh: "红色", example: "Red or blue?" },
      { en: "teddy bear", zh: "泰迪熊", example: "Where is your teddy bear?" },
      { en: "good night", zh: "晚安", example: "Good night. Sweet dreams." }
    ],
    reading: {
      title: "A Tiny Story",
      body: "A red ball. A blue cup. A soft teddy bear. Jump, clap, hug. Good night.",
      prompt: "听完选一个词说出来：red、ball、bear、hug。",
      favoriteLine: "A soft teddy bear."
    }
  }
};

const scenePresets = [
  {
    keys: ["医院", "看病", "医生", "发烧", "感冒"],
    label: "去医院",
    short: "看病路上",
    object: "doctor",
    zhObject: "医生",
    place: "hospital",
    zhPlace: "医院",
    action: "feel better",
    zhAction: "感觉好一点"
  },
  {
    keys: ["超市", "水果", "买菜", "购物", "买奶茶", "奶茶"],
    label: "买东西",
    short: "购物聊天",
    object: "apple",
    zhObject: "苹果",
    place: "shop",
    zhPlace: "商店",
    action: "buy apples",
    zhAction: "买苹果"
  },
  {
    keys: ["坐车", "开车", "地铁", "公交", "路上"],
    label: "坐车",
    short: "路上 5 分钟",
    object: "car",
    zhObject: "车",
    place: "road",
    zhPlace: "路上",
    action: "look outside",
    zhAction: "看窗外"
  },
  {
    keys: ["作业", "写作业", "读书", "练琴", "学习"],
    label: "写作业",
    short: "学习前后",
    object: "book",
    zhObject: "书",
    place: "desk",
    zhPlace: "书桌",
    action: "finish my homework",
    zhAction: "完成作业"
  },
  {
    keys: ["公园", "运动", "散步", "游乐场", "户外"],
    label: "去公园",
    short: "户外观察",
    object: "tree",
    zhObject: "树",
    place: "park",
    zhPlace: "公园",
    action: "play outside",
    zhAction: "在外面玩"
  }
];

const defaultPreset = {
  label: "自定义场景",
  short: "真实生活",
  object: "thing",
  zhObject: "东西",
  place: "home",
  zhPlace: "家里",
  action: "try it",
  zhAction: "试一试"
};

const storedGeneratedScene = loadGeneratedScene();
if (storedGeneratedScene) {
  scenes.unshift(storedGeneratedScene);
}

let activeSceneId = storedGeneratedScene ? storedGeneratedScene.id : "dinner";
let activeAdultSceneId = localStorage.getItem("familyEnglishAdultScene") || adultPracticeScenes[0].id;
let activeGrowthModuleId = localStorage.getItem("familyEnglishGrowthModule") || growthProfiles.older.modules[0].id;
let currentMode = localStorage.getItem("familyEnglishMode") || "family";
let activeCoachIndex = 0;
let checkIns = loadCheckIns();
let favoriteLines = loadFavorites();
let adultReadLines = loadAdultReadLines();
let wordStates = loadWordStates();
let readingRecords = loadReadingRecords();
let pronunciationRecords = loadPronunciationRecords();
let availableEnglishVoices = [];
let selectedVoiceURI = localStorage.getItem("familyEnglishVoiceURI") || "";
let selectedSpeed = localStorage.getItem("familyEnglishSpeed") || "slow";
let olderLevel = localStorage.getItem("familyEnglishOlderLevel") || "standard";
let youngerLevel = localStorage.getItem("familyEnglishYoungerLevel") || "word";
let generationVariant = Number(localStorage.getItem("familyEnglishGenerationVariant") || "0");
let adultAnswerVisible = false;
let activePronunciationTarget = null;
let activeRecognition = null;
let activeMediaRecorder = null;
let activeAudioChunks = [];
let activeRecordingUrl = "";
let activePronunciationSession = null;

if (olderLevel === "pet") {
  olderLevel = "advanced";
  localStorage.setItem("familyEnglishOlderLevel", olderLevel);
}

if (!["family", "adult", "older", "younger"].includes(currentMode)) {
  currentMode = "family";
}

if (!adultPracticeScenes.some((scene) => scene.id === activeAdultSceneId)) {
  activeAdultSceneId = adultPracticeScenes[0].id;
}

const modeSwitch = document.querySelector("#modeSwitch");
const familyModeViews = document.querySelectorAll(".family-mode-view");
const adultModeViews = document.querySelectorAll(".adult-mode-view");
const growthModeViews = document.querySelectorAll(".growth-mode-view");
const sceneTabs = document.querySelector("#sceneTabs");
const talkMenu = document.querySelector("#talkMenu");
const sceneTitle = document.querySelector("#sceneTitle");
const sceneGoal = document.querySelector("#sceneGoal");
const coachNote = document.querySelector("#coachNote");
const coachActionsEl = document.querySelector("#coachActions");
const progressStrip = document.querySelector("#progressStrip");
const streakCount = document.querySelector("#streakCount");
const todayText = document.querySelector("#todayText");
const playSceneBtn = document.querySelector("#playSceneBtn");
const refreshCoachBtn = document.querySelector("#refreshCoachBtn");
const checkForm = document.querySelector("#checkForm");
const completionState = document.querySelector("#completionState");
const voiceSelect = document.querySelector("#voiceSelect");
const voiceHint = document.querySelector("#voiceHint");
const speedControls = document.querySelector("#speedControls");
const customSceneInput = document.querySelector("#customSceneInput");
const generateCustomBtn = document.querySelector("#generateCustomBtn");
const regenerateBtn = document.querySelector("#regenerateBtn");
const olderLevelControls = document.querySelector("#olderLevelControls");
const youngerLevelControls = document.querySelector("#youngerLevelControls");
const favoritesList = document.querySelector("#favoritesList");
const clearFavoritesBtn = document.querySelector("#clearFavoritesBtn");
const reviewSummary = document.querySelector("#reviewSummary");
const reviewTitle = document.querySelector("#reviewTitle");
const adultTabs = document.querySelector("#adultTabs");
const adultPracticeTitle = document.querySelector("#adultPracticeTitle");
const adultPracticeGoal = document.querySelector("#adultPracticeGoal");
const adultPromptZh = document.querySelector("#adultPromptZh");
const adultPromptAnswer = document.querySelector("#adultPromptAnswer");
const showAdultAnswerBtn = document.querySelector("#showAdultAnswerBtn");
const adultDrillList = document.querySelector("#adultDrillList");
const adultCheckBtn = document.querySelector("#adultCheckBtn");
const playAdultFocusBtn = document.querySelector("#playAdultFocusBtn");
const growthKicker = document.querySelector("#growthKicker");
const growthTitle = document.querySelector("#growthTitle");
const growthGoal = document.querySelector("#growthGoal");
const growthTabs = document.querySelector("#growthTabs");
const growthCard = document.querySelector("#growthCard");
const growthCheckBtn = document.querySelector("#growthCheckBtn");
const playGrowthFocusBtn = document.querySelector("#playGrowthFocusBtn");
const learningKicker = document.querySelector("#learningKicker");
const learningTitle = document.querySelector("#learningTitle");
const learningGoal = document.querySelector("#learningGoal");
const playWordSetBtn = document.querySelector("#playWordSetBtn");
const wordProgressText = document.querySelector("#wordProgressText");
const wordCardList = document.querySelector("#wordCardList");
const readingTitle = document.querySelector("#readingTitle");
const readingBody = document.querySelector("#readingBody");
const readingPrompt = document.querySelector("#readingPrompt");
const playReadingBtn = document.querySelector("#playReadingBtn");
const readPronunciationBtn = document.querySelector("#readPronunciationBtn");
const favoriteReadingBtn = document.querySelector("#favoriteReadingBtn");
const markReadingBtn = document.querySelector("#markReadingBtn");
const pronunciationPanel = document.querySelector("#pronunciationPanel");
const pronunciationTitle = document.querySelector("#pronunciationTitle");
const pronunciationScore = document.querySelector("#pronunciationScore");
const pronunciationTarget = document.querySelector("#pronunciationTarget");
const pronunciationResult = document.querySelector("#pronunciationResult");
const playPronunciationTargetBtn = document.querySelector("#playPronunciationTargetBtn");
const stopPronunciationBtn = document.querySelector("#stopPronunciationBtn");
const playRecordingBtn = document.querySelector("#playRecordingBtn");

function loadCheckIns() {
  try {
    return JSON.parse(localStorage.getItem("familyEnglishCheckIns") || "[]");
  } catch {
    return [];
  }
}

function saveCheckIns() {
  localStorage.setItem("familyEnglishCheckIns", JSON.stringify(checkIns));
}

function loadFavorites() {
  try {
    return JSON.parse(localStorage.getItem("familyEnglishFavorites") || "[]");
  } catch {
    return [];
  }
}

function saveFavorites() {
  localStorage.setItem("familyEnglishFavorites", JSON.stringify(favoriteLines));
}

function loadAdultReadLines() {
  try {
    return JSON.parse(localStorage.getItem("familyEnglishAdultReadLines") || "[]");
  } catch {
    return [];
  }
}

function saveAdultReadLines() {
  localStorage.setItem("familyEnglishAdultReadLines", JSON.stringify(adultReadLines));
}

function loadWordStates() {
  try {
    const parsed = JSON.parse(localStorage.getItem("familyEnglishWordStates") || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveWordStates() {
  localStorage.setItem("familyEnglishWordStates", JSON.stringify(wordStates));
}

function loadReadingRecords() {
  try {
    return JSON.parse(localStorage.getItem("familyEnglishReadingRecords") || "[]");
  } catch {
    return [];
  }
}

function saveReadingRecords() {
  localStorage.setItem("familyEnglishReadingRecords", JSON.stringify(readingRecords));
}

function loadPronunciationRecords() {
  try {
    return JSON.parse(localStorage.getItem("familyEnglishPronunciationRecords") || "[]");
  } catch {
    return [];
  }
}

function savePronunciationRecords() {
  localStorage.setItem("familyEnglishPronunciationRecords", JSON.stringify(pronunciationRecords));
}

function loadGeneratedScene() {
  try {
    const scene = JSON.parse(localStorage.getItem("familyEnglishGeneratedScene") || "null");
    return scene && scene.id && scene.label ? scene : null;
  } catch {
    return null;
  }
}

function saveGeneratedScene(scene) {
  localStorage.setItem("familyEnglishGeneratedScene", JSON.stringify(scene));
}

function getTodayKey(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
}

function formatToday() {
  const formatter = new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric",
    weekday: "short"
  });
  const modeLabels = {
    family: "今日 5 分钟家里自然说",
    adult: "今日 5 分钟我的表达",
    older: "今日 10 分钟进阶英语",
    younger: "今日 3 分钟听听说说"
  };
  const modeLabel = modeLabels[currentMode] || modeLabels.family;
  todayText.textContent = `${formatter.format(new Date())} · ${modeLabel}`;
}

function currentScene() {
  return scenes.find((scene) => scene.id === activeSceneId) || scenes[0];
}

function currentAdultScene() {
  return adultPracticeScenes.find((scene) => scene.id === activeAdultSceneId) || adultPracticeScenes[0];
}

function currentGrowthProfile() {
  return growthProfiles[currentMode] || growthProfiles.older;
}

function currentGrowthModule() {
  const profile = currentGrowthProfile();
  return profile.modules.find((module) => module.id === activeGrowthModuleId) || profile.modules[0];
}

function fallbackFamilyLearning(scene) {
  const guide = scene.adultGuides?.[0] || { en: scene.focusLine, zh: "今日重点句" };
  const booster = scene.familyBoosters?.[0] || guide;
  const older = getLinesForGroup(scene, "olderChildResponses")[0] || guide;
  const younger = getLinesForGroup(scene, "youngerChildResponses")[0] || booster;

  return {
    title: `${scene.label}词卡和小阅读`,
    goal: "从今天生成的场景里挑几句可复用表达，先会说，再慢慢记住。",
    words: [
      { en: guide.en, zh: guide.zh, example: guide.en },
      { en: booster.en, zh: booster.zh, example: booster.en },
      { en: older.en, zh: older.zh, example: older.en },
      { en: younger.en, zh: younger.zh, example: younger.en }
    ],
    reading: {
      title: `${scene.label} Mini Reading`,
      body: "Today we use English in real life. One person asks a short question. Another person answers with one word or one sentence. That is enough for today.",
      prompt: "说一句：今天这个场景里你想复用哪一句？",
      favoriteLine: guide.en
    }
  };
}

function currentLearningContent() {
  if (currentMode === "family") {
    const scene = currentScene();
    const pack = familyLearningByScene[scene.id] || fallbackFamilyLearning(scene);
    return {
      ...learningProfiles.family,
      ...pack,
      kicker: learningProfiles.family.kicker
    };
  }

  return learningProfiles[currentMode] || learningProfiles.family;
}

function entryMode(item) {
  return item.mode || "family";
}

function currentProgressId() {
  if (currentMode === "adult") return activeAdultSceneId;
  if (currentMode === "older" || currentMode === "younger") return currentGrowthModule().id;
  return activeSceneId;
}

function todayPrompt(scene) {
  const day = new Date().getDate();
  return scene.prompts[day % scene.prompts.length];
}

function adultReadKey(sceneId, text) {
  return `${getTodayKey()}::${sceneId}::${text}`;
}

function isAdultLineRead(sceneId, text) {
  return adultReadLines.includes(adultReadKey(sceneId, text));
}

function adultReadCount(scene) {
  return scene.drills.filter((line) => isAdultLineRead(scene.id, line.en)).length;
}

function wordKey(word) {
  return `${currentMode}::${word.en}`;
}

function setWordState(key, state) {
  if (wordStates[key] === state) {
    delete wordStates[key];
  } else {
    wordStates[key] = state;
  }
  saveWordStates();
}

function readingKey(content = currentLearningContent()) {
  return `${getTodayKey()}::${currentMode}::${content.reading.title}`;
}

function isReadingDone(content = currentLearningContent()) {
  return readingRecords.includes(readingKey(content));
}

function pronunciationKey(text) {
  return `${currentMode}::${normalizeSpeechText(text)}`;
}

function latestPronunciationRecord(text) {
  const key = pronunciationKey(text);
  return pronunciationRecords.find((record) => record.key === key) || null;
}

function isActivePronunciation(text) {
  return (
    activePronunciationSession &&
    !activePronunciationSession.finished &&
    pronunciationKey(activePronunciationSession.text) === pronunciationKey(text)
  );
}

function scrollPronunciationPanelIntoView() {
  window.requestAnimationFrame(() => {
    pronunciationPanel.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

function normalizeSpeechText(text) {
  return String(text)
    .toLowerCase()
    .replace(/['']/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function speechTokens(text) {
  return normalizeSpeechText(text).split(" ").filter(Boolean);
}

function scorePronunciation(expectedText, spokenText) {
  const expectedTokens = speechTokens(expectedText);
  const spokenTokens = speechTokens(spokenText);
  if (!expectedTokens.length || !spokenTokens.length) {
    return {
      score: 0,
      matchedCount: 0,
      expectedCount: expectedTokens.length,
      missing: expectedTokens.slice(0, 6),
      feedback: "没有识别到有效英文。可以靠近手机，再读一遍。",
      transcript: spokenText || ""
    };
  }

  const spokenPool = [...spokenTokens];
  let matchedCount = 0;
  const missing = [];

  expectedTokens.forEach((token) => {
    const index = spokenPool.indexOf(token);
    if (index >= 0) {
      matchedCount += 1;
      spokenPool.splice(index, 1);
    } else if (token.length > 2 && !missing.includes(token)) {
      missing.push(token);
    }
  });

  const matchRate = matchedCount / expectedTokens.length;
  const lengthRatio = Math.min(spokenTokens.length, expectedTokens.length) / Math.max(spokenTokens.length, expectedTokens.length);
  const rawScore = Math.round(matchRate * 82 + lengthRatio * 18);
  const score = Math.max(15, Math.min(100, rawScore));

  let feedback = "先保证读完整，再慢慢追求自然。";
  if (score >= 90) {
    feedback = "读得很完整，可以继续练语速和自然连读。";
  } else if (score >= 75) {
    feedback = "整体不错，漏掉或读轻的词可以再补一遍。";
  } else if (score >= 55) {
    feedback = "关键词有命中，但完整度还不够，建议慢速跟读一次。";
  } else {
    feedback = "识别到的内容较少，建议先听原句，再分成两段读。";
  }

  return {
    score,
    matchedCount,
    expectedCount: expectedTokens.length,
    missing: missing.slice(0, 6),
    feedback,
    transcript: spokenText || ""
  };
}

function speechRecognitionConstructor() {
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

async function startPronunciation(text, label = "跟读", source = "line") {
  if (!text) return;

  stopActivePronunciation({ finalize: false });
  window.speechSynthesis?.cancel();
  if (activeRecordingUrl) {
    URL.revokeObjectURL(activeRecordingUrl);
    activeRecordingUrl = "";
  }

  const sessionId = Date.now();
  activePronunciationTarget = { text, label, source };
  activePronunciationSession = {
    id: sessionId,
    text,
    label,
    source,
    transcript: "",
    recognitionSupported: Boolean(speechRecognitionConstructor()),
    recorderSupported: "MediaRecorder" in window,
    stopping: false,
    finished: false,
    timer: null,
    stream: null
  };
  renderApp();
  renderPronunciationPanel({ status: "recording", targetText: text, label });
  scrollPronunciationPanelIntoView();

  let stream = null;
  if (navigator.mediaDevices?.getUserMedia && "MediaRecorder" in window) {
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (activePronunciationSession?.id !== sessionId) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      activePronunciationSession.stream = stream;
      const recordingChunks = [];
      const recorder = new MediaRecorder(stream);
      activeAudioChunks = recordingChunks;
      activeMediaRecorder = recorder;
      recorder.addEventListener("dataavailable", (event) => {
        if (event.data?.size) recordingChunks.push(event.data);
      });
      recorder.addEventListener("stop", () => {
        if (activePronunciationSession?.id !== sessionId || activePronunciationSession.cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        if (recordingChunks.length) {
          const blob = new Blob(recordingChunks, { type: recorder.mimeType || "audio/webm" });
          activeRecordingUrl = URL.createObjectURL(blob);
        }
        finishPronunciation(sessionId);
      });
      recorder.start();
    } catch (error) {
      activePronunciationSession.recorderSupported = false;
      activePronunciationSession.recorderError = error?.message || "无法打开麦克风录音。";
    }
  }

  const Recognition = speechRecognitionConstructor();
  if (Recognition) {
    try {
      activeRecognition = new Recognition();
      activeRecognition.lang = "en-US";
      activeRecognition.interimResults = true;
      activeRecognition.continuous = false;
      activeRecognition.maxAlternatives = 1;
      activeRecognition.addEventListener("result", (event) => {
        if (activePronunciationSession?.id !== sessionId) return;
        activePronunciationSession.transcript = Array.from(event.results)
          .map((result) => result[0]?.transcript || "")
          .join(" ")
          .trim();
      });
      activeRecognition.addEventListener("error", (event) => {
        if (activePronunciationSession?.id !== sessionId) return;
        activePronunciationSession.recognitionError = event.error || "识别失败";
      });
      activeRecognition.addEventListener("end", () => {
        if (activePronunciationSession?.id !== sessionId || activePronunciationSession.stopping) return;
        stopActivePronunciation();
      });
      activeRecognition.start();
    } catch (error) {
      activePronunciationSession.recognitionSupported = false;
      activePronunciationSession.recognitionError = error?.message || "当前浏览器无法开始语音识别。";
    }
  }

  if (!activePronunciationSession.recognitionSupported && !activePronunciationSession.recorderSupported) {
    finishPronunciation(sessionId, "unsupported");
    return;
  }

  activePronunciationSession.timer = window.setTimeout(() => {
    if (activePronunciationSession?.id === sessionId) stopActivePronunciation();
  }, 9000);
}

function stopActivePronunciation(options = { finalize: true }) {
  if (!activePronunciationSession || activePronunciationSession.finished) return;
  const shouldFinalize = options.finalize !== false;
  if (!shouldFinalize) activePronunciationSession.cancelled = true;
  activePronunciationSession.stopping = true;
  if (activePronunciationSession.timer) {
    window.clearTimeout(activePronunciationSession.timer);
    activePronunciationSession.timer = null;
  }

  if (activeRecognition) {
    try {
      activeRecognition.stop();
    } catch {
      // Some browsers throw if recognition already ended.
    }
    activeRecognition = null;
  }

  if (activeMediaRecorder && activeMediaRecorder.state !== "inactive") {
    try {
      activeMediaRecorder.stop();
    } catch {
      finishPronunciation(activePronunciationSession.id, shouldFinalize ? undefined : "cancelled");
    }
    return;
  }

  if (shouldFinalize) {
    finishPronunciation(activePronunciationSession.id);
  } else {
    activePronunciationSession.stream?.getTracks?.().forEach((track) => track.stop());
  }
}

function finishPronunciation(sessionId, forcedStatus) {
  const session = activePronunciationSession;
  if (!session || session.id !== sessionId || session.finished) return;
  session.finished = true;
  if (session.timer) window.clearTimeout(session.timer);
  session.stream?.getTracks?.().forEach((track) => track.stop());

  if (forcedStatus === "cancelled" || session.cancelled) {
    activePronunciationSession = null;
    return;
  }

  const unsupported = forcedStatus === "unsupported" || (!session.recognitionSupported && !session.transcript);
  if (unsupported) {
    if (session.source === "adult") {
      const key = adultReadKey(activeAdultSceneId, session.text);
      if (!adultReadLines.includes(key)) {
        adultReadLines.push(key);
        adultReadLines = adultReadLines.slice(-80);
        saveAdultReadLines();
      }
    }
    renderPronunciationPanel({
      status: "unsupported",
      targetText: session.text,
      label: session.label
    });
    activePronunciationSession = null;
    renderApp();
    return;
  }

  const result = scorePronunciation(session.text, session.transcript);
  const record = {
    key: pronunciationKey(session.text),
    targetText: session.text,
    label: session.label,
    source: session.source,
    date: getTodayKey(),
    createdAt: new Date().toISOString(),
    ...result
  };

  pronunciationRecords = pronunciationRecords.filter((item) => item.key !== record.key);
  pronunciationRecords.unshift(record);
  pronunciationRecords = pronunciationRecords.slice(0, 60);
  savePronunciationRecords();

  if (session.source === "adult") {
    const key = adultReadKey(activeAdultSceneId, session.text);
    if (!adultReadLines.includes(key)) {
      adultReadLines.push(key);
      adultReadLines = adultReadLines.slice(-80);
      saveAdultReadLines();
    }
  }

  renderPronunciationPanel(record);
  activePronunciationSession = null;
  renderApp();
}

function findPreset(input) {
  const text = input.toLowerCase();
  return scenePresets.find((preset) => preset.keys.some((key) => text.includes(key.toLowerCase()))) || defaultPreset;
}

function cleanSceneLabel(input, preset) {
  const trimmed = input.trim().replace(/\s+/g, " ");
  if (!trimmed) return preset.label;
  return trimmed.length > 12 ? `${trimmed.slice(0, 12)}...` : trimmed;
}

function createGeneratedScene(input, variant = 0) {
  const preset = findPreset(input);
  const label = cleanSceneLabel(input, preset);
  const id = `custom_${Date.now()}`;
  const variants = [
    {
      adult: [`What can you see in the ${preset.place}?`, `Do you want to ${preset.action}?`],
      adultZh: [`你在${preset.zhPlace}能看到什么？`, `你想${preset.zhAction}吗？`],
      booster: [`Look, a ${preset.object}.`, `Big or small?`],
      boosterZh: [`看，一个${preset.zhObject}。`, `大的还是小的？`]
    },
    {
      adult: [`Let's talk about the ${preset.object}.`, `How do you feel now?`],
      adultZh: [`我们聊聊${preset.zhObject}。`, `你现在感觉怎么样？`],
      booster: [`One more try?`, `Tell me one word.`],
      boosterZh: [`再试一次？`, `说一个词。`]
    },
    {
      adult: [`Can you say ${preset.object}?`, `What should we do next?`],
      adultZh: [`你会说 ${preset.object} 吗？`, `接下来我们做什么？`],
      booster: [`Good idea.`, `Let's do it.`],
      boosterZh: [`好主意。`, `我们开始吧。`]
    }
  ];
  const pack = variants[variant % variants.length];

  return {
    id,
    custom: true,
    label,
    short: "自定义",
    goal: `围绕“${label}”做 3-5 分钟家庭英语互动。`,
    focusLine: pack.adult[0],
    adultGuides: [
      { en: pack.adult[0], zh: pack.adultZh[0], tip: "直接在真实场景里说，不需要先解释语法。" },
      { en: pack.adult[1], zh: pack.adultZh[1], tip: "孩子卡住时，可以只让他说一个关键词。" }
    ],
    familyBoosters: [
      { en: pack.booster[0], zh: pack.boosterZh[0], tip: "任意家庭成员都可以补这句。" },
      { en: pack.booster[1], zh: pack.boosterZh[1], tip: "用短问题降低开口压力。" }
    ],
    olderChildResponses: [
      { en: `I can see a ${preset.object}.`, zh: `我能看到一个${preset.zhObject}。` },
      { en: `I want to ${preset.action}.`, zh: `我想${preset.zhAction}。` },
      { en: `This is useful in my daily life.`, zh: "这在我的日常生活里有用。" }
    ],
    olderLevels: {
      simple: [
        { en: `I see a ${preset.object}.`, zh: `我看到一个${preset.zhObject}。` },
        { en: "I like it.", zh: "我喜欢它。" }
      ],
      standard: [
        { en: `I can see a ${preset.object}.`, zh: `我能看到一个${preset.zhObject}。` },
        { en: `I want to ${preset.action}.`, zh: `我想${preset.zhAction}。` }
      ],
      advanced: [
        { en: `I can see a ${preset.object} in the ${preset.place}.`, zh: `我能在${preset.zhPlace}看到一个${preset.zhObject}。` },
        { en: `I want to ${preset.action} because it is important.`, zh: `我想${preset.zhAction}，因为这很重要。` },
        { en: `This is useful in my daily life.`, zh: "这在我的日常生活里有用。" }
      ]
    },
    youngerChildResponses: [
      { en: preset.object, zh: preset.zhObject },
      { en: preset.place, zh: preset.zhPlace },
      { en: "go", zh: "去/走" }
    ],
    youngerPhrases: [
      { en: `my ${preset.object}`, zh: `我的${preset.zhObject}` },
      { en: `go ${preset.place}`, zh: `去${preset.zhPlace}` },
      { en: "I like it", zh: "我喜欢" }
    ],
    coachNotes: [
      `今天围绕“${label}”说 1-2 句就够，重点是把英文放进真实生活。`,
      "如果孩子不接话，成人先自己说一句，再让孩子选一个词重复。",
      "不要把自定义场景变成考试，能自然出现一次英文就算有效。"
    ]
  };
}

function setGeneratedScene(scene) {
  const existingIndex = scenes.findIndex((item) => item.custom);
  if (existingIndex >= 0) {
    scenes.splice(existingIndex, 1, scene);
  } else {
    scenes.unshift(scene);
  }
  saveGeneratedScene(scene);
  activeSceneId = scene.id;
  activeCoachIndex = 0;
  renderApp();
}

function getLinesForGroup(scene, key) {
  if (key === "olderChildResponses" && scene.olderLevels?.[olderLevel]) {
    return scene.olderLevels[olderLevel];
  }

  if (key === "olderChildResponses") {
    if (olderLevel === "simple") return (scene[key] || []).slice(0, 2);
    if (olderLevel === "advanced") return scene[key] || [];
    return (scene[key] || []).slice(0, 2);
  }

  if (key === "youngerChildResponses" && youngerLevel === "phrase") {
    return scene.youngerPhrases || (scene[key] || []).slice(0, 2).map((line) => ({
      en: `my ${line.en}`,
      zh: `我的${line.zh}`
    }));
  }

  return scene[key] || [];
}

function renderSceneTabs() {
  sceneTabs.innerHTML = scenes
    .map(
      (scene) => `
        <button class="scene-tab" type="button" data-scene="${scene.id}" aria-selected="${scene.id === activeSceneId}">
          <strong>${escapeHtml(scene.label)}</strong>
          <span>${escapeHtml(scene.short)}</span>
        </button>
      `
    )
    .join("");
}

function renderProgress() {
  const today = getTodayKey();
  const activeId = currentProgressId();
  const recentDays = Array.from({ length: 7 }, (_, index) => {
    const offset = index - 6;
    const key = getTodayKey(offset);
    const done = checkIns.some((item) => item.date === key && item.completed && entryMode(item) === currentMode);
    return { key, done, today: key === today };
  });

  progressStrip.innerHTML = recentDays
    .map((day) => {
      const date = new Date(day.key);
      const label = `${date.getMonth() + 1}/${date.getDate()}`;
      const stateText = day.done ? "完成" : day.today ? "今日" : "待用";
      return `
        <div class="day-mark ${day.done ? "done" : ""} ${day.today ? "today" : ""}">
          <span>${label}</span>
          <strong>${stateText}</strong>
        </div>
      `;
    })
    .join("");

  const doneCount = recentDays.filter((day) => day.done).length;
  streakCount.textContent = `${doneCount}/7`;

  const todayDone = checkIns.some(
    (item) => item.date === today && item.sceneId === activeId && entryMode(item) === currentMode && item.completed
  );
  completionState.textContent = todayDone ? "已完成" : "未完成";
  completionState.style.color = todayDone ? "var(--green-dark)" : "var(--coral)";
  if (adultCheckBtn) {
    adultCheckBtn.innerHTML = todayDone
      ? `${checkIcon()} 今日口语已打卡`
      : `${checkIcon()} 完成今日口语打卡`;
  }
  if (growthCheckBtn) {
    const profile = currentMode === "older" || currentMode === "younger" ? currentGrowthProfile() : null;
    if (profile) {
      growthCheckBtn.innerHTML = todayDone
        ? `${checkIcon()} ${profile.doneLabel}`
        : `${checkIcon()} ${profile.checkLabel}`;
    }
  }
}

function renderLevelControls() {
  olderLevelControls.querySelectorAll("[data-older-level]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.olderLevel === olderLevel));
  });
  youngerLevelControls.querySelectorAll("[data-younger-level]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.youngerLevel === youngerLevel));
  });
}

function renderFavorites() {
  if (!favoriteLines.length) {
    favoritesList.innerHTML = '<p class="empty-state">还没有收藏。点每句右侧的心形按钮，把家里常用句留下来。</p>';
    return;
  }

  favoritesList.innerHTML = favoriteLines
    .slice(0, 8)
    .map(
      (line) => `
        <div class="saved-line">
          <div>
            <p>${escapeHtml(line.en)}</p>
            <span>${escapeHtml(line.zh)} · ${escapeHtml(line.sceneLabel || "未命名场景")} / ${escapeHtml(line.groupTitle || "句子")}</span>
          </div>
          <div class="saved-line-actions">
            <button class="mini-icon" type="button" data-text="${escapeAttr(line.en)}" aria-label="播放 ${escapeAttr(line.en)}">
              ${playIcon()}
            </button>
            <button class="mini-icon" type="button" data-remove-favorite="${escapeAttr(line.en)}" aria-label="删除收藏 ${escapeAttr(line.en)}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
            </button>
          </div>
        </div>
      `
    )
    .join("");
}

function renderReview() {
  const recentKeys = Array.from({ length: 7 }, (_, index) => getTodayKey(index - 6));
  const recent = checkIns.filter((item) => recentKeys.includes(item.date) && item.completed && entryMode(item) === currentMode);
  const uniqueDays = new Set(recent.map((item) => item.date));
  const latest = recent[recent.length - 1];

  if (currentMode === "adult") {
    const readTotal = recent.reduce((sum, item) => sum + Number(item.adultReadCount || 0), 0);
    const adultFavoriteCount = favoriteLines.filter((line) => line.groupTitle === "家长口语").length;
    reviewTitle.textContent = "口语复盘";
    reviewSummary.innerHTML = `
      <div class="review-grid">
        <div class="review-metric">
          <strong>${uniqueDays.size}</strong>
          <span>练习天数</span>
        </div>
        <div class="review-metric">
          <strong>${readTotal}</strong>
          <span>跟读句数</span>
        </div>
        <div class="review-metric">
          <strong>${adultFavoriteCount}</strong>
          <span>收藏句子</span>
        </div>
      </div>
      <p class="review-note">${
        latest
          ? `最近一次完成：${escapeHtml(latest.sceneLabel || latest.sceneId)}。建议明天复用同一类场景，再换关键词说一遍。`
          : "本周还没有自己的口语打卡。先完成一次 3 句跟读，复盘会自动更新。"
      }</p>
    `;
    return;
  }

  if (currentMode === "older" || currentMode === "younger") {
    const profile = currentGrowthProfile();
    const growthFavoriteCount = favoriteLines.filter((line) => line.groupTitle === profile.favoriteGroup).length;
    reviewTitle.textContent = currentMode === "older" ? "进阶复盘" : "听说复盘";
    reviewSummary.innerHTML = `
      <div class="review-grid">
        <div class="review-metric">
          <strong>${uniqueDays.size}</strong>
          <span>练习天数</span>
        </div>
        <div class="review-metric">
          <strong>${recent.length}</strong>
          <span>完成模块</span>
        </div>
        <div class="review-metric">
          <strong>${growthFavoriteCount}</strong>
          <span>收藏句子</span>
        </div>
      </div>
      <p class="review-note">${
        latest
          ? `最近一次完成：${escapeHtml(latest.sceneLabel || latest.sceneId)}。保持轻松复用，比一次练很多更重要。`
          : "本周还没有这个模式的打卡。先完成一个小模块，复盘会自动更新。"
      }</p>
    `;
    return;
  }

  const spokenCount = recent.filter((item) => item.olderChildMood === "said_sentence" || item.olderChildMood === "said_keyword").length;
  const imitatedCount = recent.filter((item) => item.youngerChildMood === "imitated").length;
  reviewTitle.textContent = "7天复盘";
  reviewSummary.innerHTML = `
    <div class="review-grid">
      <div class="review-metric">
        <strong>${uniqueDays.size}</strong>
        <span>完成天数</span>
      </div>
      <div class="review-metric">
        <strong>${spokenCount}</strong>
        <span>9 岁开口</span>
      </div>
      <div class="review-metric">
        <strong>${favoriteLines.length}</strong>
        <span>收藏句子</span>
      </div>
    </div>
    <p class="review-note">${
      latest
        ? `最近一次完成：${escapeHtml(latest.sceneLabel || latest.sceneId)}。${imitatedCount ? "3 岁孩子有模仿记录。" : "3 岁孩子本周还没有模仿记录。"}`
        : "本周还没有打卡。先完成一次今日任务，复盘会自动更新。"
    }</p>
  `;
}

function playIcon() {
  return `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5v14l11-7z"></path>
    </svg>
  `;
}

function heartIcon() {
  return `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"></path>
    </svg>
  `;
}

function checkIcon() {
  return `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 6 9 17l-5-5"></path>
    </svg>
  `;
}

function isFavorite(en) {
  return favoriteLines.some((line) => line.en === en);
}

function toggleFavorite(line, groupTitle, sceneLabel = currentScene().label) {
  const exists = isFavorite(line.en);
  if (exists) {
    favoriteLines = favoriteLines.filter((item) => item.en !== line.en);
  } else {
    favoriteLines.unshift({
      en: line.en,
      zh: line.zh,
      groupTitle,
      sceneLabel,
      savedAt: new Date().toISOString()
    });
  }
  favoriteLines = favoriteLines.slice(0, 30);
  saveFavorites();
  renderApp();
}

function renderLine(line, groupKey, index) {
  const groupTitle = groupConfig.find(([key]) => key === groupKey)?.[1] || "句子";
  const saved = isFavorite(line.en);
  return `
    <div class="line-row">
      <button class="play-line" type="button" data-text="${escapeAttr(line.en)}" aria-label="播放 ${escapeAttr(line.en)}">
        ${playIcon()}
      </button>
      <div>
        <p class="english">${escapeHtml(line.en)}</p>
        <p class="translation">${escapeHtml(line.zh)}</p>
        ${line.tip ? `<p class="tip">${escapeHtml(line.tip)}</p>` : ""}
      </div>
      <button class="favorite-line ${saved ? "saved" : ""}" type="button" data-favorite-en="${escapeAttr(line.en)}" data-favorite-zh="${escapeAttr(line.zh)}" data-favorite-group="${escapeAttr(groupTitle)}" aria-label="${saved ? "取消收藏" : "收藏"} ${escapeAttr(line.en)}">
        ${heartIcon()}
      </button>
    </div>
  `;
}

function renderTalkMenu() {
  const scene = currentScene();
  talkMenu.innerHTML = groupConfig
    .map(([key, title, subtitle]) => {
      const lines = getLinesForGroup(scene, key);
      return `
        <section class="line-group" aria-labelledby="${key}-title">
          <div class="group-title">
            <span class="group-icon">${iconMap[key]}</span>
            <div>
              <h3 id="${key}-title">${title}</h3>
              <span>${subtitle}</span>
            </div>
          </div>
          <div class="line-list">
            ${lines.map((line, index) => renderLine(line, key, index)).join("")}
          </div>
        </section>
      `;
    })
    .join("");
}

function renderCoach() {
  const scene = currentScene();
  const sceneNote = scene.coachNotes[activeCoachIndex % scene.coachNotes.length];
  coachNote.textContent = sceneNote;

  coachActionsEl.innerHTML = coachActions
    .map(
      (label, index) => `
        <button class="coach-action ${index === activeCoachIndex ? "active" : ""}" type="button" data-coach="${index}">
          ${label}
          ${index === activeCoachIndex ? `<br><span>${coachReplies[index]}</span>` : ""}
        </button>
      `
    )
    .join("");
}

function renderTask() {
  const scene = currentScene();
  sceneTitle.textContent = scene.label;
  sceneGoal.textContent = scene.goal;
  renderSceneTabs();
  renderProgress();
  renderLevelControls();
  renderTalkMenu();
  renderCoach();
  renderLearningPanel();
  renderFavorites();
  renderReview();
}

function renderModeVisibility() {
  modeSwitch.querySelectorAll("[data-mode]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.mode === currentMode));
  });
  familyModeViews.forEach((element) => {
    element.hidden = currentMode !== "family";
  });
  adultModeViews.forEach((element) => {
    element.hidden = currentMode !== "adult";
  });
  growthModeViews.forEach((element) => {
    element.hidden = currentMode !== "older" && currentMode !== "younger";
  });
}

function renderAdultTabs() {
  adultTabs.innerHTML = adultPracticeScenes
    .map(
      (scene) => `
        <button class="adult-tab" type="button" data-adult-scene="${scene.id}" aria-selected="${scene.id === activeAdultSceneId}">
          <strong>${escapeHtml(scene.label)}</strong>
          <span>${escapeHtml(scene.short)}</span>
        </button>
      `
    )
    .join("");
}

function renderAdultDrill(line, scene) {
  const saved = isFavorite(line.en);
  const read = isAdultLineRead(scene.id, line.en);
  const pronunciation = latestPronunciationRecord(line.en);
  const recording = isActivePronunciation(line.en);
  return `
    <div class="adult-drill">
      <button class="play-line" type="button" data-adult-play="${escapeAttr(line.en)}" aria-label="播放 ${escapeAttr(line.en)}">
        ${playIcon()}
      </button>
      <div>
        <p class="adult-drill-meta">先看中文，再开口说英文</p>
        <p class="adult-zh">${escapeHtml(line.zh)}</p>
        <p class="english">${escapeHtml(line.en)}</p>
        <p class="adult-pattern">${escapeHtml(line.pattern)}</p>
      </div>
      <div class="adult-actions">
        <button class="favorite-line ${saved ? "saved" : ""}" type="button" data-adult-favorite-en="${escapeAttr(line.en)}" data-adult-favorite-zh="${escapeAttr(line.zh)}" aria-label="${saved ? "取消收藏" : "收藏"} ${escapeAttr(line.en)}">
          ${heartIcon()}
        </button>
        <button class="compact-action ${recording ? "recording" : ""}" type="button" data-adult-read="${escapeAttr(line.en)}" data-pronunciation-label="${escapeAttr(line.zh)}" aria-pressed="${read}">
          ${recording ? "录音中" : pronunciation?.score ? `${pronunciation.score}分` : read ? "已跟读" : "跟读"}
        </button>
      </div>
    </div>
  `;
}

function renderAdultPractice() {
  const scene = currentAdultScene();
  const prompt = todayPrompt(scene);
  adultPracticeTitle.textContent = scene.label;
  adultPracticeGoal.textContent = scene.goal;
  adultPromptZh.textContent = prompt.zh;
  adultPromptAnswer.textContent = prompt.en;
  adultPromptAnswer.hidden = !adultAnswerVisible;
  showAdultAnswerBtn.textContent = adultAnswerVisible ? "隐藏参考" : "看参考";
  renderAdultTabs();
  adultDrillList.innerHTML = scene.drills.map((line) => renderAdultDrill(line, scene)).join("");
}

function renderGrowthTabs() {
  const profile = currentGrowthProfile();
  growthTabs.innerHTML = profile.modules
    .map(
      (module) => `
        <button class="growth-tab" type="button" data-growth-module="${module.id}" aria-selected="${module.id === currentGrowthModule().id}">
          <strong>${escapeHtml(module.label)}</strong>
          <span>${escapeHtml(module.short)}</span>
        </button>
      `
    )
    .join("");
}

function renderGrowthPractice() {
  const profile = currentGrowthProfile();
  let module = currentGrowthModule();
  if (!profile.modules.some((item) => item.id === activeGrowthModuleId)) {
    module = profile.modules[0];
    activeGrowthModuleId = module.id;
    localStorage.setItem("familyEnglishGrowthModule", activeGrowthModuleId);
  }

  growthKicker.textContent = profile.kicker;
  growthTitle.textContent = profile.title;
  growthGoal.textContent = profile.goal;
  renderGrowthTabs();

  const saved = isFavorite(module.focusLine);
  const recording = isActivePronunciation(module.focusLine);
  growthCard.innerHTML = `
    <section class="growth-section primary">
      <span class="growth-card-label">今天小任务</span>
      <p>${escapeHtml(module.zh)}</p>
      <p class="english">${escapeHtml(module.prompt)}</p>
    </section>
    <section class="growth-section">
      <span class="growth-card-label">重点句</span>
      <p class="english">${escapeHtml(module.focusLine)}</p>
      <p>${escapeHtml(module.task)}</p>
      <div class="growth-actions">
        <button class="compact-action" type="button" data-growth-play="${escapeAttr(module.focusLine)}">播放重点句</button>
        <button class="compact-action ${recording ? "recording" : ""}" type="button" data-growth-pronounce="${escapeAttr(module.focusLine)}" data-pronunciation-label="${escapeAttr(module.zh)}">${recording ? "录音中" : "跟读"}</button>
        <button class="compact-action" type="button" data-growth-favorite-en="${escapeAttr(module.focusLine)}" data-growth-favorite-zh="${escapeAttr(module.zh)}">
          ${saved ? "已收藏" : "收藏"}
        </button>
      </div>
    </section>
    <section class="growth-section">
      <span class="growth-card-label">参考表达</span>
      <p class="english">${escapeHtml(module.answer)}</p>
      <div class="growth-chip-row">
        ${module.chips.map((chip) => `<span class="growth-chip">${escapeHtml(chip)}</span>`).join("")}
      </div>
    </section>
  `;
}

function renderWordCard(word) {
  const key = wordKey(word);
  const state = wordStates[key] || "";
  const saved = isFavorite(word.example);
  const pronunciation = latestPronunciationRecord(word.example);
  const recording = isActivePronunciation(word.example);
  return `
    <div class="word-card ${state}" data-word-card="${escapeAttr(key)}">
      <div class="word-main">
        <strong>${escapeHtml(word.en)}</strong>
        <span>${escapeHtml(word.zh)}</span>
        <p>${escapeHtml(word.example)}</p>
      </div>
      <div class="word-actions">
        <button class="mini-icon" type="button" data-word-play="${escapeAttr(word.example)}" aria-label="播放 ${escapeAttr(word.example)}">
          ${playIcon()}
        </button>
        <button class="compact-action ${recording ? "recording" : ""}" type="button" data-word-pronounce="${escapeAttr(word.example)}" data-pronunciation-label="${escapeAttr(word.zh)}">
          ${recording ? "录音中" : pronunciation?.score ? `${pronunciation.score}分` : "跟读"}
        </button>
        <button class="compact-action" type="button" data-word-state-key="${escapeAttr(key)}" data-word-state="known" aria-pressed="${state === "known"}">
          会了
        </button>
        <button class="compact-action" type="button" data-word-state-key="${escapeAttr(key)}" data-word-state="review" aria-pressed="${state === "review"}">
          还不熟
        </button>
        <button class="favorite-line ${saved ? "saved" : ""}" type="button" data-word-favorite-en="${escapeAttr(word.example)}" data-word-favorite-zh="${escapeAttr(`${word.zh} · ${word.en}`)}" aria-label="${saved ? "取消收藏" : "收藏"} ${escapeAttr(word.example)}">
          ${heartIcon()}
        </button>
      </div>
    </div>
  `;
}

function renderLearningPanel() {
  const content = currentLearningContent();
  const words = content.words || [];
  const knownCount = words.filter((word) => wordStates[wordKey(word)] === "known").length;
  const reviewCount = words.filter((word) => wordStates[wordKey(word)] === "review").length;
  const readingDone = isReadingDone(content);
  const readingSaved = isFavorite(content.reading.favoriteLine);

  learningKicker.textContent = content.kicker;
  learningTitle.textContent = content.title;
  learningGoal.textContent = content.goal;
  wordProgressText.textContent = `${knownCount}/${words.length} 会了 · ${reviewCount} 个明天再见`;
  wordCardList.innerHTML = words.map((word) => renderWordCard(word)).join("");
  readingTitle.textContent = content.reading.title;
  readingBody.textContent = content.reading.body;
  readingPrompt.textContent = content.reading.prompt;
  favoriteReadingBtn.textContent = readingSaved ? "已收藏" : "收藏一句";
  const readingPronunciation = latestPronunciationRecord(content.reading.favoriteLine);
  const readingRecording = isActivePronunciation(content.reading.favoriteLine);
  readPronunciationBtn.classList.toggle("recording", Boolean(readingRecording));
  readPronunciationBtn.textContent = readingRecording
    ? "录音中"
    : readingPronunciation?.score
    ? `${readingPronunciation.score}分`
    : "跟读一句";
  markReadingBtn.innerHTML = readingDone ? `${checkIcon()} 今日已读完` : `${checkIcon()} 读完这一段`;
}

function renderPronunciationPanel(record = null) {
  const target = activePronunciationTarget;
  if (!target && !record) return;

  const shownText = record?.targetText || target?.text || "";
  const shownLabel = record?.label || target?.label || "跟读";
  pronunciationTitle.textContent = shownLabel;
  pronunciationTarget.textContent = shownText;
  pronunciationScore.classList.remove("recording");
  stopPronunciationBtn.hidden = true;
  playPronunciationTargetBtn.disabled = !shownText;

  if (!record) {
    pronunciationScore.textContent = "准备中";
    pronunciationResult.innerHTML = "<p>点跟读后请靠近手机读这一句。读完会显示识别文本、粗略分数和建议。</p>";
    playRecordingBtn.hidden = !activeRecordingUrl;
    return;
  }

  if (record.status === "recording") {
    pronunciationScore.textContent = "录音中";
    pronunciationScore.classList.add("recording");
    stopPronunciationBtn.hidden = false;
    playRecordingBtn.hidden = true;
    pronunciationResult.innerHTML = "<p>正在听你读。读完后点“停止录音”，或等系统自动结束。</p>";
    return;
  }

  if (record.status === "unsupported") {
    pronunciationScore.textContent = "待自评";
    pronunciationResult.innerHTML = `
      <p><strong>当前浏览器不支持自动识别。</strong>录音已完成，可以回放给家长听；建议重点听是否读完整、是否漏词。</p>
    `;
    playRecordingBtn.hidden = !activeRecordingUrl;
    return;
  }

  const missing = record.missing?.length
    ? `<div class="pronunciation-missing">${record.missing.map((word) => `<span>${escapeHtml(word)}</span>`).join("")}</div>`
    : "";
  pronunciationScore.textContent = `${record.score}分`;
  pronunciationResult.innerHTML = `
    <p><strong>识别到：</strong>${escapeHtml(record.transcript || "未识别到清晰内容")}</p>
    <p><strong>完整度：</strong>${record.matchedCount}/${record.expectedCount} 个词命中。${escapeHtml(record.feedback)}</p>
    ${missing ? `<p><strong>可能漏掉：</strong></p>${missing}` : "<p><strong>可能漏掉：</strong>没有明显漏词。</p>"}
  `;
  playRecordingBtn.hidden = !activeRecordingUrl;
}

function renderApp() {
  formatToday();
  renderModeVisibility();
  renderSpeedControls();
  if (currentMode === "adult") {
    renderProgress();
    renderAdultPractice();
    renderLearningPanel();
    renderFavorites();
    renderReview();
    return;
  }
  if (currentMode === "older" || currentMode === "younger") {
    renderProgress();
    renderGrowthPractice();
    renderLearningPanel();
    renderFavorites();
    renderReview();
    return;
  }
  renderTask();
}

function voiceScore(voice) {
  const name = voice.name.toLowerCase();
  let score = 0;

  if (/^en[-_]?us/i.test(voice.lang)) score += 40;
  if (/^en[-_]?gb/i.test(voice.lang)) score += 30;
  if (/samantha|ava|allison|susan|karen|moira|serena|victoria/.test(name)) score += 50;
  if (/jenny|aria|natural|premium|enhanced/.test(name)) score += 40;
  if (/google us english|google uk english/.test(name)) score += 35;
  if (/daniel|alex/.test(name)) score += 18;
  if (/compact|default|ting-ting|mei-jia|sin-ji/.test(name)) score -= 40;

  return score;
}

function loadVoices() {
  if (!("speechSynthesis" in window)) {
    voiceSelect.innerHTML = '<option value="">当前浏览器不支持播放</option>';
    voiceSelect.disabled = true;
    voiceHint.textContent = "当前浏览器不支持 Web Speech，正式版建议接入云端 TTS。";
    return;
  }

  availableEnglishVoices = window.speechSynthesis
    .getVoices()
    .filter((voice) => /^en[-_]/i.test(voice.lang))
    .sort((a, b) => voiceScore(b) - voiceScore(a) || a.name.localeCompare(b.name));

  if (!availableEnglishVoices.length) {
    voiceSelect.innerHTML = '<option value="">没有检测到英文声线</option>';
    voiceSelect.disabled = true;
    voiceHint.textContent = "没有检测到英文声线。可以先试系统设置里的英文语音，正式版建议接入 TTS。";
    return;
  }

  const selectedStillExists = availableEnglishVoices.some((voice) => voice.voiceURI === selectedVoiceURI);
  if (!selectedStillExists) {
    selectedVoiceURI = availableEnglishVoices[0].voiceURI;
    localStorage.setItem("familyEnglishVoiceURI", selectedVoiceURI);
  }

  voiceSelect.disabled = false;
  voiceSelect.innerHTML = availableEnglishVoices
    .map((voice, index) => {
      const recommended = index === 0 ? " · 推荐" : "";
      const selected = voice.voiceURI === selectedVoiceURI ? "selected" : "";
      return `<option value="${escapeAttr(voice.voiceURI)}" ${selected}>${voice.name} (${voice.lang})${recommended}</option>`;
    })
    .join("");

  const current = availableEnglishVoices.find((voice) => voice.voiceURI === selectedVoiceURI);
  voiceHint.textContent = current
    ? `当前使用：${current.name}。如果还是怪，换一个英文声线试试；正式版建议用稳定 TTS。`
    : "请选择一个英文声线。";
}

function renderSpeedControls() {
  speedControls.querySelectorAll("[data-speed]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.speed === selectedSpeed));
  });
}

function speak(text, button) {
  if (!("speechSynthesis" in window)) {
    alert("当前浏览器不支持语音播放。");
    return;
  }

  if (!availableEnglishVoices.length) {
    loadVoices();
  }

  window.speechSynthesis.cancel();
  document.querySelectorAll(".play-line.playing, .icon-button.playing").forEach((item) => item.classList.remove("playing"));

  const utterance = new SpeechSynthesisUtterance(text);
  const selectedVoice = availableEnglishVoices.find((voice) => voice.voiceURI === selectedVoiceURI) || availableEnglishVoices[0];
  const rateMap = {
    slow: 0.72,
    normal: 0.88,
    fast125: 1.25,
    fast150: 1.5
  };

  if (selectedVoice) {
    utterance.voice = selectedVoice;
    utterance.lang = selectedVoice.lang;
  } else {
    utterance.lang = "en-US";
  }

  utterance.rate = rateMap[selectedSpeed] || rateMap.slow;
  utterance.pitch = 1;

  if (button) {
    button.classList.add("playing");
    utterance.onend = () => button.classList.remove("playing");
    utterance.onerror = () => button.classList.remove("playing");
  }

  window.speechSynthesis.speak(utterance);
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

modeSwitch.addEventListener("click", (event) => {
  const button = event.target.closest("[data-mode]");
  if (!button) return;
  currentMode = button.dataset.mode;
  localStorage.setItem("familyEnglishMode", currentMode);
  adultAnswerVisible = false;
  renderApp();
});

sceneTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-scene]");
  if (!button) return;
  activeSceneId = button.dataset.scene;
  activeCoachIndex = 0;
  renderApp();
});

talkMenu.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite-en]");
  if (favoriteButton) {
    toggleFavorite(
      {
        en: favoriteButton.dataset.favoriteEn,
        zh: favoriteButton.dataset.favoriteZh
      },
      favoriteButton.dataset.favoriteGroup
    );
    return;
  }

  const button = event.target.closest("[data-text]");
  if (!button) return;
  speak(button.dataset.text, button);
});

coachActionsEl.addEventListener("click", (event) => {
  const button = event.target.closest("[data-coach]");
  if (!button) return;
  activeCoachIndex = Number(button.dataset.coach);
  renderCoach();
});

refreshCoachBtn.addEventListener("click", () => {
  activeCoachIndex = (activeCoachIndex + 1) % coachActions.length;
  renderCoach();
});

generateCustomBtn.addEventListener("click", () => {
  const input = customSceneInput.value.trim();
  if (!input) {
    customSceneInput.focus();
    return;
  }
  generationVariant += 1;
  localStorage.setItem("familyEnglishGenerationVariant", String(generationVariant));
  setGeneratedScene(createGeneratedScene(input, generationVariant));
});

customSceneInput.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  generateCustomBtn.click();
});

regenerateBtn.addEventListener("click", () => {
  const scene = currentScene();
  const source = customSceneInput.value.trim() || scene.label;
  generationVariant += 1;
  localStorage.setItem("familyEnglishGenerationVariant", String(generationVariant));
  setGeneratedScene(createGeneratedScene(source, generationVariant));
});

voiceSelect.addEventListener("change", () => {
  selectedVoiceURI = voiceSelect.value;
  localStorage.setItem("familyEnglishVoiceURI", selectedVoiceURI);
  loadVoices();
});

speedControls.addEventListener("click", (event) => {
  const button = event.target.closest("[data-speed]");
  if (!button) return;
  selectedSpeed = button.dataset.speed;
  localStorage.setItem("familyEnglishSpeed", selectedSpeed);
  renderSpeedControls();
});

olderLevelControls.addEventListener("click", (event) => {
  const button = event.target.closest("[data-older-level]");
  if (!button) return;
  olderLevel = button.dataset.olderLevel;
  localStorage.setItem("familyEnglishOlderLevel", olderLevel);
  renderApp();
});

youngerLevelControls.addEventListener("click", (event) => {
  const button = event.target.closest("[data-younger-level]");
  if (!button) return;
  youngerLevel = button.dataset.youngerLevel;
  localStorage.setItem("familyEnglishYoungerLevel", youngerLevel);
  renderApp();
});

favoritesList.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove-favorite]");
  if (removeButton) {
    favoriteLines = favoriteLines.filter((line) => line.en !== removeButton.dataset.removeFavorite);
    saveFavorites();
    renderApp();
    return;
  }

  const playButton = event.target.closest("[data-text]");
  if (!playButton) return;
  speak(playButton.dataset.text, playButton);
});

clearFavoritesBtn.addEventListener("click", () => {
  favoriteLines = [];
  saveFavorites();
  renderApp();
});

playSceneBtn.addEventListener("click", () => {
  speak(currentScene().focusLine, playSceneBtn);
});

adultTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-adult-scene]");
  if (!button) return;
  activeAdultSceneId = button.dataset.adultScene;
  localStorage.setItem("familyEnglishAdultScene", activeAdultSceneId);
  adultAnswerVisible = false;
  renderApp();
});

showAdultAnswerBtn.addEventListener("click", () => {
  adultAnswerVisible = !adultAnswerVisible;
  renderAdultPractice();
});

adultDrillList.addEventListener("click", (event) => {
  const playButton = event.target.closest("[data-adult-play]");
  if (playButton) {
    speak(playButton.dataset.adultPlay, playButton);
    return;
  }

  const favoriteButton = event.target.closest("[data-adult-favorite-en]");
  if (favoriteButton) {
    toggleFavorite(
      {
        en: favoriteButton.dataset.adultFavoriteEn,
        zh: favoriteButton.dataset.adultFavoriteZh
      },
      "家长口语",
      currentAdultScene().label
    );
    return;
  }

  const readButton = event.target.closest("[data-adult-read]");
  if (!readButton) return;
  startPronunciation(readButton.dataset.adultRead, readButton.dataset.pronunciationLabel || "跟读", "adult");
});

playAdultFocusBtn.addEventListener("click", () => {
  speak(currentAdultScene().focusLine, playAdultFocusBtn);
});

adultCheckBtn.addEventListener("click", () => {
  const today = getTodayKey();
  const scene = currentAdultScene();
  const entry = {
    date: today,
    sceneId: scene.id,
    mode: "adult",
    completed: true,
    sceneLabel: scene.label,
    adultReadCount: adultReadCount(scene),
    adultPrompt: todayPrompt(scene).zh
  };

  checkIns = checkIns.filter((item) => !(item.date === today && item.sceneId === scene.id && entryMode(item) === "adult"));
  checkIns.push(entry);
  saveCheckIns();
  renderApp();
});

growthTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-growth-module]");
  if (!button) return;
  activeGrowthModuleId = button.dataset.growthModule;
  localStorage.setItem("familyEnglishGrowthModule", activeGrowthModuleId);
  renderApp();
});

growthCard.addEventListener("click", (event) => {
  const playButton = event.target.closest("[data-growth-play]");
  if (playButton) {
    speak(playButton.dataset.growthPlay, playButton);
    return;
  }

  const favoriteButton = event.target.closest("[data-growth-favorite-en]");
  if (favoriteButton) {
    toggleFavorite(
      {
        en: favoriteButton.dataset.growthFavoriteEn,
        zh: favoriteButton.dataset.growthFavoriteZh
      },
      currentGrowthProfile().favoriteGroup,
      currentGrowthModule().label
    );
    return;
  }

  const pronounceButton = event.target.closest("[data-growth-pronounce]");
  if (!pronounceButton) return;
  startPronunciation(pronounceButton.dataset.growthPronounce, pronounceButton.dataset.pronunciationLabel || currentGrowthModule().label, "growth");
});

playGrowthFocusBtn.addEventListener("click", () => {
  speak(currentGrowthModule().focusLine, playGrowthFocusBtn);
});

growthCheckBtn.addEventListener("click", () => {
  const today = getTodayKey();
  const module = currentGrowthModule();
  const entry = {
    date: today,
    sceneId: module.id,
    mode: currentMode,
    completed: true,
    sceneLabel: module.label,
    growthTitle: currentGrowthProfile().title
  };

  checkIns = checkIns.filter((item) => !(item.date === today && item.sceneId === module.id && entryMode(item) === currentMode));
  checkIns.push(entry);
  saveCheckIns();
  renderApp();
});

playWordSetBtn.addEventListener("click", () => {
  const content = currentLearningContent();
  const text = content.words.map((word) => `${word.en}. ${word.example}`).join(" ");
  speak(text, playWordSetBtn);
});

wordCardList.addEventListener("click", (event) => {
  const playButton = event.target.closest("[data-word-play]");
  if (playButton) {
    speak(playButton.dataset.wordPlay, playButton);
    return;
  }

  const stateButton = event.target.closest("[data-word-state-key]");
  if (stateButton) {
    setWordState(stateButton.dataset.wordStateKey, stateButton.dataset.wordState);
    renderLearningPanel();
    return;
  }

  const pronounceButton = event.target.closest("[data-word-pronounce]");
  if (pronounceButton) {
    startPronunciation(pronounceButton.dataset.wordPronounce, pronounceButton.dataset.pronunciationLabel || "词卡跟读", "word");
    return;
  }

  const favoriteButton = event.target.closest("[data-word-favorite-en]");
  if (!favoriteButton) return;
  toggleFavorite(
    {
      en: favoriteButton.dataset.wordFavoriteEn,
      zh: favoriteButton.dataset.wordFavoriteZh
    },
    "今日词卡",
    currentLearningContent().title
  );
});

playReadingBtn.addEventListener("click", () => {
  speak(currentLearningContent().reading.body, playReadingBtn);
});

readPronunciationBtn.addEventListener("click", () => {
  const content = currentLearningContent();
  startPronunciation(content.reading.favoriteLine, content.reading.title, "reading");
});

favoriteReadingBtn.addEventListener("click", () => {
  const content = currentLearningContent();
  toggleFavorite(
    {
      en: content.reading.favoriteLine,
      zh: content.reading.title
    },
    "小阅读",
    content.title
  );
});

markReadingBtn.addEventListener("click", () => {
  const key = readingKey();
  if (readingRecords.includes(key)) {
    readingRecords = readingRecords.filter((item) => item !== key);
  } else {
    readingRecords.push(key);
  }
  readingRecords = readingRecords.slice(-100);
  saveReadingRecords();
  renderLearningPanel();
});

playPronunciationTargetBtn.addEventListener("click", () => {
  const text = activePronunciationTarget?.text || pronunciationTarget.textContent;
  if (!text) return;
  speak(text, playPronunciationTargetBtn);
});

stopPronunciationBtn.addEventListener("click", () => {
  stopActivePronunciation();
});

playRecordingBtn.addEventListener("click", () => {
  if (!activeRecordingUrl) return;
  const audio = new Audio(activeRecordingUrl);
  audio.play();
});

checkForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(checkForm);
  const today = getTodayKey();
  const entry = {
    date: today,
    sceneId: activeSceneId,
    mode: "family",
    completed: true,
    sceneLabel: currentScene().label,
    olderChildMood: formData.get("olderMood") || "not_recorded",
    youngerChildMood: formData.get("youngerMood") || "not_recorded",
    adultNote: formData.get("adultNote") || ""
  };

  checkIns = checkIns.filter((item) => !(item.date === today && item.sceneId === activeSceneId && entryMode(item) === "family"));
  checkIns.push(entry);
  saveCheckIns();
  renderProgress();
  renderReview();
  completionState.textContent = "已完成";
});

formatToday();
renderSpeedControls();
loadVoices();
if ("speechSynthesis" in window) {
  window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
  window.setTimeout(loadVoices, 300);
}
renderApp();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch((error) => {
      console.warn("Service worker registration failed:", error);
    });
  });
}
