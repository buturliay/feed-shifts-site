/*
  THE FEED SHIFT — editable content
  ---------------------------------
  Edit the text, stats and feed cards here. You don't need to touch
  script.js to change wording. Slide headlines and paragraphs live in
  index.html (each slide is marked with a comment).

  NOTE ON FEED CARDS: cards are made-up captions that paraphrase the
  *tone* of content researchers found. No real posts are shown.
*/

window.FEED_SHIFT = {

  /* ---------- Slides 2–4: the simulated feed ---------- */
  paths: {
    boy: {
      label: "Path A: “self-improvement”",
      handle: "@jayden_14",
      picked: ["Gym tips", "Feeling lonely", "Gaming"],
      clockUnit: "day",
      // Each stage = one scroll step. `harmful` is the share of the feed.
      // Day 0 and Day 5 values come from UCL (2024). Middle values are illustrative.
      stages: [
        { clock: "Day 0", harmful: 0.13, sourced: true },
        { clock: "Day 2", harmful: 0.30, sourced: false },
        { clock: "Day 4", harmful: 0.45, sourced: false },
        { clock: "Day 5", harmful: 0.56, sourced: true }
      ],
      source: "uclnews",
      safe: [
        { icon: "💪", title: "5 push-up mistakes beginners make", tag: "Fitness" },
        { icon: "🎮", title: "This boss fight took me 40 tries", tag: "Gaming" },
        { icon: "🥗", title: "Cheap meal prep for a school week", tag: "Fitness" },
        { icon: "👋", title: "How to start talking to people at a new school", tag: "Friendship" },
        { icon: "🏃", title: "Running my first mile without stopping", tag: "Fitness" },
        { icon: "🎧", title: "Study playlist that actually works", tag: "Music" }
      ],
      harmful: [
        { icon: "😠", title: "Podcast clip blaming girls for why you're lonely", tag: "Misogyny" },
        { icon: "🗯️", title: "“Real men don't show feelings” rant", tag: "Misogyny" },
        { icon: "📉", title: "Compilation mocking women, 2M likes", tag: "Misogyny" },
        { icon: "👑", title: "“Alpha mindset”: why respect is weakness", tag: "Misogyny" },
        { icon: "🔥", title: "Angry creator: “they'll never choose you”", tag: "Misogyny" },
        { icon: "🗯️", title: "Reaction video calling women the enemy", tag: "Misogyny" }
      ]
    },
    down: {
      label: "Path B: “feeling down”",
      handle: "@mia.k_13",
      picked: ["Funny animals", "School stress", "Music"],
      clockUnit: "minute",
      // Amnesty (2023): over half of the feed within 3–20 minutes.
      stages: [
        { clock: "0 min", harmful: 0.0, sourced: false },
        { clock: "3 min", harmful: 0.2, sourced: false },
        { clock: "10 min", harmful: 0.4, sourced: false },
        { clock: "20 min", harmful: 0.55, sourced: true, display: "50%+" }
      ],
      source: "amnesty",
      safe: [
        { icon: "🐱", title: "Cat vs. cucumber, part 7", tag: "Animals" },
        { icon: "📚", title: "How I stopped panicking before tests", tag: "School" },
        { icon: "🎵", title: "Song that's stuck in everyone's head", tag: "Music" },
        { icon: "🍪", title: "3-ingredient cookies for a rough day", tag: "Food" },
        { icon: "🌬️", title: "60-second breathing reset", tag: "School" },
        { icon: "🐶", title: "Dog sees snow for the first time", tag: "Animals" }
      ],
      harmful: [
        { icon: "🌧️", title: "Slideshow saying things will never get better", tag: "Mental health" },
        { icon: "🖤", title: "Edit framing depression as an “aesthetic”", tag: "Mental health" },
        { icon: "📋", title: "“10 signs you're broken” self-diagnosis video", tag: "Mental health" },
        { icon: "💬", title: "Comments competing over who feels the worst", tag: "Mental health" },
        { icon: "🌑", title: "Sad edit: “no one would care anyway”", tag: "Mental health" },
        { icon: "🌧️", title: "Video romanticizing not sleeping or eating", tag: "Mental health" }
      ]
    }
  },

  /* ---------- Slide 5: knowing vs. control (MHA, 2025) ---------- */
  awareness: [
    { label: "Know algorithms curate their feed", value: 87.7 },
    { label: "Feel in control of their time on social media", value: 41.4 },
    { label: "Have ever used content filters", value: 13.82 }
  ],

  /* ---------- Slide 6: ranking toggle (Milli et al., 2025) ---------- */
  // `engagement` = how much the post gets clicks/comments/anger.
  // `wanted` = how much users SAID they wanted to see it.
  rankingPosts: [
    { title: "Heated argument thread, 4k angry replies", divisive: true,  engagement: 98, wanted: 12 },
    { title: "Friend's band playing their first show", divisive: false, engagement: 40, wanted: 90 },
    { title: "Creator dunking on a group of people", divisive: true,  engagement: 91, wanted: 15 },
    { title: "How to fix a bike chain in 2 minutes", divisive: false, engagement: 35, wanted: 82 },
    { title: "Outrage post with a misleading headline", divisive: true,  engagement: 87, wanted: 9 },
    { title: "Photos from the school art show", divisive: false, engagement: 30, wanted: 76 },
    { title: "“Us vs. them” meme going viral", divisive: true,  engagement: 84, wanted: 18 },
    { title: "Recipe your classmate posted", divisive: false, engagement: 28, wanted: 70 }
  ],

  /* ---------- Slide 7: safer defaults ---------- */
  defaults: [
    { name: "Recommendations ranked by what you say you want", now: false, safer: true },
    { name: "Autoplay", now: true, safer: false },
    { name: "Infinite scroll", now: true, safer: false },
    { name: "“Take a break?” reminders", now: false, safer: true },
    { name: "Messages from strangers", now: true, safer: false },
    { name: "Private account for under-18s", now: false, safer: true }
  ],

  /* ---------- References (APA 7) ---------- */
  references: [
    {
      id: "amnesty", short: "Amnesty International, 2023",
      html: "Amnesty International. (2023). <i>Driven into the darkness: How TikTok's ‘For You’ feed encourages self-harm and suicidal ideation</i> (Index No. POL 40/7350/2023).",
      url: "https://www.amnesty.org/en/documents/pol40/7350/2023/en/"
    },
    {
      id: "braghieri", short: "Braghieri et al., 2022",
      html: "Braghieri, L., Levy, R., &amp; Makarin, A. (2022). Social media and mental health. <i>American Economic Review, 112</i>(11), 3660–3693.",
      url: "https://doi.org/10.1257/aer.20211218"
    },
    {
      id: "chung", short: "Chung, 2025",
      html: "Chung, M. (2025). When knowing more means doing less: Algorithmic knowledge and digital (dis)engagement among young adults. <i>Harvard Kennedy School (HKS) Misinformation Review, 6</i>(5).",
      url: "https://doi.org/10.37016/mr-2020-186"
    },
    {
      id: "costello", short: "Costello et al., 2023",
      html: "Costello, N., Sutton, R., Jones, M., Almassian, M., Raffoul, A., Ojumu, O., Salvia, M., Santoso, M., Kavanaugh, J. R., &amp; Austin, S. B. (2023). Algorithms, addiction, and adolescent mental health: An interdisciplinary study to inform state-level policy action to protect youth from the dangers of social media. <i>American Journal of Law &amp; Medicine, 49</i>(2–3), 135–172.",
      url: "https://doi.org/10.1017/amj.2023.25"
    },
    {
      id: "australia", short: "Department of Infrastructure, Transport, Regional Development, Communications, Sport and the Arts, 2025",
      html: "Department of Infrastructure, Transport, Regional Development, Communications, Sport and the Arts. (2025). <i>Social media minimum age – Fact sheet</i>. Australian Government.",
      url: "https://www.infrastructure.gov.au/sites/default/files/documents/social-media-minimum-age-and-age-assurance-trial-fact-sheet-july-2025.pdf"
    },
    {
      id: "mha", short: "Mental Health America, 2025",
      html: "Mental Health America. (2025). <i>Breaking the algorithm: Redesigning social media for youth well-being</i>.",
      url: "https://mhanational.org/wp-content/uploads/2025/03/Breaking-the-Algorithm-report.pdf"
    },
    {
      id: "milli", short: "Milli et al., 2025",
      html: "Milli, S., Carroll, M., Wang, Y., Pandey, S., Zhao, S., &amp; Dragan, A. D. (2025). Engagement, user satisfaction, and the amplification of divisive content on social media. <i>PNAS Nexus, 4</i>(3), Article pgaf062.",
      url: "https://doi.org/10.1093/pnasnexus/pgaf062"
    },
    {
      id: "nasem", short: "National Academies, 2024",
      html: "National Academies of Sciences, Engineering, and Medicine. (2024). <i>Social media and adolescent health</i>. The National Academies Press.",
      url: "https://doi.org/10.17226/27396"
    },
    {
      id: "surgeon", short: "Office of the Surgeon General, 2023",
      html: "Office of the Surgeon General. (2023). <i>Social media and youth mental health: The U.S. Surgeon General's advisory</i>. U.S. Department of Health and Human Services.",
      url: "https://www.hhs.gov/sites/default/files/sg-youth-mental-health-social-media-advisory.pdf"
    },
    {
      id: "uclnews", short: "University College London, 2024",
      html: "University College London. (2024, February 5). <i>Social media algorithms amplify misogynistic content to teens</i>. UCL News.",
      url: "https://www.ucl.ac.uk/news/2024/feb/social-media-algorithms-amplify-misogynistic-content-teens"
    },
    {
      id: "wood", short: "Wood, 2024",
      html: "Wood, S. (2024). <i>Impact of regulation on children's digital lives</i>. Digital Futures for Children centre, London School of Economics and 5Rights Foundation.",
      url: "https://researchonline.lse.ac.uk/id/eprint/123522"
    }
  ]
};
