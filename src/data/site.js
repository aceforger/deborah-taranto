export const site = {
  name: "Deborah J. Taranto",
  title: "Author · Educator · Storyteller",
  email: "djtaranto@aol.com",

  bio: {
    intro:
      "Deborah J. Taranto is a native New Yorker, born and raised in Brooklyn. She is a storyteller at heart, a dedicated educator, and a caregiver whose life experiences have shaped her writing.",
    // The new timeline data
    timeline: [
      {
        year: "Early Career",
        title: "Public Relations Executive",
        description:
          "After receiving her B.S. degree from SUNY Potsdam, Deborah worked as an account executive at a top ten Public Relations firm in New York.",
      },
      {
        year: "The Caregiving Years",
        title: "Raising a Family & Earning an M.S.",
        description:
          "While raising her three children, she earned a M.S. degree from Wagner College, Staten Island. This intense period of caregiving became the inspiration for her memoir, Nine Ways to Crazy.",
      },
      {
        year: "Educator",
        title: "Teaching English Literature",
        description:
          "She began teaching English at local private high schools on Staten Island and now teaches English literature at St. John’s University.",
      },
      {
        year: "2016",
        title: "Dual Publishing Debut",
        description:
          "Deborah published two entirely different books in the same year: her deeply personal memoir Nine Ways to Crazy, and her epic fantasy, The Land of Crystals.",
      },
      {
        year: "Present",
        title: "Finishing the Next Chapter",
        description:
          "She continues to reside on Staten Island with her family, where she is currently finishing her second book.",
      },
    ],
  },

  books: [
    {
      id: "nine-ways",
      title: "Nine Ways to Crazy",
      subtitle: "Surviving My Mom’s Dementia",
      category: "Memoir / Caregiving",
      year: "2016",
      cover: "/images/nine-ways.jpg",
      theme: "memoir", // used for styling
      blurb:
        "Deborah J. Taranto thought when her mother joined her in New York, she’d finally be able to help her maintain her health. What she hadn’t considered was how she’d maintain her own health: Her mother’s deteriorating mind and constant demands made it almost impossible to get anything done.",
      extendedBlurb:
        "In this memoir, which includes numerous journal entries, she relives the guilt of struggling to take care of an elderly parent with Alzheimer’s who managed to raise a house full of children without complaints. From the classic behavior symptoms of dementia to her mother’s hilarious outbursts, she faces her mother’s mortality—as well as her own—head on.",
      buyLink: "",
      reviews: [
        {
          text: "This memoir handled a very delicate and emotional time with good humor, honesty, and thoughtfulness. It felt like a conversation you maybe would have with a dear friend.",
          reviewer: "MChance",
        },
        {
          text: "The difficulties in caring for an aging parent are multiplied when dementia is added to the mix. Taranto’s memoir is a touching story of a daughter’s struggle. I laughed and I cried.",
          reviewer: "Amazon Customer",
        },
        // {
        //   text: "This memoir is both extremely sad and abundantly funny. It is riveting. I found myself both laughing and crying at the same moment!",
        //   reviewer: "Amazon Customer",
        // },
      ],
    },
    {
      id: "land-of-crystals",
      title: "The Land of Crystals",
      subtitle: "An Epic Fantasy",
      category: "Fantasy / Adventure",
      year: "2016",
      cover: "/images/land-of-crystals.jpg",
      theme: "fantasy",
      blurb:
        "William was truly at a loss for words. He moved closer to her. As he approached the window where she was standing, the scent of fresh blossoms in her hair filled the air. Helena had a natural beauty that hadn’t aged with the years. Life had been good to them both.",
      extendedBlurb:
        "Over the years, he wanted to tell her so many things about his past, about his life in the Valley. He had traveled far and wide fighting in many wars securing his own future as an adept swordsman. When he met Helena, war was raging in her land. It was this war which brought him to her, and now he feared, it would be war again which would take her from him.",
      buyLink: "",
      reviews: [
        {
          text: "I really liked this book. What’s the next one gonna be like? :)",
          reviewer: "Yana G",
        },
      ],
    },
  ],
};
