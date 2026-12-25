// ═══════════════════════════════════════════════════
// THE SECTOR DEBRIEF · Data Layer
// Episodes pulled from YouTube playlist:
// PLOGUm1NuLP3RWdEXeMca2w3aU6tMoEI7L
// ═══════════════════════════════════════════════════

const PLATFORMS = {
  youtube:  'https://www.youtube.com/@TheSectorDebrief',
  playlist: 'https://youtube.com/playlist?list=PLOGUm1NuLP3RWdEXeMca2w3aU6tMoEI7L',
  spotify:  'https://open.spotify.com/show/1igMsRaLcEY9DN64GBDKbW',
  apple:    'https://podcasts.apple.com/podcast/id1861790994',
  rss:      'https://www.youtube.com/feeds/videos.xml?playlist_id=PLOGUm1NuLP3RWdEXeMca2w3aU6tMoEI7L'
};

// All episodes from the playlist (newest first)
// where one episode lives on Spotify and Apple; an episode without its own address falls back to the show
const episodeOn = (ep) => ({
  spotify: ep.spotify ? `https://open.spotify.com/episode/${ep.spotify}` : PLATFORMS.spotify,
  apple: ep.apple ? `https://podcasts.apple.com/podcast/id1861790994?i=${ep.apple}` : PLATFORMS.apple,
});
const EPISODES = [
  {
    n: 15,
    id: '19RviZF5_pU',
    spotify: '6l3PX41bnFnScgmdV0c7le',
    apple: '1000807867689',
    slug: 'a-year-of-the-sector-debrief',
    transcript: true,
    title: 'A Year of The Sector Debrief',
    date: '2026-12-16',
    duration: '52 min',
    description: 'In this episode, the last of 2026, Kim Kucinskas, Thomas Jepson-Lay and Ali Al Mokdad look back on a year of The Sector Debrief, with no guest and no plan. Thomas on feeling calmer than a year ago, on why the questions need to get bigger, on what value a big Global North INGO or the United Nations still has in selling its model when AI is going to let every local organisation access the same level of technical expertise, and on the role humanitarian organisations could play in helping communities through the transition ahead. Kim on discernment, the value of pausing, civil society, and values as the spine. Ali on the show as an experiment rather than just a podcast, and on the difference between the time teller and the clock builder.',
    themes: ['Reflection', 'Leadership', 'Values']
  },
  {
    n: 14,
    id: 'UUnDc94T1bk',
    spotify: '54DKKEG9m916CkJCYQmZLM',
    apple: '1000804150800',
    slug: 'a-moral-story',
    transcript: true,
    title: 'A Moral Story',
    guest: 'Yuriy Boyechko',
    date: '2026-11-26',
    duration: '70 min',
    description: 'Yuriy Boyechko, founder and CEO of Hope for Ukraine and author of the forthcoming book Defiant Hope, joins Kim Kucinskas, Thomas Jepson-Lay and Ali Al Mokdad. Ali starts with the numbers: about $5 million in revenue, around 90% of it going to programmes, and millions of people reached. Yuriy\'s answer is operations: around 1,500 volunteers on the ground, vendors reassessed almost every week, food bought from Ukrainian producers, and an app his team built, "DoorDash for humanitarian aid", that tracks aid from the warehouse to the distribution. He talks about 2023, when revenue dropped 75% in one year, and the decision to innovate, with programming built around what is needed most on the ground, from a solar energy programme that began with one generator bought at Costco to rescuing abandoned pets. He also tells the story of Natalia in Kherson, whose answer to every suggestion to leave is the same: if not us, then who? Thomas on how the international system rolled into Ukraine with the same model it uses everywhere else, and on the difference between scale and replicability. Kim on the intersection between impact and operations, and on whether everything needs to scale. Ali on energy as humanitarian assistance, a type of programming the sector still does not fully embrace.',
    themes: ['Operations', 'Innovation', 'Hope']
  },
  {
    n: 13,
    id: 'sYCLKcam7aM',
    spotify: '1RL8I6SmnY2RVWkwoq2iN3',
    apple: '1000799810480',
    slug: 'the-justification-fatigue',
    transcript: true,
    title: 'The Justification Fatigue',
    guest: 'Ahmed Ibrahim',
    hosts: ['Kim Kucinskas', 'Thomas Jepson-Lay'],
    date: '2026-11-05',
    duration: '57 min',
    description: 'Ahmed Ibrahim, twenty years in the NGO sector in East Africa, joins Kim Kucinskas and Thomas Jepson-Lay. He puts trust at the centre of leading through cuts, and names the gap between the people who set the strategy and the operations, finance and HR teams who have to carry it. He describes a region where the money has fallen to a fraction of what it was while displacement has gone from half a million people to more than three million, and organisations that cut from the bottom up. Donor fatigue is the popular word; what he lives with is justification fatigue and change fatigue. His rule: when you ask me to do more, tell me also what to stop. Thomas on why everyone agrees something has to drop until it is their thing, why the funding cuts were the trigger and not the cause, and why leaders who know the language of change still have to back it up with what they do. Kim on the moment money gets scarce and the mission and your own people end up at odds. It lands on trust, and on why trust is expensive.',
    themes: ['Trust', 'Change', 'Leadership']
  },
  {
    n: 12,
    id: 'GVBXQai3grM',
    spotify: '0HgP1GF8szASRzmvXNjUrl',
    apple: '1000796828461',
    slug: 'acting-or-acting',
    short: 'Kim Kucinskas comes back from three conferences in two weeks with one line that stayed with her: act can mean doing something, or playing a part.',
    transcript: true,
    title: 'Acting, or Acting?',
    date: '2026-10-17',
    duration: '52 min',
    description: 'Kim Kucinskas comes back from three conferences in two weeks, the UNGA side events in New York, the WINGS Forum in Montreal and the InterAction annual conference in Washington, with a notebook full of the same words: trust, solidarity, collaboration, humility. One line from the WINGS opening stuck with her: act, as a verb, has two meanings. You can take action, or you can be an actor in a performance. Kim Kucinskas, Thomas Jepson-Lay and Ali Al Mokdad work through what those words are doing, and whether the sector is walking the talk or performing a part it thinks it is supposed to play. Ali Al Mokdad hears the same talking points recycled in Brussels, watches them lose their meaning in translation, and asks whether an NGO class has grown up that lives in the abstract while everything real happens outside it. Thomas Jepson-Lay asks whether this season will look like a pivot in hindsight, and brings a pole and a group of people holding it, attuned to one person\'s breathing, to show how collaboration works and how small things become scale. For him, the leaders thriving now are the ones stepping out of familiar discomforts into unknown ones. Kim Kucinskas argues that collaboration is a discipline rather than a sentiment, that there is no risk-free choice at a crucible moment, and that the hopeful shift is towards relational and moral language. It closes where these conversations tend to land: on leadership, with moral purpose at the centre of it.',
    themes: ['Collaboration', 'Language', 'Leadership']
  },
  {
    n: 11,
    id: 'QYzV7tKraLI',
    spotify: '0G13EFNnp9etOluDCAQAAB',
    apple: '1000790830169',
    slug: 'collaboration-over-control',
    transcript: true,
    title: 'The Joy of Collaboration Over Control',
    guest: 'Susan le Jeune d\'Allegeershecque',
    date: '2026-09-20',
    duration: '66 min',
    description: 'A conversation with Susan le Jeune d\'Allegeershecque, Secretary General of St John International, the federation of independent St John charities present in 44 countries and territories, more than 900 years after it began caring for pilgrims in the Holy Land. St John never had to localise, because it was locally led by design, and Susan is candid about what that costs: in a loose federation, oversight is exercised by cooperation, not coercion. She walks through what the centre is for, the relationship agreement that all but three of the smaller establishments welcomed, the tough decisions on leaders who no longer live the values, and the joy of leading without control. Kim Kucinskas asks about the people who do not make it across the bridge, Thomas Jepson-Lay asks how expensive values are to live, and Ali Al Mokdad explains why the electric light did not come from improving the candles. Then the microphones stay on for a hosts-only Hot Debrief: is the sector\'s problem psychological or structural?',
    themes: ['Localisation', 'Leadership', 'Federations']
  },
  {
    n: 10,
    id: 'zr4ZHoHXXrg',
    spotify: '0IvEBmb5qiBegImcgjOdyt',
    apple: '1000786466211',
    slug: 'inside-the-impact-alliance',
    short: 'A conversation with Vanessa Self, Project Director of the Impact Alliance: three INGOs that stopped theorising about the future of the sector and started to practise it.',
    transcript: true,
    title: 'Inside the Impact Alliance',
    guest: 'Vanessa Self',
    date: '2026-08-28',
    duration: '64 min',
    description: 'A conversation with Vanessa Self, Project Director of the Impact Alliance, the collaboration between CARE, Mercy Corps, and Save the Children created when three CEOs, Michelle Nunn of CARE, Tjada D\'Oyen McKenna of Mercy Corps, and Janti Soeripto of Save the Children, came together aiming for deeper collaboration and efficiency. Vanessa Self is honest about the initiative: collaboration is slower, harder, and less intuitive than the slogans suggest. And honest about what it opened: while the sector talked about what to cut, this became a space for what could be. She walks through the three workstreams that survived the testing of 81 possibilities: collaborative procurement, with potential savings she puts at around ten million dollars over the coming year, a community insights engine she calls accountability, but not as you know it, and scale works, which takes interventions that already have an evidence base and helps governments scale them. Along the way, partnership mapping revealed the organisations share only around 2% of their partners. Ali Al Mokdad draws the line between efficiency and transformation, Kim Kucinskas presses on how change happens in a system designed to keep organisations fragmented, and Thomas Jepson-Lay calls the Alliance a canary in the coal mine. And when the conversation ends, the microphones stay on: Kim, Thomas, and Ali stay behind for a Hot Debrief on what the Impact Alliance really signals about how willing the sector is to change.',
    themes: ['Collaboration', 'INGOs', 'Transformation']
  },
  {
    n: 9,
    id: 'KPgZ2FhQpb4',
    spotify: '0jU46ZXjnlXPsbBbFrfint',
    apple: '1000776296972',
    slug: 'what-do-you-tell-the-next-generation',
    short: 'The three hosts work through a question all three keep getting asked, from students, emerging leaders and colleagues who lost their jobs.',
    transcript: true,
    title: 'What Do You Tell the Next Generation?',
    guest: null,
    date: '2026-07-10',
    duration: '50 min',
    description: 'Kim Kucinskas, Thomas Jepson-Lay, and Ali Al Mokdad work through a question all three keep getting asked, from students, emerging leaders, and colleagues who lost their jobs: what do you tell someone about a career in humanitarian and development work now that the old pathway in has broken? The conversation moves from motivation versus identity, the job is only the vehicle for the values you enact, to Ali Al Mokdad\'s distinction between purpose and task, the task is disappearing into AI while the purpose of a role, building judgement and learning how an organisation actually works, must not. Kim Kucinskas presses on where the next generation earns hard-won judgement if the entry-level work is automated away. It gets honest about private truths and public lies, the sector fracturing, and humanitarian diplomacy as the work of keeping the door open, and closes on the strange advantage emerging leaders have: they do not need to unlearn a version of leadership built for a world that no longer exists.',
    themes: ['Next Generation', 'AI', 'Leadership']
  },
  {
    n: 8,
    id: 'm8wvagMeDQs',
    spotify: '27YS2XImPg97PKeQRwEd9S',
    apple: '1000771818174',
    slug: 'rethinking-risk-management',
    transcript: true,
    title: 'Rethinking Risk Management in the Humanitarian and Development Sector',
    guest: 'Sabrina Segal',
    date: '2026-06-09',
    duration: '51 min',
    description: 'A conversation with Sabrina Segal, Director of The Risk Collaborative, on what risk actually is once you stop treating it as compliance. Sabrina, Kim Kucinskas, Thomas Jepson-Lay, and Ali Al Mokdad work through risk as the effect of uncertainty on objectives, which means threats and opportunities, not a register of bad things that gets dusted off once a quarter for the trustees. The conversation moves from why so much of the sector still does risk as a tick-box exercise, to risk sharing instead of risk transfer (a woven rope, not a chain where the weakest, least-resourced link is the one expected to break), to using the language of risk as a Trojan horse to get localisation and power-balancing into the rooms where funders actually sit. It closes on what Ali Al Mokdad calls the generational fight: clearing out the outdated governance and process so the sector can focus on the problems that matter.',
    themes: ['Risk', 'Risk Sharing', 'Localisation']
  },
  {
    n: 7,
    short: 'A family collecting for an NGO at Ali Al Mokdad’s door on a Sunday morning: not only a funding problem, a social contract problem. And AI in the workplace.',
    id: 'vPJAWTb2dPI',
    spotify: '4o54hnAjlcdYuT6QoFe32j',
    apple: '1000769882994',
    slug: 'donations-collaboration-and-ai',
    transcript: true,
    title: 'Donations, Collaboration, and AI in the Room',
    guest: null,
    date: '2026-05-27',
    duration: '50 min',
    description: 'Ali Al Mokdad opens with a Sunday morning at his door. A family with two children, collecting donations for an NGO, and his trained brain immediately runs through overhead, restricted funds, disallowed costs. Then it stops. Kim Kucinskas, Thomas Jepson-Lay, and Ali Al Mokdad sit with what just happened: this is not only a funding problem, it is a social contract problem. The conversation widens into AI in the workplace (productivity gains that get clawed back, atrophy, agents that do not collaborate with each other) and collaboration as a discipline rather than a slogan.',
    themes: ['Donations', 'Collaboration', 'AI']
  },
  {
    n: 6,
    short: 'Making sense of a sector in transition. What is civil society for, and why are people no longer experiencing it as a public good? Not just a funding problem.',
    id: '7w_FXEcBzs4',
    spotify: '4Ejd8obB9EnjGZYmXe0A4E',
    apple: '1000766617149',
    slug: 'making-sense-of-the-sector',
    transcript: true,
    title: 'The Sector Is Changing. How Do You Make Sense Of It?',
    guest: null,
    date: '2026-05-07',
    duration: '51 min',
    description: 'Kim Kucinskas returns from a month on the road and needs to think out loud. Ali Al Mokdad, Kim, and Thomas Jepson-Lay work through what it means to make sense of a sector in transition. What is civil society for, and why are people no longer experiencing it as a public good? Not just a funding problem. A social contract problem.',
    themes: ['Civil Society', 'Transition', 'Sense-Making']
  },
  {
    n: 5,
    short: 'Aisha Tambajang on identity and positionality: how people present themselves across geography and power, and “rushing to fix” versus “curiosity to solve.”',
    id: 'bv47XLE50hw',
    spotify: '0FVkSPE4Boskkc9EI7npnW',
    apple: '1000758057302',
    slug: 'identity-and-positionality',
    transcript: true,
    title: 'Who Are You in the Room, Identity vs Positionality, and Leadership in Times of Disruption',
    guest: 'Aisha Tambajang',
    date: '2026-03-29',
    duration: '55 min',
    description: 'A conversation with humanitarian leader Aisha Tambajang on identity and positionality, and how individuals present themselves in different spaces across geography and power structures. The hosts examine ancestral responsibility, values-based leadership, and the distinction between "rushing to fix" and "curiosity to solve." Reflections on institutional tensions between headquarters and field operations, and what unscripted, honest dialogue about sector challenges actually looks like.',
    themes: ['Identity', 'Leadership', 'Power']
  },
  {
    n: 4,
    id: 'qNM0NWeZ4fA',
    spotify: '6lvk4kBR5tsPUJGyAzsOnL',
    apple: '1000753768696',
    slug: 'ceo-perspective-urgent-patience',
    transcript: true,
    title: 'The CEO Perspective, Urgent Patience, and Why Idealism Is Not Naivety',
    guest: 'Sofia Sprechmann Sineiro',
    date: '2026-03-07',
    duration: '53 min',
    description: 'Featuring Sofia Sprechmann Sineiro, former Secretary General of CARE International and locally led development advocate. Three decades of experience distilled into a conversation on balancing authenticity with institutional survival. Topics include pragmatic optimism, values integrity during crises, and what locally led development truly means beyond terminology. Ali Al Mokdad shares personal crisis management techniques.',
    themes: ['CEO Insight', 'Localisation', 'Idealism']
  },
  {
    n: 3,
    id: 'nQpnWvOoEio',
    spotify: '1v1acR3i1iPtznFznDGCAd',
    apple: '1000748656621',
    slug: 'leadership-under-pressure',
    transcript: true,
    title: 'Humanitarian Leadership Under Pressure, Identity vs Strategy, and What Comes Next',
    guest: null,
    date: '2026-02-07',
    duration: '44 min',
    description: 'Leadership within pressurised humanitarian systems. The hosts contrast grassroots innovation with large institutional survival modes. Discussion addresses values under stress, reputational risks, and organisational sustainability during transformation. A focus on systems breaking down and emerging alternatives, and the uncomfortable but necessary changes the sector keeps deferring.',
    themes: ['Pressure', 'Strategy', 'Transformation']
  },
  {
    n: 2,
    id: 'VVe2TM2z5UI',
    spotify: '4a9XnwMbX5MrgA2fvONekL',
    apple: '1000745878483',
    slug: 'what-does-sector-mean',
    transcript: true,
    title: 'What Does Sector Mean, Leadership Tension, and Change',
    guest: null,
    date: '2026-01-19',
    duration: '51 min',
    description: 'Responding to listener feedback by examining what "sector" terminology actually encompasses and whether it still holds relevance. Addresses humanitarian diplomacy, escalating leadership friction, and reputational challenges. A discussion of systemic breakdown and emerging alternatives, considering transition damages and the necessity of abandoning outdated approaches.',
    themes: ['Terminology', 'Diplomacy', 'Change']
  },
  {
    n: 1,
    short: 'The first episode. Kim Kucinskas, Thomas Jepson-Lay and Ali Al Mokdad on why this space exists. It won’t be a polished podcast. It will be honest.',
    id: 'FqxeBin5bbQ',
    spotify: '7pW2MHu6LQOKrd0AnN1zaP',
    apple: '1000741523685',
    slug: 'what-this-space-is-about',
    transcript: true,
    title: 'What This Space Is About, Leadership and Reflections',
    guest: null,
    date: '2025-12-13',
    duration: '48 min',
    description: 'The inaugural episode introduces the programme\'s purpose. Hosts Kim Kucinskas, Thomas Jepson-Lay, and Ali Al Mokdad introduce their leadership perspectives and the personal reflection methodologies they use to think systematically about sector challenges. The opening note: this won\'t be a polished podcast. It will be honest.',
    themes: ['Origins', 'Reflection', 'Leadership']
  }
];

// Quotes · pulled directly from the show's "Sector Debrief Shorts" playlist.
// Each one is a real moment from a real episode, attributed to the person
// who said it on camera.
const QUOTES = [
  { text: "When this crisis is over, there will just be a new one. The leaders who will navigate that are the ones committed to being authentically themselves.", source: "Kim Kucinskas",                color: "q-cobalt" },
  { text: "I spent three years explaining HQ to the field, and the field to HQ. That was my job.",                                                              source: "Ali Al Mokdad",               color: "q-crimson" },
  { text: "The positionality of too many humanitarian leaders right now is based on an identity built for a world that ended in 2025.",    source: "Thomas Jepson-Lay",           color: "q-mustard" },
  { text: "Humanity does not live inside an institution. It never did. You don't need a job title to be a humanitarian. You just need to show up.", source: "Thomas Jepson-Lay",  color: "q-forest" },
  { text: "We all know what is wrong. The harder question is: what are you going to do about it?",                                          source: "Kim Kucinskas",               color: "q-rust" },
  { text: "This too shall pass. The real message is what you do in the middle of it. Standing by your values. Holding your principles.",   source: "Ali Al Mokdad",               color: "q-cream" },
  { text: "When the funding disappeared, locals kept working anyway. The work was never about the institution. It was always about the values.", source: "Aisha Tambajang",         color: "q-cobalt" },
  { text: "Some people have never left the cave. Some have gone out, seen the light, and come back to share what they found. Some spend their lives doing both.", source: "Aisha Tambajang",  color: "q-crimson" },
  { text: "It is easy to live your values when everything is going well. The real test is when you have to choose.",                       source: "Kim Kucinskas",               color: "q-mustard" },
  { text: "We need allies. We need solidarity. We need all hands on deck. Not survival mode. Not urgency dressed up as strategy.",         source: "Sofia Sprechmann Sineiro",    color: "q-rust" },
  { text: "The future will not be one thing. It will be multiple. Small. Organic. And the old structures will have to earn their place in it.", source: "Thomas Jepson-Lay",     color: "q-forest" },
  { text: "Living your values under pressure, openly and visibly, is one of the most powerful ways to build trust in this moment.",        source: "Kim Kucinskas",               color: "q-cobalt" },
  { text: "Past you who already survived hard things. Present you dealing with what is in front of you. Future you, looking back asking: what would you do?", source: "Ali Al Mokdad",  color: "q-crimson" },
  { text: "Humanitarian comes from humanity. It belongs to everyone. Not just NGOs or the UN. The public should claim it back.",            source: "Thomas Jepson-Lay",           color: "q-mustard" },
  { text: "The pressure isn't only coming from the public. The way many organisations approach transformation is creating toxic cultures from within.", source: "Ali Al Mokdad",     color: "q-rust" },
  { text: "Real systems change starts with people. We cannot begin changing systems without first recognising the humans inside them.",     source: "Kim Kucinskas",               color: "q-forest" },
  { text: "More people are seeing examples of people who managed to break those glass ceilings, and those people are telling their stories. Storytelling is becoming one of the most powerful tools right now.",                  source: "Ali Al Mokdad",               color: "q-cream" },
  { text: "Across every sector, people are asking for the same thing. Realness. Vulnerability. Real humans behind the calls and the panels.", source: "Kim Kucinskas",             color: "q-cobalt" },
  { text: "Humanitarianism is a principle and a value. Not something defined by working for an organisation. Humanity belongs to people.",   source: "Ali Al Mokdad",               color: "q-crimson" },
  { text: "If we do not take time to reflect, we risk snapping back to old ways. Stay with the discomfort. That is how we build something new.", source: "Kim Kucinskas",            color: "q-mustard" },
  { text: "Networks of networks. Connected communities and shared platforms can create momentum that no single organisation can achieve alone.", source: "Kim Kucinskas",           color: "q-forest" },
  { text: "Many people are going through identity-based trauma. Uncomfortable, but necessary. The inner work is where ecosystem thinking begins.", source: "Thomas Jepson-Lay",     color: "q-rust" },
  { text: "If you want to create the future, you have to live in it long enough before it happens. Pause. Imagine. Sit with it until it feels real.", source: "Ali Al Mokdad",      color: "q-cobalt" },
  { text: "System is people. If people can change, systems can change. Our problems are human-made, which means they can be human-solved.",  source: "Ali Al Mokdad",               color: "q-crimson" },
  { text: "Leadership is not just about bringing in new people. It is about investing in the leaders we already have.",                     source: "Thomas Jepson-Lay",           color: "q-mustard" },
  { text: "The system, the process, and the personal side are not separate. They shape each other.",                                        source: "Kim Kucinskas",               color: "q-cobalt" },
  { text: "We need more humanity in leadership. Better decisions start with reflection, not urgency.",                                      source: "Thomas Jepson-Lay",           color: "q-rust" },
  { text: "Creativity is not limited to artists. It shows up in how you solve problems, how you lead, how you approach your work.",         source: "Thomas Jepson-Lay",           color: "q-forest" },
  { text: "Challenges plus reflection equals success. Not difficulty alone. Not reflection alone. The combination.",                        source: "Ali Al Mokdad",               color: "q-cream" },
  { text: "In 1994 I knocked on the doors of NGOs in Cambodia. The notebook I started that year documented what I saw long before the sector had language for it.", source: "Sofia Sprechmann Sineiro", color: "q-cobalt" },
  { text: "The answer isn't more busyness. The answer is to slow down. Stop. Pause. Reflect.",                                              source: "Thomas Jepson-Lay",           color: "q-mustard" },
  { text: "The pause. The discernment. The moment of honest reflection before jumping back into what has always been done. That is exactly what leadership requires right now.", source: "Thomas Jepson-Lay", color: "q-crimson" },
  { text: "This is not only a funding problem. It is also a social contract problem.",                                                                                            source: "Kim Kucinskas",               color: "q-forest" },
  { text: "One side is using AI to request things, and the other side is using AI to respond to those requests. We were building an alternative reality.",                       source: "Ali Al Mokdad",               color: "q-cream" },
  { text: "Shift the power is a great slogan. I don't think it happens in reality. But balancing the power, that we can actually do.",                                          source: "Sabrina Segal",              color: "q-cobalt" },
  { text: "Those who came before us set the foundation. Our job is to clear out the outdated governance and the nonsense, so the people who come after us can focus on the real problems. This is our generational fight.", source: "Ali Al Mokdad",   color: "q-crimson" },
  { text: "We need to distinguish between purpose and task. The role should not disappear. The purpose should remain. Some tasks, yes, they have to disappear.",                                                                     source: "Ali Al Mokdad",               color: "q-mustard" },
  { text: "I'd much rather someone who asks a good question, or admits they don't know what they're doing, than someone who arrives with a five-point plan.", source: "Kim Kucinskas",           color: "q-forest" },
  { text: "The guise of familiarity gets put forward as certainty, and that's just managed decline.",                            source: "Thomas Jepson-Lay",           color: "q-rust" },
  { text: "We are practising our way into what the future will look like. We don't claim to have it all worked out, but we do promise to be transparent about what we're learning.", source: "Vanessa Self",  color: "q-cobalt" },
  { text: "We have to distinguish between efficiency and transformation. I'm not talking only about organisational transformation. I'm talking about the ecosystem.",               source: "Ali Al Mokdad", color: "q-crimson" },
  { text: "It is one of the joys of this organisation that we don't control, we don't try to control, and we allow others to flourish.", source: "Susan le Jeune d'Allegeershecque", color: "q-mustard" },
  { text: "The electric light didn't come from continuous improvement of the candles.", source: "Ali Al Mokdad", color: "q-forest" },
  { text: "But gosh, how do you get through it if you can't find the joy?", source: "Kim Kucinskas", color: "q-rust" },
  { text: "Are you actually comfortable with change or are you just familiar with running change processes? Because those are two very different things.", source: "Thomas Jepson-Lay", color: "q-cream" },
  { text: "Collaboration is a discipline. It's a skill set. It's not just an aspiration and a hope.", source: "Kim Kucinskas", color: "q-cobalt" },
  { text: "Are we just getting very good at adapting terminology, but not behaviour and practice?", source: "Ali Al Mokdad", color: "q-crimson" },
  { text: "People talk about donor fatigue, which has been a very popular word for a while, but I can tell you we have the justification fatigue.", source: "Ahmed Ibrahim", color: "q-mustard" },
  { text: "You're putting out fires and there's no oxygen to reflect.", source: "Kim Kucinskas", color: "q-cobalt" },
  { text: "Many, many, many leaders know the language of change. They know the language that they're supposed to say.", source: "Thomas Jepson-Lay", color: "q-rust" },
  { text: "And she always gives me the same answer: if not us, then who?", source: "Yuriy Boyechko", color: "q-mustard" },
  { text: "This is how development should just be done.", source: "Kim Kucinskas", color: "q-cobalt" },
  { text: "The story that I'm hearing, for me, it's not the classic story. It's a moral story.", source: "Ali Al Mokdad", color: "q-crimson" },
  { text: "I very much trust people who say, I don't know, and I have good questions, or I'm willing to sit with this, more than people that say, here's my six-step plan.", source: "Kim Kucinskas", color: "q-forest" },
  { text: "Because we can't just sit in a transactional, tactical type of world anymore.", source: "Thomas Jepson-Lay", color: "q-rust" },
  { text: "I think we have to distinguish between the time teller and the clock builder.", source: "Ali Al Mokdad", color: "q-cream" }
];

// AI-generated long-form blog posts · one per episode + two pinned editorials
const BLOG_POSTS = [
  {
    epId: null,
    epN: 90,
    out: true,                 // left out of the site; its address leads to the blog
    pinned: true,
    slug: 'pause-button-and-ai',
    published: '2026-05-27',   // the day it went online; for search engines, not shown on the page
    title: 'Notes on the Pause Button: How AI Plays Its Role Without Doing the Reflecting',
    excerpt: 'Every essay on this site ends with five reflection prompts. They rotate through the Pause & Reflect tile on the blog page. Here is the honest answer to where they come from and what AI does and does not do.',
    readTime: '6 min',
    reflections: [
      "What is one tool in your work that you use because it saves time, and one you use because it changes how you think? How do you keep the two from collapsing into each other?",
      "When was the last time you reached for AI to do a task, and the answer it gave was technically correct but ended a conversation you needed to keep having?",
      "Pick a reflection prompt you have asked someone else to sit with this year. Have you sat with it yourself?",
      "What part of your thinking would you not outsource to a tool, even one you trust? Why that part specifically?",
      "If you removed every AI assistant from your workflow for a week, which decisions would still be just as good, and which would suddenly take longer? What does that tell you about where you were really using it?"
    ],
    body: `<p>There is a quiet button on this site. Open the Blog page and the first thing you see, above the essays, is a tile that says Pause &amp; Reflect. It rotates through questions. Click "Ask me another" and the question changes. There is no algorithm guessing what to show you. The questions came from the essays. Each essay ends with five of them. The tile cycles through all of them.</p>

<p>This essay is about how those questions get there, and where AI fits.</p>

<h2>Where the Prompts Come From</h2>

<p>Every episode of The Sector Debrief is a conversation between Ali Al Mokdad, Kim Kucinskas, and Thomas Jepson-Lay, sometimes with a guest. We record. We talk. The talk gets transcribed. Then someone has to figure out what is actually worth taking from the conversation into the rest of the work.</p>

<p>For each essay on this site, we ask one simple thing: what are the five questions a listener could sit with this week and find different ground under their feet?</p>

<p>That is a hard thing to do well. Most of the sector's "key takeaways" sections produce takeaways nobody takes. They produce summaries that close conversations rather than open them. They turn the messiness of a real conversation into a checklist.</p>

<p>We try not to do that. The prompts are designed to leave you slightly less settled than when you started. That is the work.</p>

<h2>Where AI Fits</h2>

<p>The essays on this site are AI-assisted. So are the prompts. We do not hide that. The note at the top of the data file literally says "AI-generated long-form blog posts." It would be strange not to acknowledge it.</p>

<p>What AI is doing: helping turn a fifty-minute conversation into structured long-form text, extracting the underlying questions, suggesting a frame, drafting the prose. It is fast at this. It is a useful tool.</p>

<p>What AI is not doing: the conversation, the listening, the choosing of what matters, the willingness to be wrong on the record, the personal stake the three of us carry into each recording. None of that is generated. None of that can be.</p>

<blockquote>The AI is a tool. The thinking is ours. We are not embarrassed about either part.</blockquote>

<p>There is a temptation in this moment, especially in the humanitarian sector, to either dismiss AI as a corner-cutting trick or to embrace it as a replacement for thinking. We think both moves are wrong. The first is nostalgia. The second is the thing Thomas Jepson-Lay warned about in Episode 7 when he talked about pilots and the autopilot. If you outsource the part of the work that builds the skill, the skill atrophies. You do not notice until the autopilot fails.</p>

<p>So we use AI as a tool. The prompts are not generated live every time someone clicks "Ask me another." They are written, reviewed, and committed to the site once. The button is a rotation through pre-written questions. The AI helped write them. The AI is not asking them. We are asking them. The button is just a way of putting one of them in front of you at a moment when you might let it land.</p>

<h2>What the Tool Is Actually For</h2>

<p>The Pause Button is not a feature. It is not a content strategy. It is a small invitation, repeated.</p>

<p>Most of the things in this sector that ask for your attention assume you are going to read them, nod, and move on. The whole architecture of the work is built on volume: more updates, more reports, more meetings, more decks. The Pause Button is the opposite move. It asks you to slow down on one question.</p>

<p>If you click the button five times in a row, you will see five different prompts. That is fine. It is also fine to click it once and stay with the question for ten minutes. The tool does not care. The tool is on your side either way.</p>

<h2>The Sector's AI Problem in Miniature</h2>

<p>Ali Al Mokdad keeps coming back to a story from Episode 7. He generated twenty-two annexes for a local partner using AI, because the prime applicant requested twenty-two annexes that would never be implemented. AI request, AI response. Documents flowing in both directions. None of them attached to the real work. He called it building an alternative reality.</p>

<p>That is what AI as a default tool looks like in this sector right now. It is not the AI's fault. It is what you get when you point a tool that produces content at a system that demands content for its own sake.</p>

<p>The Pause Button is a small attempt to point the same tool in the other direction. Less content. More questions. Slower. Not because the question takes more time to read, but because the question takes more time to honestly answer.</p>

<h2>What This Is Not</h2>

<p>It is not a wellness moment. It is not a "take a deep breath" intervention. It is not coaching. The prompts are not nice. Some of them are intentionally uncomfortable. If you find one that does not bother you at all, that is information. Maybe you have done the work on it already. Maybe you have not let it land yet.</p>

<p>It is also not the only thing the AI on this site does. The essays themselves are AI-assisted long-form. The episode summaries are AI-assisted. The blog covers are generated by a small JavaScript function rather than by a designer. There is a layer of structural assistance running underneath the whole site. We are not pretending otherwise.</p>

<p>The thing the AI is not doing is the conversation, the choice of which question matters, or the work of actually sitting with the answer. That is yours.</p>

<h2>The Last Thing</h2>

<p>If you got this far and you have not clicked the Pause Button yet, scroll back up and try it. Read the question that comes up. Sit with it for one minute before you do anything else.</p>

<p>That minute is the actual product on this site. Everything else is wrapping.</p>`
  },
  {
    // Reflections: Ali's own LinkedIn article, reproduced exactly (text and hyperlinks). Not an episode essay.
    epId: null,
    epN: 91,
    kind: 'reflection',
    author: 'Ali Al Mokdad',
    authorUrl: 'https://www.linkedin.com/in/ali-al-mokdad',
    date: '2026-09-19',
    source: 'https://www.linkedin.com/pulse/conversation-after-ali-al-mokdad-ffjve/',
    cover: 'assets/blog-conversation-after.jpg', coverW: 1280, coverH: 720,
    coverCaption: 'The Sector Debrief. Still recording.',
    slug: 'the-conversation-after-the-conversation',
    title: 'The Conversation After the Conversation',
    seoDescription: 'Why would somebody give an hour to three people thinking out loud with no conclusion at the end? Why share it? Why subscribe after one episode?',
    excerpt: 'Five people liked your Short. Twelve people liked your Short. Twenty people viewed your video. You have three new subscribers. My laptop keeps buzzing.',
    readTime: '15 min',
    reflections: [],
    body: `<p>Five people liked your Short.</p>

<p>Twelve people liked your Short.</p>

<p>Twenty people viewed your video.</p>

<p>You have three new subscribers.</p>

<p>My laptop keeps buzzing. A bar slides in at the corner of the screen, sits there, slides away. Another one behind it.</p>

<p>I don't like notifications. Most apps on my phone are muted. Most on my laptop too. I don't like things entering my rhythm before I have decided I want them there.</p>

<p>I should have muted these too. But I would close the tab, come back an hour later, and the number had moved again. People I had never met, doing something with a conversation I had had with two friends.</p>

<p>So I stopped closing them and started reading them.</p>

<p>Why would somebody give an hour to three people thinking out loud with no conclusion at the end? Why share it? Why subscribe after one episode?</p>

<p>A few days ago, the question got bigger. <a target="_blank" rel="noopener noreferrer" href="https://youtu.be/oc6JpmMzj1o?si=KZHnXrdd0b_Q_iXj">The counter of The Sector Debrief had passed 100,000 views on YouTube.</a></p>

<p>Later that day I went looking at the other platforms. <a target="_blank" rel="noopener noreferrer" href="https://thesectordebrief.com/#audience">Spotify. The website. It reached more than seventy countries.</a></p>

<p>And then I did the thing I know how to do with a question I cannot answer.</p>

<p>Black coffee. Sticky notes. Papers. A seat in front of a window. Earbuds in.</p>

<p>Thinking. Reflecting.</p>

<p>I started writing.</p>

<p>Looking at the numbers sparks my curiosity. People from different age groups, sectors, cities and parts of the world. Some listening, some watching, some reading transcripts, some translating them. Some watching on TV instead of phones or laptops.</p>

<p>People I know. People I don't. People I will probably never meet.</p>

<p>Numbers become numbers very quickly. This one did not. It sparked curiosity and made me think about the Why.</p>

<p>To understand the why, I have to go back.</p>

<div class="doc-divider" role="separator" aria-label="Section I" style="--dv:#1a3866"><span>I</span></div>

<p>In October 2024, I gave a webinar called <a target="_blank" rel="noopener noreferrer" href="https://www.developmentaid.org/news-stream/post/186496/webinar-humanitarian-operational-system">Is the Humanitarian Operational System Reaching Its Expiration Date?</a></p>

<p>Not exactly the most comforting title.</p>

<p>For a couple of years before that, I had been talking and writing about how we design humanitarian and development programmes, how we run operations, how organisations structure themselves, and why the machinery kept breaking, how the system kept failing the people it promised to serve. I kept seeing things that, to me, looked like symptoms. So I started calling them that. System symptoms. Expiry date symptoms.</p>

<p>The webinar was an attempt to put some of them together. This is what I am seeing. This is what I think is not working. This is why I think it is important to pay so much attention.</p>

<p>Afterwards, people reached out to me through LinkedIn, email and coffee invitations. People I knew. People I didn't. Some were curious. Some challenged the argument. Some wanted the data behind my assessment.</p>

<p>But there was a pattern. A lot of people thought I was exaggerating. Maybe I was frustrated with the sector. Maybe I was pessimistic.</p>

<p>Others were more direct.</p>

<p>Ali, you should stop saying this. It does not help. It will end your career.</p>

<p>It was so strange. People agreed in private but were quiet in public and said something totally different.</p>

<p>It felt like the sector had so many private truths and public lies.</p>

<p>On 25 December 2024, <a target="_blank" rel="noopener noreferrer" href="https://www.developmentaid.org/news-stream/post/189626/trump-global-humanitarian-action">I was invited to speak in another webinar, this time to talk about what I thought might happen next.</a> The hosts were generous enough to give me the space to share my thoughts. I shared what I was seeing. Again, some people thought I was exaggerating.</p>

<p>Then after almost a month came the USAID cuts, and everything that followed.</p>

<p>There is no need to retell that story to people in this sector. We lived it. Projects stopped. Organisations restructured. People lost jobs. Offices closed. Budgets disappeared. The shock moved through organisations, communities and families.</p>

<p>For weeks and months afterwards, people reached out. Some wanted advice. Some wanted to know how I saw that coming. Some wanted to think together. Some wanted a comforting voice or optimistic message.</p>

<p>What stayed with me was something else.</p>

<p>Guilt.</p>

<p>A strange kind of guilt. I had spoken about the limitation, change, the need for transformation. Written about it, presented it, repeated it. But somehow I felt I had failed to make the message go far enough.</p>

<p>Not because I wanted to be right. I would have preferred to be wrong.</p>

<p>But because perhaps some things could have been done earlier. Perhaps we could have changed before change was forced on us.</p>

<p>I went quiet for a while. Thinking. Mapping. Writing. Trying to understand what my role in all of this was. What do I actually want to do? What is useful? What is noise? What do you do when you think you can see something coming but don't know how to make people care about it?</p>

<p>I had been writing another book for two years. I parked it, the manuscript went into a folder I did not open again that year.</p>

<p>And something else came out instead. <a target="_blank" rel="noopener noreferrer" href="https://cphpost.dk/2025-05-21/business-education/career/an-internationals-book-becomes-a-bestseller-in-denmark/">Quantum Humanitarian.</a> A place to think out loud. Not recommendations. Not action points. Not an executive summary. Just thoughts, frustrations, hope, caring, challenge, contradictions.</p>

<p>Around the same time, the <a target="_blank" rel="noopener noreferrer" href="https://smallccut.org/">Small c Cut series</a> started taking shape. We talk constantly about Transformation. Big T. Strategies, roadmaps, reorganisations, new operating models. What if, instead, we looked closely at one thing that was not working and made a small cut? Why are we doing this? Does it still make sense? What would happen if we stopped? Small c. No revolution. Just a cut.</p>

<p>The book travelled. The Small c pieces travelled. More invitations came, and most of the time I said yes, sometimes when I probably should have said no, because I thought speaking mattered. And in many ways it worked. I met people. I entered networks. Conversations became projects. Ideas moved.</p>

<p>The more I was invited to speak in events, the more I felt I was speaking and not really having conversations.</p>

<p>There were usually a few questions already prepared. There was an agenda. Often a long introduction. And sometimes, before we started, I was told: maybe don't go too much into this. Probably better not to discuss that. Let's be careful with this one.</p>

<p>Understandable. Organisations have positions. Donors have agendas. People have titles. Institutions have reputations. Communications teams have jobs to do. Political environments have consequences. But layer after layer, something happens. The conversation gets smaller. The more important the issue, the heavier the room. The heavier the room, the more careful the language.</p>

<p>A room with a herd of elephants in it, and all of us talking around them with our eyes closed. I open one to check they are still there. Then I hint.</p>

<p>We work in a sector that talks a lot about courage, but we have also become very good at self-censorship. Sometimes somebody tells us not to speak. Often nobody has to. We do the work ourselves. We edit the sentence before saying it. We calculate. What will my organisation think? What will the donor think? Will someone take one sentence out of context? Will this affect my work? My reputation? My next job? Eventually, everybody can end up saying very reasonable things. And nobody says very much.</p>

<p>I appreciated those events, webinars and podcasts. I still do. But I started craving something else. Not another space where someone had five questions and I had five answers. I wanted to think with someone. I wanted to say something unfinished and hear: maybe. I don't agree. Why? I never thought about it that way. Or simply: I don't know.</p>

<p>I wanted a conversation that did not know where it was going.</p>

<p>And strangely, I was already having those conversations.</p>

<div class="doc-divider" role="separator" aria-label="Section II" style="--dv:#8b2818"><span>II</span></div>

<p>Around that time, I was engaging with <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/kim-kucinskas">Kim Kucinskas</a> through <a target="_blank" rel="noopener noreferrer" href="https://humentum.org/our-initiatives/time/">Humentum transformation initiatives</a> and multiple other working groups focusing on making sense of what happened, building spaces, including some work with the Pledge for Change. I liked those meetings. I looked forward to them. Not because every meeting produced something revolutionary, but because I felt we could think. We could imagine. We could disagree. We could ask what the future might look like without immediately needing to turn that thought into a workplan. They gave me hope sometimes. Not the motivational kind. Just the feeling that there were people genuinely trying to think differently.</p>

<p>I found something similar with <a target="_blank" rel="noopener noreferrer" href="https://uk.linkedin.com/in/thomas-jepson-lay">Thomas Jepson-Lay</a>. We would have a <a target="_blank" rel="noopener noreferrer" href="https://pledgeforchange2030.org/about-us/">Pledge for Change conversation</a>. The meeting would finish. And then another conversation would start. The unofficial one. The after-meeting conversation.</p>

<p>We would start with the Pledge, then the sector, then leadership, then systems, then something frustrating, then something hopeful, then something from many years ago, then something that might happen a couple of years from now. Those were often the conversations I thought about and reflected on afterwards.</p>

<p>We seem to share some values. I say seem because I have never sat with Kim and Thomas and tried to write them down. I don't want to. Maybe the fact that they are felt rather than declared is part of what makes the conversations work.</p>

<p>There is trust. There is respect. There is enough safety to disagree. Enough friendship to laugh. Enough experience to know that simple answers to complicated things usually deserve suspicion. And enough curiosity to keep asking the question anyway.</p>

<p>One day, one of those calls with Thomas was ending, and the idea came almost as a joke.</p>

<p>We should record this.</p>

<p>Maybe other people would like to hear it.</p>

<p>Yeah. Maybe.</p>

<p>Who else?</p>

<p>Kim. Kim would be brilliant.</p>

<p>So we emailed her. The subject line was “Recording Our Conversations, would you join us?”</p>

<p>Kim answered: "This sounds like a whole lot of fun. I am around this week for a call if you are."</p>

<p>That was more or less the strategy.</p>

<p>A couple more emails. A Zoom call. Then a recording. Three people. No production team. No content strategy. No audience analysis. No KPI framework. No theory of change. No real idea what we were doing. Not even a proper name. We just talked the same way we were already talking.</p>

<p>Except this time, someone pressed record. What that does to a conversation is a question I am still asking.</p>

<p>Then we needed a logo.</p>

<p>No idea.</p>

<p>There was a painting in Kim’s background.</p>

<p>That looks nice.</p>

<p>My son drew it.</p>

<p>What is it?</p>

<p>A giraffe.</p>

<p>Hmm.</p>

<p>It looks artistic.</p>

<p>Maybe we should use it.</p>

<p>Okay.</p>

<p>So we did.</p>

<p>Then we needed a name. Random words. Debrief kept appearing. The Sector Debrief? Yeah. That sounds fine. Maybe we use that until we figure out what this thing actually is.</p>

<p>A temporary name. A giraffe. Three friends. Zoom.</p>

<p>That was it. We recorded. We published.</p>

<p>A few people shared it. Some wrote things on LinkedIn. We read what they wrote. Then, naturally, some of their comments became part of the next conversation.</p>

<p>About a month later, we recorded again. We went back to something absurdly basic. What is a sector? We talked about it. Recorded it. Published it.</p>

<div class="doc-divider" role="separator" aria-label="Section III" style="--dv:#2a4530"><span>III</span></div>

<p>Then reality started arriving.</p>

<p>Apparently, when you record something, you have to do things with it afterwards. There is video, audio, editing, descriptions, titles, thumbnails, platforms, uploads, links, websites.</p>

<p>Our WhatsApp group became something between a production team and a governance structure. Should the title be this? Yes, let's do it. What about the description? No, change that bit. It's going live now. We haven't edited this. That's okay, we can do it later. It's live. Someone is asking something. Interesting. Maybe we should talk about that next time.</p>

<p>And we kept going.</p>

<p>Then names started coming. People we admired. People whose thinking we wanted in the room. Aisha. Sofia. Sabrina. Vanessa. Susan and many other leaders.</p>

<p>And then we would look at the calendar. Three busy people. There was always something: travel, work, projects, deadlines, families, life.</p>

<p>So somehow the limitation protected the simplicity. The Sector Debrief remained what it had started as. A place for us to meet, think together and record it. Not because we had designed a minimalist production philosophy. Mostly because we didn't have time for anything else.</p>

<p>We tried better recording software. One was full of bugs and the screen kept flashing black. We tried microphones. Sometimes we used them. Sometimes we forgot.</p>

<p>We never really talked about numbers. We never sat together and asked how we would grow this, or what our target should be. There was just a calendar invitation. When the time came, we clicked. We talked. Afterwards, we downloaded the recording, put the giraffe on it, uploaded it, took out the audio, put that somewhere else and shared it on LinkedIn and WhatsApp groups. Then we went back to whatever else we were doing.</p>

<p>And then I ruined the simplicity slightly, because I couldn't stop myself from playing with it.</p>

<p>At some point, the experiment started moving beyond the conversations themselves.</p>

<p>We had a domain. I started playing with code. One AI agent worked on the website. Another AI agent looked at what the first had done. Others looked at cybersecurity, transcripts, reflections and data. A strange little AI community on the website started growing around three humans having conversations.</p>

<p>My laptop was not consulted about any of this. It froze halfway through a task, filled the screen with an insufficient RAM alarm, and asked to be restarted.</p>

<p>Of course, none of those AI agents woke up one morning passionate about humanitarianism or transformation. I was prompting them, giving them a sequence, correcting them, deleting things, getting annoyed, starting again, breaking things and fixing them. But I enjoyed experimenting with it and watching it.</p>

<p>People began using the website. Some read the reflections. Some searched the conversations. Some found us through Google.</p>

<p>And what I liked was that AI was not replacing the part I cared about. It could not replace Kim. It could not replace Thomas. It could not replace the pause when someone is genuinely trying to work out what they think. What it could do was carry some of the weight around the administrative part of our conversations.</p>

<div class="doc-divider" role="separator" aria-label="Section IV" style="--dv:#a0531f"><span>IV</span></div>

<p>Why?</p>

<p>I don't know. And I don't want to pretend that I do.</p>

<p>Some of those notifications are about Shorts. The thing I care about is an hour of three people thinking.</p>

<p>I still want people to pay attention to what I think I can see coming. I also want a conversation that does not know where it is going. I have not worked out how those two fit together.</p>

<p>I enjoy listening to Kim and Thomas think. I enjoy changing my own mind halfway through a sentence.</p>

<p>Maybe people hear something that sounds like the conversation they have with a colleague after everyone else has left the meeting. That conversation. The one after the conversation. The thing you say once the presentation is closed. Once the donor has left. Once the minutes are finished. Once nobody is taking notes.</p>

<p>Our sector has no shortage of places for finished thinking: panels, reports, strategies, keynotes, position papers, guidance, recommendations, talking points, launches. We have fewer places for thinking itself. For I don't know. For I used to think that, but I am not sure any more. For somebody to change their mind in public. For people to speak for an hour without representing an organisation. For leadership vulnerability.</p>

<p>Does a hundred thousand views prove there is an appetite for that? No. I don't think numbers prove things that neatly.</p>

<div class="doc-divider" role="separator" aria-label="Section V" style="--dv:#8b3a2a"><span>V</span></div>

<p>There is an irony in all of this.</p>

<p>If The Sector Debrief keeps growing, perhaps one day we will have to protect it from becoming the thing that made us want to create it. More people. More expectations. More structure. Maybe resources. Maybe partners. Maybe more hosts. Maybe summits. Maybe different languages. Maybe funding. Maybe sponsors.</p>

<p>We keep asking ourselves what we want from it. What is the objective? What outcome are we trying to achieve? How will we measure it? Which is a very sector question. And maybe somebody will suggest a strategic planning retreat. Hopefully not too soon.</p>

<p>Because growth creates weight, and the things it would press on are small. Three busy people. A calendar invitation. The freedom to say I don't know.</p>

<p>There is also something I have no answer to. Every sentence we say can be replayed later by an employer, a donor, a future recruiter. The calculation I described earlier applies to us as much as to anyone. Friendship among three people makes it easier for the three of us. It does not make it safe for anyone else who might want to speak the same way.</p>

<p>But in the end, it is about better questions, not faster answers, and I keep asking myself questions.</p>

<p>How do you become bigger without becoming heavier?</p>

<p>How do you keep saying I don't know when people start expecting you to know?</p>

<p>Maybe that is where Small c comes back into my life again. Build what is needed. Cut what gets in the way. Keep the machinery light. Protect the human part. Don't turn the means into the purpose. And leave some things unfinished.</p>

<div class="doc-divider" role="separator" aria-label="Section VI" style="--dv:#524a42"><span>VI</span></div>

<p>People viewed your video. People liked your Short. You have new subscribers.</p>

<p>My laptop still gives me those notifications. I still don't like them. I still don't like the sound. I still don't particularly like something deciding that it deserves my attention.</p>

<p>But every now and then, I look.</p>

<p>Not because I need to know whether the number went up.</p>

<p>Because somewhere behind that notification is a person. Someone watching on a TV. Someone reading a transcript in another language. Someone who agrees. Someone who thinks we are completely wrong. Someone who heard something and stayed for another few minutes. People.</p>

<p>A view might not be a person and might not mean people watched the full hour of our conversation. But people wrote about us, listened to us. They entered something that had started between three people who wanted to think and reflect out loud. By watching, by listening, by writing, by sharing.</p>

<p>And somewhere in that journey, something that began as ours became slightly less ours.</p>

<p>What will The Sector Debrief become? I really don't know. For now, a living experiment. It gives us joy. It makes us think. And apparently, something about it makes other people stay around too.</p>

<p>For now, I think that is enough.</p>

<p>Ali Al Mokdad</p>`
  },
  {
    epId: '19RviZF5_pU',
    epN: 15,
    slug: 'what-are-you-listening-for',
    title: 'What Are You Listening For? A Year of The Sector Debrief',
    excerpt: 'Notes from our end-of-year conversation, with no guest and no plan: discernment over six-step plans, the time teller and the clock builder, what big organisations are for as AI spreads expertise, and how each of us practises reflection.',
    readTime: '9 min',
    reflections: [
      "Thomas went looking for his top three lessons of the year and found he did not have them. What do you know now that you did not know a year ago, and what can you still only ask?",
      "Kim trusts people who say they do not know more than people with a six-step plan. Where in your work is a plan standing in for discernment?",
      "Ali separates the time teller from the clock builder. Which parts of your work tell the time, and which build something others can rely on after you?",
      "Thomas asks what a big organisation is for once AI gives every organisation access to the same technical expertise. If your organisation's model were free to all tomorrow, what would you still bring?",
      "Kim moved from learning questions to listening questions. What are you listening for when you walk into a meeting, a field visit or a conference?"
    ],
    body: `<p>The last episode of 2026 had no guest and, as Thomas Jepson-Lay put it early on, no plan. Kim Kucinskas, Thomas and Ali Al Mokdad sat down to look back on twelve months of The Sector Debrief. Thomas opened with a number, 141,000 people. Ali pointed out that this was YouTube, and Thomas added: only YouTube. What followed was less a review of the year than a conversation about what the three of them had been learning to ask.</p>

<h2>A Testimony, Not a Plan</h2>

<p>Ali described the episodes as one topic, leadership, looked at from different sides, levels and perspectives, with different people. At some point this year, he said, it began to feel like a testimony of what is happening in the sector now, and perhaps something more, a book, though he did not know what to call it. Kim put the year in a wider frame.</p>

<blockquote>But I do think 2025, 2026 is a unique window.</blockquote>

<p>The three of them, she said, have been accompanying the sector through that window, informally documenting it and doing so without an agenda, and going back over the threads of the year might give them something to offer back.</p>

<h2>Calmer, and Asking Bigger Questions</h2>

<p>Thomas had gone back to some early episodes, including the one with Sofia, who rose from an entry-level job to Secretary General of CARE and kept notebooks of the journey. What stayed with him was her account of learning to break things down into one, two, threes so that she would be listened to. Hearing it again, he noticed the pressure he felt to arrive at this recording with his own top three lessons of the year. He did not have them, and he asked himself why he should.</p>

<p>What he could name was how he felt: calmer, his nervous system settled, and more room for curiosity and creativity. Someone had recently given him a prompt, if in the future anyone can do almost anything, what really matters, and it had not left him.</p>

<blockquote>If that adage is not about the answer, it's about the question, is true, then I think the questions need to start getting bigger.</blockquote>

<p>He quoted a line from Arsène Wenger that he has used for years, that the pressures of today are tactical but solutions need to be strategic, and said the strategy needs to go back to core humanistic values.</p>

<h2>Discernment over the Six-Step Plan</h2>

<p>Kim picked up the one, two, threes. Algorithms and short attention spans, she said, push people to jump to the end of a conversation. If she had to name one theme of her year it would be discernment: the importance of pausing and doing the discerning work before the "OK, so what?". Much of her own work is bridging the strategic and the tactical, and she said she is 100% guilty of jumping ahead herself.</p>

<blockquote>I very much trust people who say, I don't know, and I have good questions, or I'm willing to sit with this, more than people that say, here's my six-step plan.</blockquote>

<p>She pointed out that the show had worked the other way round from most series: instead of choosing a theme and fitting chapters under it, the three of them showed up, held space for each other, and are only now trying to work out what the headline is.</p>

<h2>The Time Teller and the Clock Builder</h2>

<p>Ali talked about Episode 13, The Justification Fatigue, which Kim and Thomas recorded with Ahmed without him. As someone who listens to podcasts and audiobooks constantly, he is used to knowing what comes next. With that episode he could not anticipate where the conversation was going, and it changed how he saw what the three of them are making. He is still not sure whether to call it a podcast, a platform or an experiment.</p>

<blockquote>I think we have to distinguish between the time teller and the clock builder.</blockquote>

<p>The person who reads the time from the sky is impressive, he said, but the one who builds the clock is the one people rely on every day. That is the kind of work he has been focusing on for the past couple of years, and he believes someone listening in 2030 would not be able to tell which year an episode came from, because values and principles are not tied to a year.</p>

<h2>What Is a Big Organisation For?</h2>

<p>Thomas brought Ahmed's justification fatigue together with an account someone had given him of a conference, where organisations were pitching their AI models. If AI keeps getting better, cheaper and faster, he asked, what value does a big Global North INGO or the United Nations have in selling its perfected model, when local organisations can reach the same technical expertise themselves? In six months, twelve months or two years, he said, that will not set anyone apart. The larger question for him was the transition communities everywhere are going to live through, which he expects to be messy and full of tension. Governments have a responsibility to help their citizens through it, he said, but polarised politics will make that very difficult.</p>

<blockquote>And I just hope that there's a role for organisations who have set themselves up to being humanitarian organisations, to help understand what the human experience will be next.</blockquote>

<p>Kim added civil society, which has always filled the gaps others cannot, and named what worries her: a gap of trust in the institutions designed to help people through change. The common denominator, she said, is values. She had been thinking about a session at UNGA in New York in September on values as the spine, and about the assumption that values are widely shared, which she believes has led to some erosion. She also described the arc the episodes keep following without planning it: a story, then the big picture for the sector, and then, every time, back to people, behaviour and leadership.</p>

<h2>Reflection Is a Skill</h2>

<p>In almost every conversation Ali had with executives and leaders in 2025 and 2026, he said, reflection and values came up, and putting them into practice proved extremely hard. In conversations about transformation he often starts with what an organisation will not change, which usually means its values and principles. Reflection, for him, is a skill that needs practice and momentum, not something saved for the end of the year. Kim asked what actually works.</p>

<p>Thomas started with the question itself: is this a simple technical problem, or a wicked, complex one? If it is wicked, he said, let go of resolving and fixing; the work is navigation and understanding, which means building in a pause before falling back on what is comfortable. Reflection does not have to mean candles and walks in the woods, though he does both, and it works even better as a team.</p>

<p>Ali told a story against himself. When a friend described a workshop where participants were taken outside to look at a tree, his first reaction was to dismiss it. Then he came across the Christmas candle that burns down one number each night, and from 1 December to 25 December last year he lit it every evening, reflected and wrote a letter. None of the letters were sent. In 13 country operations, he said, he never paused or reflected, and never took more than two or three weeks' break between assignments. The skill came about three years ago, and he has seen the difference in himself as a person and as a leader since.</p>

<blockquote>I also sometimes identify a question and I spend months thinking about it.</blockquote>

<p>Kim described the hamster wheel of business as usual, where stopping to reflect feels like a luxury or a waste of time, and said the leaders of tomorrow will be the ones who can experiment and hold a vision. Her own way in has been forced reflection: the LinkedIn posts her work asks of her, and coming to this show every three weeks with something to say. Another thing she said she had learned this year was the move from learning questions, which went out of date as soon as she wrote them down, to listening questions.</p>

<blockquote>What am I listening for when I go out into the world?</blockquote>

<p>Asking colleagues what they listen for, she found that each of them listens for something different. Thomas said that listening sits at the heart of humble inquiry, which has occupied much of his year. He described a leadership team that had been through two years of restructuring and change, and a debrief at the end of the work where the people who had commissioned it asked the team what they needed to do differently.</p>

<h2>How They Will End the Year</h2>

<p>Kim asked how each of them would debrief their own year. Ali is travelling with a friend to an island to see in the new year, mostly walking, and has been turning one word over almost every day: abundance. Thomas will be out on moorland and hills in the English winter, working on an avowal, an old English declaration of an intention or a purpose, which he hopes by spring will give him a clearer sense of why he does the work he does with leaders. Kim will take part for the second year in the Thirteen Magical Nights: thirteen intentions written as "I am" statements, one burned unseen each night from the winter solstice, and the last one, opened on the thirteenth night, is the one she has to act on herself. She admitted she has not written them yet.</p>

<p>Ali came back to the show itself. It started with no production team, no promotion plan and no guest list, and it is still an experiment.</p>

<blockquote>I really think there is something here for those people who want to create something, who wants to start something, that you don't need to get stuck in the myth of a great idea, or the myth of solid plan, or the myth of investor, or any of that.</blockquote>

<h2>One Word</h2>

<p>Kim said that Thomas's mention of joy had sparked something, and that joy might be her word for 2027. Ali's is abundance. Thomas read from a page of candidates, soulful, principle, purpose, honest, courageous, collaboration, pragmatism, and said he does not know yet. He ended by thanking the other two for a year of friendship, support and challenge, built without the three of them ever meeting in person. Kim hopes that changes next year.</p>

<p>A note on these notes, because this page promises honesty about how it is made. This essay is our reading of the conversation, drafted from the episode transcript. The quoted passages are as spoken on camera. Everything else is interpretation, and that interpretation is ours. The episode itself is the place to hear it in full.</p>`
  },
  {
    epId: 'UUnDc94T1bk',
    epN: 14,
    slug: 'if-not-us-then-who',
    seoDescription: 'Yuriy Boyechko of Hope for Ukraine on making each dollar go further, a woman in Kherson whose answer is always the same, and why Ali called it a moral story.',
    title: 'If Not Us, Then Who? A Moral Story',
    excerpt: 'Notes from our conversation with Yuriy Boyechko of Hope for Ukraine. An organisation that makes each dollar go further through volunteers, careful buying and its own technology, a woman in Kherson whose answer is always the same, and why Ali called it a moral story.',
    readTime: '9 min',
    reflections: [
      "Ali found that around 90% of Hope for Ukraine's revenue goes to programmes. Which of the costs your organisation treats as fixed could you test against what the work on the ground actually needs?",
      "Yuriy says the person driving the van decides whether a road is safe, not the programme director. Which decisions in your organisation sit with the people closest to the risk, and which have drifted up?",
      "In 2023 the organisation lost 75% of its revenue in one year and chose to innovate. What would your organisation stop, and what would it try, if that happened to you next year?",
      "Thomas separates scale from replicability. When your organisation talks about scale, does it mean more people helped, or the same organisation growing bigger?",
      "Ali asks the sector to tell moral stories, about values in practice, rather than only needs and struggles. What story does your organisation tell about the people it works with, and would they recognise themselves in it?"
    ],
    body: `<p>Kim Kucinskas, Thomas Jepson-Lay and Ali Al Mokdad were joined by Yuriy Boyechko, who introduced himself as the CEO and founder of Hope for Ukraine and the author of a forthcoming book, Defiant Hope: Ordinary Lives, Extraordinary Courage, and the Fight for Ukraine. Hope for Ukraine has worked on the ground in Ukraine since 2016 and marks ten years this year. He described food distribution through a family support programme, a solar energy resilience programme, five other programmes, about 1,500 volunteers working with them every day, a headquarters in Roseland, New Jersey, and a humanitarian hub in Lviv. When he left, the microphones stayed on for a Hot Debrief.</p>

<h2>Operations Is the Impact</h2>

<p>Ali opened with the numbers he had found on the organisation's website: revenue of a little over $5 million, around 90% of it going to direct programme costs, and millions of people reached. How, he asked, does an organisation that size reach that many people? Yuriy's answer was the way the organisation runs.</p>

<p>The first part is people: the volunteers. If all of them had to be paid, he said, the costs would balloon. The second is what they buy and how they move it. Food that was bought in Europe at the start of the war now comes from producers in Ukraine, which he said roughly halved the cost. A shipping deal with one logistics company in the United States also lets them store goods and build containers in its facility. He reassesses vendors almost every week, and the reason he gave was the scale of what Ukraine is living through.</p>

<blockquote>So I think, because of the scope of human tragedy we're dealing in Ukraine, we need to make sure each dollar we receive as donation, we can double or triple by being super-efficient.</blockquote>

<p>His estimate was that $5 million does something like $20 million worth of work on the ground. Kim recognised her own field in it: this, she said, is the intersection between impact and operations, and in technical language much of it is cost share. The third part, technology, came next.</p>

<h2>A Delivery App for Aid</h2>

<p>Kim asked how the logistics and the people are kept running, and Yuriy's answer was technology. In 2024 he had the idea of something like DoorDash for humanitarian aid, after seeing pictures of long lines of people waiting with paperwork, and distributions that took hours because of the strict documentation required on the Ukrainian side. After two vendors, they built the app and launched it at the beginning of 2025. Partners register and are verified, goods move from the warehouse to a partner, the partner creates a distribution event that shows on a map and a calendar, and the report comes back with pictures. Everything, he said, is visible in real time, work that would otherwise take about three people.</p>

<h2>When the System Rolled In</h2>

<p>Thomas described, as he put it, an outside narrative from someone who has never worked in Ukraine: an international system that arrived with the same processes it uses everywhere, and rolled out a localisation process alongside it at the same time. Yuriy's account began in 2022, when every NGO came, and went on to 2024, when many left. The reason he gave was a new government rule after a year of waste: once aid crosses the border, the organisation on the ground has 90 days to document where it went and who received it. His example was a hospital in the Mykolaiv region that was brought a commercial generator by a well-meaning partner abroad and already had seven of them in the backyard.</p>

<p>Hope for Ukraine could not leave, he said, because it is a Ukraine-based organisation, so it hired a legal team and local Ukrainian counsel and built the infrastructure to work with the government, and then built the app on top of it. He described the approach as grassroots up rather than top down: before a team is deployed, the person driving the van is the one who says whether a road is safe. And after USAID was dismantled, he said, the old model of an office in Washington and a report once a year is over.</p>

<h2>Innovate or Go Out of Business</h2>

<p>Ali asked whether the experimenting was designed into the organisation or came from need. Yuriy said it was intentional, and traced it to his earlier career in media and entertainment, pitching reality shows. 2022 was a good year for everyone. In 2023 their revenue dropped 75% in one year.</p>

<blockquote>So in 2023, it was the point where I realized we either innovate or we just go out of business as an organization.</blockquote>

<p>What followed, in his account, was updates on social media every two hours, a growing donor base, the app, and this year a tool built with the same developers that uses AI to match their programmes with open funding opportunities, with a person verifying and applying. The book, he said, is meant to work as a development tool too, sitting on shelves around the world. Later in the conversation he put a number on the change: since the bad year of 2023, the organisation has grown 70% to 100% year over year.</p>

<h2>If Not Us, Then Who?</h2>

<p>Thomas asked how a leader works with hope, and with a base of volunteers. Yuriy spoke about volunteers who have been with them since the start of the full-scale war, some of whom have made 157 trips to the front line, unpaid, with a van full of goods and a tank full of gas. He lives, he said, by one phrase: communication is the lifeline of every relationship. Then he told the story of Natalia, who works for them in Kherson. She has lost her home to occupation, her father and her husband, and lives in the city with her 14-year-old son, under constant drone attack. He has told her she could take her son and move somewhere peaceful.</p>

<blockquote>And she always gives me the same answer: if not us, then who?</blockquote>

<p>There are 60,000 people still living in the town, she tells him, mostly elderly and sick, and she will stay as long as there are supplies to distribute. Yuriy's own word for what that does to others was contagious: people write and call every week from Australia, New Zealand, Britain and the United States asking to volunteer on the ground. That, he said, is defiant hope.</p>

<h2>Scale or Replicate</h2>

<p>Kim said her mind kept going to scale and that she was uncomfortable with it, because maybe not everything needs to be scaled. Yuriy described a foundation built through trial and error on two pillars, technology and a grassroots movement. They distribute about 2,000 food kits a week and could distribute 4,000 if there were money for the food, because the people on the ground are ready. Their average donation is $50, from thousands of donors he calls owners. Their office policy is that every email is answered and every phone call returned within 24 hours. At a donor roundtable, one person told them they read every one of the emails that go out twice a week.</p>

<p>Thomas drew a line between two ideas that often get merged.</p>

<blockquote>Now, for me, there's a strong distinction between scale and replicability.</blockquote>

<p>Yuriy's answer was a system that can be adjusted in days rather than weeks, attention on the most critical need of the community, and an organisation that can explain what it does in one sentence, because, as he put it, the public votes with money.</p>

<h2>Energy as Assistance</h2>

<p>Ali asked about the solar programme, which he saw as energy as assistance, a type of programming that sits between humanitarian and development work. Yuriy described families who had food kits but nothing to cook on, firewood deliveries, and open fires close to the front line whose smoke could bring a drone. One day in a Costco he saw a solar power generator, bought one with a panel and a cooktop, and tested it. They first bought units store by store around New Jersey and now have a direct supplier. The programme, he said, was nominated this year for the Reuters Sustainability Awards alongside multi-billion-dollar companies. A pets programme followed this year, using the vans that come back empty from the front line to move abandoned dogs and cats to shelters.</p>

<blockquote>I think the revenue will follow impact, not vision casting.</blockquote>

<p>Asked about his own experience of the full-scale invasion, Yuriy said that a lot of his family is still there, his father among them, and kept the answer short.</p>

<h2>A Moral Story</h2>

<p>Ali named what he had been hearing.</p>

<blockquote>The story that I'm hearing, for me, it's not the classic story. It's a moral story.</blockquote>

<p>It is about solidarity, innovation, experimenting and resilience, he said, and it is the kind of story the sector should tell more: values and principles shown in practice, rather than only needs and struggles. In the Hot Debrief Kim said she had been in listening mode the whole time, and that the way Yuriy speaks makes complex things seem obvious.</p>

<blockquote>This is how development should just be done.</blockquote>

<p>Thomas wished he had asked whether anyone from the multilateral system had sat down with Yuriy and asked how things work there. He was careful about taking the model and copying it elsewhere: it works, in his view, because it is a local organisation in its own context, and the question for the international system is what support it can bring to something like this. For him the mission Yuriy narrated was values-based.</p>

<blockquote>Building hope was his mission.</blockquote>

<p>Ali named three things he would keep thinking about: numbers that back up the story, energy treated as an essential need, and the moral story itself. Kim described a business as usual that is itself innovation, meant to meet tomorrow's need, and asked what the universal lessons are: technology meeting people, values as a spine, and communication that is clear. She ended on the role of intermediaries, and on why that unglamorous work needs to be funded in a different way. Thomas added the role international organisations can play in raising the profile of crises that are off the radar, and the conversation ended there, as a topic for the next episode.</p>

<p>A note on these notes, because this page promises honesty about how it is made. This essay is our reading of the conversation, drafted from the episode transcript. The quoted passages are as spoken on camera. Everything else is interpretation, and that interpretation is ours. The episode itself, including the Hot Debrief, is the place to hear it in full.</p>`
  },
  {
    epId: 'sYCLKcam7aM',
    epN: 13,
    slug: 'tell-me-what-to-stop',
    title: 'Tell Me What to Stop: The Justification Fatigue',
    excerpt: 'Notes from our conversation with Ahmed Ibrahim, twenty years in the NGO sector in East Africa. Donor fatigue is the word the sector uses. What he lives with, he said, is justification fatigue: being asked ten times to explain the same small thing.',
    readTime: '11 min',
    reflections: [
      "Ahmed told a supervisor that when you ask him to do more, you should also tell him what to stop. Think of the last thing your team was asked to take on. What was stopped to make room for it, and who decided?",
      "Ahmed describes organisations that shrink from the bottom up: the field offices close first and the senior posts stay. If your organisation had to cut again, where would the first cut fall, and what would it cost the people you serve?",
      "Kim says you do not get to be in solidarity if you are not giving up something. On localisation, or any commitment in your strategy, what is your own department actually willing to give up?",
      "Thomas separates alignment from attunement: trust that runs across departments, not only inside a team. Which difficult conversation could your organisation not hold today, and what trust would have to exist first?",
      "Justification fatigue, as Ahmed describes it, is being asked ten times to explain the same small thing. What do you ask people to justify that you could simply trust them with?"
    ],
    body: `<p>This was the first episode recorded without Ali, and Kim Kucinskas and Thomas Jepson-Lay were joined by Ahmed Ibrahim. He introduced himself with close to twenty years in the NGO world in East Africa, most of it in Somalia, with time in South Sudan, Sudan, Kenya and Ethiopia and briefly in Rwanda and Burundi, and a career that has run through the UN, international organisations, consultancies of his own and other people's, universities, and government work as a consultant. The conversation was about leading through the cuts, seen from the place where the decisions made in headquarters meet the work in the field. When he left, the microphones stayed on for a Hot Debrief. Both halves are in the episode.</p>

<h2>Then and Now</h2>

<p>Thomas asked how the turbulence in the world looks from East Africa now, compared with twenty years ago. Ahmed started in late 2006, which he remembers as the peak of the world's interest in the region. In 2007, he said, close to a quarter of a million people were displaced outside Mogadishu, and the question was never how much money there was, only who could deliver the water and where it could be taken. Now, by his account, less than 10% of the resources that used to reach that part of the world are available, while the number of internally displaced people in Somalia has gone from less than half a million to more than three million. Attention has moved as well, to Ukraine, to Sudan, to Gaza and the Middle East.</p>

<blockquote>People talk about donor fatigue, which has been a very popular word for a while, but I can tell you we have the justification fatigue.</blockquote>

<p>He put change fatigue next to it: a structure built today, a cut five months later and a new structure, another cut three months after that and another structure, until people are tired enough to ask whether it would be better to stop altogether. Many organisations, he said, already have. What worries him most is the ambiguity of what comes next.</p>

<h2>Cutting from the Bottom Up</h2>

<p>Thomas heard in that picture a system that had made the region dependent on multilateral aid, and asked whether anything new is growing in the gap it leaves. Ahmed described two patterns instead. The first is how organisations shrink: from the lowest level, not the highest. The field offices close first, everyone moves to the country office, and the organisation loses its connection with the communities it serves. The people who make the decisions keep their own posts until last, and he did not exclude himself from that. What remains can be a big skeleton of directors with less technical capacity under them.</p>

<p>The second is localisation. If international organisations are too big and their machinery too expensive, the money and the capacity should move to smaller local organisations that can do the work. In his assessment the opposite is happening: the large organisations need to survive, so they transfer less. And when USAID closed, he said, the shock spread quickly to the other donors in the region, and offices closed and left communities without a proper transition. Where he sits, the argument now is for prevention rather than response, because responding to everyone will not be possible.</p>

<h2>Tell Me What to Stop</h2>

<p>Kim said that listening to him made her feel exhausted, and asked the question underneath the strategy: how is he doing, and how are his peers doing, in a position that pulls from both ends? Ahmed answered with the arithmetic of it. A team of ten becomes five, and the five who remain take on the work of the five who left. At the same moment the global office expects more money to be raised, at a time when it is very difficult to raise it, and more impact to be shown from less. The person who links the field to the global office absorbs the shocks from below and the pressure from above. The tool he described came from a conversation with a supervisor:</p>

<blockquote>when you ask me do more on this, tell me also what I need to stop.</blockquote>

<p>Otherwise, he said, he inherits crisis, and ends up frustrated and exhausted, or leaves. So the questions become which reports and which meetings could stop, and whether there is room for creative thinking at all, because an overwhelmed person stops thinking and only responds. Kim finished the sentence for him.</p>

<blockquote>You're putting out fires and there's no oxygen to reflect.</blockquote>

<p>Thomas recognised the pattern from the time he and Ahmed worked together: everyone agreed in principle that you cannot do more with less, and everyone was on board with dropping something until it came to their own thing. In his work with leadership teams now he hears something more: decisions arriving from more senior people without much explanation, and people experiencing them as an assault on their personal value. The hurt and the firefighting compound each other, he said, and the result is that people repeat what they have done before.</p>

<h2>Strategy and the Back Office</h2>

<p>Asked about the challenges he faces as a leader, Ahmed separated two lines that rarely meet. Organisations are quick to adapt their vision, strategy, plans and priorities. Their bureaucracy, operational guidelines and policies do not move with them, and the people in operations, finance and human resources are left outside the shift. His example was localisation itself: the commitment is in the strategy, but it is not clear what it means for the partnership department, and a finance director whose concern is to cover operating costs and a technical team that wants to transfer more to local partners end up pulling against each other. The work, as he described it, is convergence between the thinking and the delivery.</p>

<p>He added two more. A single incident, poor performance or misuse of resources in one far-away office, can turn quickly into a new rule for everyone, at exactly the moment when there are fewer people and fewer resources. And genuine failure has to be allowed. If the smallest failure has negative consequences, nobody will take the risks that a resource crisis demands.</p>

<p>Kim laughed, because this is her day-to-day: the intersection of big ideas and what she now calls strategic operations. Locally led development, she said, eventually hits a finance manager or a compliance officer who has to absorb it as part of their own values and be willing to give something up.</p>

<blockquote>Because you don't get to accompany and be in solidarity with if you are not giving up something.</blockquote>

<p>Ahmed's answer was that the change has to belong to the whole organisation rather than one department, that operational and bureaucratic approaches have to become as adaptive as the thinking, and that the people who rarely leave the building should be taken out of the rooms to see the forces driving the change, rather than written off as difficult.</p>

<h2>When Values Clash</h2>

<p>Kim named the harder version. When money was flowing, an organisation could usually find alignment between how it needed to run and meeting the mission. When money becomes scarce, two values can be at odds: the programmatic impact, and taking care of your own people and keeping the organisation sustainable. Sometimes, she said, the honest move is to call it out and say that trade-offs are coming, and that takes courage and clarity.</p>

<p>Thomas had quite a lot to say about this, by his own announcement. He distinguishes alignment, whether finance, operations and leadership decisions all contribute to the outcomes, from attunement: emotional connectivity and trust across departments, not only within a team. Where attunement exists, he argued, a difficult conversation is still hard, but it can be held. Holding it is a leadership skill, and not one he thinks is widely available at senior level. There is no template for this moment, and blaming the donor is a way of making the organisation a victim of its own decisions. The executive orders, in his reading, were the trigger and not the cause: everything people are now being forced to change already needed changing.</p>

<blockquote>Many, many, many leaders know the language of change. They know the language that they're supposed to say. They understand the rhetoric that is supposed to come out. Their actions don't back it up.</blockquote>

<p>Teams pick that up, he said, and it creates hesitancy, a chilling effect, and people who will not put themselves out there, be creative or fail fast. His remedy was depth reflection by leaders, often helped by a conversation with someone else, whether a partner, a trusted colleague, a peer or a coach.</p>

<h2>Trust Is Expensive</h2>

<p>Ahmed remembered a forum where Thomas asked what was going right and what was going wrong, and some colleagues answered that everything was going right. Thomas's reply, as Ahmed recalled it, was that in that case they did not need the meeting. The defensiveness, Ahmed said, is the thing to change: asking whether there is a better way of working is not an attack. He described asking a boss for the two big things the office should achieve, hearing that the first was to mobilise resources, and asking in return why the resources were needed and what they were for.</p>

<p>Kim drew the thread together around attunement, and then around trust. She shared a definition she had heard at a recent conference session, trust as sincerity, reliability, care, competence and safety, and pointed out how much a leader has to demonstrate at once, in actions as well as words. To her, Ahmed's role in the middle means facilitating that attunement whether he wanted the job or not, and doing the emotional labour of code switching, which, she pointed out, is not in his job description.</p>

<blockquote>I actually learned that trust is expensive.</blockquote>

<p>With even a little doubt, Ahmed said, no matter how hard you work, it will always look ugly. Trust starts with your own people, and he described it as psychological safety: the room to say that a decision was wrong, and a leader who can answer that he was wrong and apologise. Then he came back to justification fatigue, which, in his telling, means being asked ten times to explain the same small thing, until you decide not to bring anything new next time, because one small solution costs so much time and energy that you can only afford to bring what is necessary.</p>

<h2>Reflections</h2>

<p>Ahmed apologised for getting emotional, and said that people going through this need a place to come together, breathe and share their thinking, even outside the institutions they work in. Kim took away two words, attunement and justification fatigue, and named the opposite of the fatigue as creativity and curiosity, which nobody can offer if they are burnt out by the grind of the system. Thomas challenged the idea of a trade-off, because it turns into a zero-sum framing, and offered discernment instead: understanding where trust sits in the organisation, building it where it does not, owning your own part, and not being a victim in all this.</p>

<h2>The Hot Debrief</h2>

<p>After Ahmed left, Kim said she heard the same through lines as in a year of these conversations, in a different context and a different voice. Thomas noted that Ahmed had been careful to stay away from examples that could give organisational details away, which he thought was fair. Kim said she felt the middle role in her own body, and recalled how often the person in that seat is the one in the room asking what it is all for and what about the people.</p>

<p>Thomas connected it to something he kept hearing in the region: we do not want to bother them, they are overworked. He understands the sentiment, but the result, as he described it, is that people at that level are left with business as usual and the performance indicators and excluded from the conversations where something new could happen. Kim had brought up the pole exercise from the last episode, and he returned to it: the task is to lower the pole, and all the noise is about raising it. Kim asked what would happen if the noise were put down, the reporting streamlined and the justification made less exhausting. Thomas described a workshop, five storeys underground in a hotel basement with the fire alarm going off, where he had argued for flipping the demand for data so that it serves the country office's own decisions first and global aggregation second. Kim added learning that runs horizontally, country office to country office, and the possibility of using technology to take some of the noise away.</p>

<p>Thomas also named the question he did not get to ask: in five, ten or twenty years, where will the acts of humanity come from, and what role will leadership at the level of society play, if the answer turns out to be the culmination of many small things rather than the rollout of something big. He suggested they might have to have Ahmed back to ask it. Kim noted that this was the first time they had recorded without Ali and said they would be interested to hear his thoughts, and Thomas suggested starting the next episode with them.</p>

<p>A note on these notes, because this page promises honesty about how it is made. This essay is our reading of the conversation, drafted from the episode transcript. The quoted passages are as spoken on camera. Everything else is interpretation, and that interpretation is ours. The episode itself, including the Hot Debrief, is the place to hear it in full.</p>`
  },
  {
    epId: 'GVBXQai3grM',
    epN: 12,
    slug: 'the-words-and-the-work',
    title: 'The Words and the Work: Acting, or Acting?',
    excerpt: 'Notes from a hosts-only conversation. Kim came back from three conferences in two weeks with a notebook full of the same words, and one line from the WINGS Forum that stayed with her: act can mean doing something, or playing a part.',
    readTime: '11 min',
    reflections: [
      "Kim heard trust, solidarity, collaboration and humility in every room, and asks whether we are walking the talk or performing a part. Pick the word your organisation uses most. What is one small decision this month where it was lived, and one where it was only said?",
      "Ali finds that much of the sector's vocabulary loses its meaning in translation, and has to be described as practice before it means anything. Take a term your team uses every day. How would you describe it to someone outside the sector without using the term itself?",
      "Thomas asks whether leaders who say they are comfortable with change are really just familiar with running change processes. Where are you comfortable with inherited uncertainty, and where does internal ambiguity make you uneasy?",
      "In Thomas's exercise, everyone assumed someone else was pushing the pole up, and every instruction pointed the wrong way. Where is the daily noise in your organisation pulling against the direction you say you want to go?",
      "When there is no risk-free choice, how do you act? Kim's favourite answer was to pick the side that is best for humanity. Think of a decision in front of you now. What would that answer ask of you?"
    ],
    body: `<p>This one had no guest. Kim Kucinskas, Thomas Jepson-Lay, and Ali Al Mokdad sat down to freestyle, and Thomas opened with a question for Kim: why was it taking her so long to make sense of the conference season? Her answer was three conferences in two weeks, the UNGA side events in New York, the WINGS Forum in Montreal, and two days at the InterAction Annual Conference in Washington, D.C., and a book of notes she expected to turn around on the Monday. Three weeks later it was still settling. What follows is our reading of where that took the three of us.</p>

<h2>Same Words in Every Room</h2>

<p>Kim's first headline was the vocabulary. Trust, solidarity, collaboration, humility: the same words across all three events, used in different ways. She admitted to feeling angsty and grumpy about it at first, because the sector has been using these words for decades, and without action behind them they become, in her phrase, kind of words. Then a line from the opening of the WINGS Forum, whose theme was act, gave her a frame for it.</p>

<blockquote>You can take action and do something, or you can be an actor in a performance.</blockquote>

<p>That is the question the episode keeps returning to. When we say these words, are we walking the talk, or performing a part we think we are supposed to play? Kim was careful to call it a spectrum rather than all or nothing, with a lot of good intent in the middle that does not always lead to action. Where she has run out of patience is the performance. And she located the difference in small decisions rather than big gestures: how do I trust by being trustworthy, how do I collaborate elbows down instead of talking about the importance of collaboration. Those, she said, add up.</p>

<p>She also described three different angles on the same words. At UNGA the conversation was still diagnosing how institutions built 80 years ago are holding up. At WINGS, philanthropy was in a reform-or-die mood. At InterAction, among mainly US-based INGOs, it was still largely protect mode. Her point was that each room tends to think its reality is the reality, and that the sector needs a more coherent way of talking about itself even where people disagree on tactics.</p>

<h2>Words That Do Not Translate</h2>

<p>Ali had the same experience in Brussels the month before: the same messages, the same talking points, the same words, including from donors. He added a test of his own. When he works in another language, much of this vocabulary does not carry over; the words sound vague and cloudy, sometimes naive, and he finds he has to describe what they would look like in practice before they mean anything.</p>

<blockquote>No, it's even like when you want to just talk about them in different language, they just don't have a meaning.</blockquote>

<p>Thomas, who described himself as only an English speaker after years in rooms where he did not understand the language being spoken, noted that the terminology of the multilateral sector arrives in English anyway: a whole paragraph in another language can still carry terms like the cluster system. For him it shows how Westernised the system is. Read together, the two points make a useful check for any of these words: if a term only works in the language it was coined in, it may be describing a posture rather than a practice.</p>

<h2>A Shift in the Language</h2>

<p>Thomas pushed on whether anything was actually different this year, since the same reflections could carry almost any date. Kim's honest answer started with her notebook: flipping through it, she found pages she took to be from this event that were dated nine months earlier. She also offered a caveat we think is worth keeping. There is no such thing as a trend, only the signals you are listening for, and the sessions she attended and the notes she took reflect her own perspective.</p>

<p>With that caveat, she did hear a difference in posture. Philanthropy, in her account, was asking whether to get rid of the grant system or one-year grants altogether, and locally led development and shift the power were no longer being argued for at WINGS because they were already assumed. And she heard the language moving: solidarity, humanity, and collaboration, rather than the technical vocabulary of efficiency, effectiveness, and risk. Underneath it, she said, is a set of values the sector assumed 80 years ago and has not kept refreshing.</p>

<blockquote>But if you don't really defend this kind of humanistic set of values as a spine to everything you do, then the alternative is someone else is going to replace it with a different set of values.</blockquote>

<p>Thomas called that move, from managerialist language of measurement and cost to relational and values-based language, an important pivot he had not heard called out before. Kim added the counterweight: in other rooms the language was still country first, and not only in America.</p>

<h2>An NGO Class, and Everything Outside the Sector</h2>

<p>Ali then offered three thoughts, which he framed as thinking aloud rather than conclusions. The first was a question about whether the sector has created, at country level, a class of its own: well paid, a little elite, with its own coffee shops, its own places, and its own language, living in the abstract in a way that does not match the communities around it. He raised it from what he saw in the countries where he has worked. The second was the vocabulary again.</p>

<blockquote>So are we just getting very good at adapting terminology, but not behaviour and practice?</blockquote>

<p>Each period brings a new set of terms, he said, sometimes recycled ones, and at least for funding that has worked before. The third came from a survey that asked what was happening outside the sector. His answer was everything: the economy, debt and credit, geopolitics, climate, innovation. The sector is part of a larger ecosystem, not its centre. And much of the funding for international aid and development is taxpayers' money, which follows decisions people made when they voted. Changing the language after each cut, in his view, is not the same as being proactive. Thomas recommended the book Dull Disasters, co-written by the former DFID economist Stefan Dercon, which in his reading makes the same point: aid finance follows votes and how the public perceives the cause.</p>

<h2>Warm Connections, and Nothing Done With Them</h2>

<p>Thomas brought the conversation home to Somerset, where he had spent the day before in two conversations about community resilience. Everyone agreed on the problem: economically deprived areas that need an uplift. Everyone was well connected: education, health, emergency services, the council, faith groups, local business, all warmly in touch. And nothing was coming of it beyond nice chats.</p>

<blockquote>…you need the connectivity in the relational element but you also then need the action to go along with that.</blockquote>

<p>Kim's reply was that collaboration is a discipline and a skill set, not just an aspiration and a hope, and that it needs to be recognised, resourced, and built. She also brought back two things from the conferences: the growing role of middle actors, from middle states to companies and high net worth individuals, and the number of people who named tax reform as the single change that would matter most. And she connected it to where our previous episode ended, with Thomas and Kim disagreeing about whether the problem is structural or psychological. Real change costs something, she said, and saying the right things is easier than letting it cost you.</p>

<h2>Comfortable With Change, or Familiar With It?</h2>

<p>Thomas answered with a phrase about taking pleasure in our own displeasure: we are more comfortable bemoaning what we know does not work than moving into a place of unknown discomfort. Then he turned it on leaders.</p>

<blockquote>Are you actually comfortable with change or are you just familiar with running change processes? Because those are two very different things.</blockquote>

<p>Ali's view from two to three years of transformation work was that it is a mix. Sometimes knowledge and organisational history are the barrier. Sometimes we forget that organisations are people with their own worries and rhythms. Sometimes the structure itself, field, country, region, headquarters, working groups, task forces, makes a decision almost impossible, and consultation turns into a loop that never produces one. His sharpest example was a simple workflow he had designed, and the comments that came back defending roles rather than improving the flow.</p>

<p>Thomas had a more hopeful signal. Three organisations he is working with, unconnected to each other, have each told him that their current leadership dynamic is not working. He also shared a framing he had heard and found articulate: organisations are comfortable with inherited uncertainty, the context and the environment, and hugely uncomfortable with internal ambiguity, in structure, strategy, trust, culture, and the contradictions between the language of leadership and its actions. That, he said, is where the friction comes from.</p>

<h2>When No Choice Is Risk-Free</h2>

<p>Kim then contradicted her own position from the last episode, and said so. Systems are made of people, she agreed, and social change has to come through individual transformation first, which takes a long time. She described a question Nana from WACSI put to a panel, and a session at InterAction on crucible moments, the decisions that forge you through hardship.</p>

<blockquote>When there is no risk-free choice, how do you act?</blockquote>

<p>Her favourite answer from that week was to pick the side that is best for humanity. Ali added the view from the other side of the funding relationship. In his meetings with donors in Brussels, he found them restructuring, shifting focus, and carrying their own organisational and personal shocks. He felt he was doing emotional support before any conversation, and asked the sector to remember that there are people on the other side too.</p>

<h2>The Pole Goes Up</h2>

<p>Thomas then described an exercise from a two-day workshop on collaboration. People line up facing each other with their fingers out, a pole is laid across their fingers, and the task is to lower it to the floor while everyone keeps contact the whole time. Every time, the pole goes up. Everyone assumes someone else is pushing it, because they are not. And every instruction, keep your finger on the pole, keep your finger on it, points up while the task points down. He asked how much of our daily noise works against the direction we say we want to go.</p>

<p>The group did get it down eventually, he said, by attuning: defaulting to one calm voice, moving with one person's breathing, noticing what worked, until the progress fed itself. Kim recognised the sector's vocabulary in it, collective sense making and an abundance mindset, and here was what they look like in practice. Thomas added his ecosystem picture, a single person surrounded by family, neighbours, community, faith groups, diaspora, the private sector, government, and somewhere in there the aid sector, which tends to assume it is all of it. When Kim wondered how attunement could scale globally, and offered humanity as the common denominator, Thomas added this.</p>

<blockquote>It's not the rollout of big, it's the culmination of small.</blockquote>

<h2>Money and Moral Purpose</h2>

<p>Thomas did not want the episode to end on a simple moral, and he spoke directly to boards and executives. The need for financial stability is real, and so is the pressure to grow and compete for money. The biggest leadership challenge, in his words, is keeping the balance, and with a million surplus, whatever you decide, you will be criticised for it. Kim's response was that when values compete, you either make a transparent decision and feel okay about it, or you find the balance. Thomas added that there is no off-the-shelf answer and precedent is increasingly irrelevant: the leaders thriving now are the ones stepping out of known displeasures into unknown discomforts. Ali was candid that inside the machine he is driven by the same numbers, and that conversations like this one are what let him step back and balance them. Kim credited Thomas with the discernment and the pause, and Thomas noted that we do not budget for time.</p>

<h2>Where We Left It</h2>

<p>Kim left with more clarity, and with a mix of same old, same old and a little optimism. Ali left with a reminder that systems and institutions are people, and that those on the other side are struggling too. Thomas left with the two meanings of act, the performance and the progress. Kim had the last word.</p>

<blockquote>Am I acting or am I acting?</blockquote>

<p>A note on these notes, because this page promises honesty about how it is made. This essay is our reading of the conversation, drafted from the episode transcript. The quoted passages are as spoken on camera. Everything else is interpretation, and that interpretation is ours. The episode itself is the place to hear it in full.</p>`
  },
  {
    epId: 'QYzV7tKraLI',
    epN: 11,
    slug: 'the-joy-of-not-controlling',
    title: 'The Joy of Not Controlling: What a 900-Year-Old Federation Knows About Localisation',
    excerpt: 'Notes from our conversation with Susan le Jeune d\'Allegeershecque, Secretary General of St John International. A federation of independent charities in 44 countries and territories never had to localise, because it was built that way, and she was candid about what holding it together by cooperation rather than coercion actually costs.',
    readTime: '11 min',
    reflections: [
      "St John never had to localise because it was built locally led. If you drew your organisation's structure as it actually operates, not as the org chart says, where does control really sit, and what would have to be true for it to sit somewhere else?",
      "Susan describes oversight in a loose federation as exercised mainly by cooperation, not coercion. Which of your controls work only because people cooperate with them, and what are you doing to keep that cooperation earned?",
      "All but three of the smaller establishments welcomed a relationship agreement, because they wanted the relationship defined. Where in your partnerships is the absence of a defined relationship being mistaken for respect?",
      "Kim asks how you get through it if you cannot find the joy. When did you last name, out loud and in a work setting, what is going well? What stopped you the other times?",
      "Ali says the electric light did not come from continuous improvement of the candles. Name the one thing in your work you keep improving that might need to be reimagined instead, and one thing from the sector's past worth bringing back."
    ],
    body: `<p>St John is the organisation many people know as their local St John ambulance at sporting and community events, and very few know as a global federation. Susan le Jeune d'Allegeershecque is Secretary General of St John International, the small office in London that sits at the centre of that federation, and she joined Kim Kucinskas, Thomas Jepson-Lay, and Ali Al Mokdad after more than thirty years in the diplomatic service and five in this job. The conversation was about localisation, but it arrived from an unusual direction: an organisation that never had to localise because it was locally led from the start. Then she left, the microphones stayed on, and the three of us argued about whether the sector's problem is psychological or structural. Both halves are in the episode.</p>

<h2>Locally Led by Design</h2>

<p>By Susan's account, St John began more than 900 years ago providing medical care to pilgrims in the Holy Land, was disbanded in England under the Reformation, and was restarted in the Victorian era, providing the first ambulances to the victims of industrial accidents in mines, railways, mills and factories. Today it is present in 44 countries and territories, most of them in the Commonwealth, and it is both a charity and an order of chivalry. Its work is first aid and pre-hospital care, the training that lets others provide it, and community healthcare adapted to each country. Volunteers do most of the delivering, nearly 200,000 of them by her count, drawn from the communities they serve.</p>

<p>Asked what localisation means for St John, she gave the answer the rest of the sector has spent a decade working towards: it did not have to localise, because it is a federation of independent charities, each locally led and locally focused, with oversight from a board in London. Nobody in London tells the people in Malawi or the Solomon Islands what they need. That is the advantage, and she was equally clear about the cost.</p>

<blockquote>In a loose federation, your control and your oversight has to be exercised mainly by cooperation, not coercion.</blockquote>

<p>Safeguarding matters in an organisation full of young volunteers. Quality matters when the service is medical care. The tension between the benefits of a loose federation and the need for real oversight is, in her words, what her team grapples with on a daily basis. The rest of the conversation was about how they do it.</p>

<h2>What the Centre Is For</h2>

<p>The design she described is deliberately split. In the late 1990s, by her telling, a deliberate decision was made in England to let go of control, and a very small international office was set up, around fifteen people today. Since then, three informal regions, the Americas, Europe with the Middle East and Africa, and Asia Pacific, have each had a senior leader take on the job of bringing establishments together. The regions are not there to police or wave a big stick. They encourage development, foster improvement, and connect St John in New Zealand with St John in Fiji, so that good practice moves between establishments without going through the centre. The harder-edged work, standards, governance, and enforcement when it is needed, comes from her office in London. As she put it, it means her team does not get to do the nice stuff quite as often, and that is fine.</p>

<p>The centre also builds tools. A resource hub now makes the federation's best practice available to every establishment. London is fundraising seriously for the first time, not as a handout but against sustainable plans, and a new small grant fund gives establishments a yes or no within two weeks, decided by a panel of practitioners drawn from across the federation rather than by anyone in her office. Ali's question was how a centre supports and amplifies local solutions without getting in their way, and her answer was to define very clearly who does what, and then to stay on your own side of the line.</p>

<h2>The Joy Question</h2>

<p>Thomas asked for something that is in short supply in these conversations. Most of the sector approaches decentralisation with dread, fear, and trepidation about letting go of control. What, he asked, is the joy of leading a global entity that is so decentralised? She answered that part first.</p>

<blockquote>It is one of the joys of this organisation that we don't control, we don't try to control, and we allow others to flourish.</blockquote>

<p>The image she reached for was children leaving home for university and starting their own lives. It was not always like that; the central priory in England once ran the world from London. The letting go was a decision, and its unfinished business was the relationship with the smaller establishments, most of them in the global South, where there was no governance framework at all: they could not see the benefit of the centre, and the centre had no levers to support them. Over the last eighteen months, by her account, a relationship agreement has been written and put in place with the smaller establishments. She called the result a huge surprise: instead of the resistance and the post-colonial reading of London crawling all over them that she had thought possible, all but three welcomed it, because they wanted the relationship defined: what they could expect from the centre, what was expected of them, and where the support would come from. The agreement also says what happens when values, standards, or financial transparency are not honoured, which she called the part that gives reputation and trust their meaning.</p>

<blockquote>If your ego is not massive, then actually one of the most satisfying things you can do is to see the people that work with you flourish and sometimes overtake you.</blockquote>

<p>Her examples of shared learning were concrete. A mother and baby programme now running in six African countries, Ghana the newest, has reached over a million women, men and children in ten years, and its methodology is being transferred to community first-aid training in the Caribbean. The fundraising is not one-directional either: colleagues in Western Australia need money for programmes with remote Indigenous communities that their own charitable income cannot cover. The point she kept returning to was that it is not London deciding what is needed.</p>

<h2>Not Everyone Comes Along</h2>

<p>Kim named the elephant: not everyone stays for the journey, and the person who was right for the organisation five years ago may not be right for where it is going. Her own shorthand for it is three questions about each colleague: do they get it, do they want it, can they do it. Ali's answer was that you do not always need to bring everyone on board, that progress does not mean everyone shares the same idea, and that the sector is fluent in the language of localisation, digitalisation, and collaboration while still following donor strategies in practice.</p>

<p>Susan's answer was the most candid stretch of the conversation. None of the transformation, by her account, would have happened without the organisation's most senior leader outside the Royal Family, an Australian from the private health sector who came in clear that things needed to change. Leadership in the establishments has changed, and so has who gets shortlisted; a global leadership development programme now brings younger and far more diverse people from across the federation to London and tells them they are empowered to challenge what they see at home. Her own team has had significant turnover. And the difficult cases are real: a fraud dealt with by not so gentle persuasion, legal routes to close an organisation whose leadership no longer serves its charitable objects, and the feeling in her office of always being the bad guys. She would much rather be helping people flourish, she said, but somebody has to do it.</p>

<blockquote>If we're serious about being a values driven organisation, which we are, then that has to mean something. It's not just a post-it note stuck on the wall.</blockquote>

<h2>What Leaders of Tomorrow Need</h2>

<p>Kim asked the three of them to draw the scattered threads together. Susan's list was courage, to take the tough decisions; curiosity, which for her means talking to the woman visiting villages in Malawi and the person training community health workers in the Caribbean, not only to the senior people; and communication, because the best vision in the world goes nowhere if the organisation cannot see how it relates to them. Thomas added creativity and discernment, the discipline of staying with the trouble instead of rushing to fix, and he put the relational piece at the centre of it.</p>

<blockquote>It's about that emotional intelligence to be relational with people and have that human-to-human connection with individuals because that's where trust is built.</blockquote>

<p>Ali, who admitted to an unpublished book of twenty-five chapters on the question, condensed it to two ideas. The first came from a friend.</p>

<blockquote>The electric light didn't come from continuous improvement of the candles.</blockquote>

<p>Sometimes leadership is not optimising what exists but pausing, being curious and courageous, and reimagining how something works. The second was that hope and history rhyme: there is hope in history, and emerging leaders should step back into the record of past interventions and designs and bring what worked into the present. Ali tied the pairing to St John, the hope being that it can save more lives, and Susan took the history: 900 years of treating whoever comes to the door in the same way, which she said young volunteers find exactly as attractive as the purpose.</p>

<h2>Values Are Expensive</h2>

<p>Kim connected Ali's reimagining to her own language of small-t and big-T transformation: the incremental changes in how you operate and who is at the table, and the questions about whether you should even be here, which a leader has to hold at the same time. Susan turned it towards the questions St John is grappling with now, in what she called a big, wide, crazy, scary world: staying apolitical so that first aid can be given to protesters and security forces alike, and drawing lines on whose money to take. Thomas raised the finding from corporate surveys that values are expensive to live when money gets tight, and asked how that lands in the charitable space. Her answer was a fictional country whose government offers St John access to one ethnic minority but not another. She was clear what she thinks the answer should be, and clear that the board has to have the conversation before it arrives, revisit it, and resist the quick fix.</p>

<h2>The Hot Debrief</h2>

<p>After Susan left, Kim's first observation was how much transfers from an organisation outside the multilateral system into it, and that in some ways St John's conditions are easier, otherwise everyone would have done it by now. Thomas disagreed with the conclusion: he thinks the sector is held back by a psychological step it cannot bring itself to take, not by missing knowledge. Ali agreed that fear does a lot of the work, and added two more: proceduralism, organisations so focused on the process that they lose the outcome, and an imagination gap, INGOs that cannot picture what the alternative looks like in practice and keep rebranding what has already been tried. Kim pushed back on behalf of the CEO with three hundred people on payroll: the funding constraints and the system are structural too, and nobody is starting from a blank page. Thomas reached for heritage: the founders of Save the Children gave their first ten thousand pounds to a local organisation, so localisation is where that organisation began, not a departure from it. Kim proposed it as the next hosts-only episode, and Thomas agreed.</p>

<blockquote>But gosh, how do you get through it if you can't find the joy?</blockquote>

<p>Kim's question is the one we would ask you to carry out of this episode. Ali confessed to unfollowing some NGOs whose language divides more than it builds, to keep some room for what excites and motivates. Thomas said the joy never features in the discourse of change, which is always about the angst of it. And Susan, who said she had found plenty of joy in an afternoon of talking about the hard parts, said that Ali's framing of her work as humanitarian diplomacy in action brings the two halves of her life together.</p>

<p>A note on these notes, because this page promises honesty about how it is made. This essay is our reading of the conversation, drafted from the episode transcript. The quoted passages are as spoken on camera. Everything else is interpretation, and that interpretation is ours. The episode itself, including the Hot Debrief, is the place to hear it in full.</p>`
  },
  {
    epId: 'zr4ZHoHXXrg',
    epN: 10,
    slug: 'practising-the-future',
    seoDescription: 'Notes from our conversation with Vanessa Self: three INGOs decided to stop theorising about the future of the sector and practise it instead.',
    title: 'Practising the Future: Inside the Impact Alliance',
    excerpt: 'Notes from our conversation with Vanessa Self, Project Director of the Impact Alliance. Three INGOs decided to stop theorising about the future of the sector and practise it instead, and she was honest about how much harder that is than the slogans suggest.',
    readTime: '8 min',
    reflections: [
      "Vanessa describes a funding shock that became a space for what could be possible. Look at the hardest constraint your organisation faces right now. Is anyone using it as a licence to redesign, or only as a reason to cut?",
      "The Alliance found its three workstreams by testing a list of 81 possibilities against reality. What is your organisation's version of the 81, and what would it take to be as honest about which three survive contact?",
      "Ali distinguishes efficiency from transformation: saving time and cost is achievable, changing the ecosystem is the harder question. Of the change efforts you are part of, which are genuinely the second, and which are the first wearing the second's language?",
      "The partnership mapping revealed the three organisations share only around 2% of their partners. If you ran the same exercise with your closest peers, what do you expect it would show, and what would you do with the answer?",
      "Kim argues it is not any single actor's job to fix the sector, but everyone's job within their sphere of control. Name the one thing inside your own sphere of control that you have been waiting for someone else to move first on."
    ],
    body: `<p>The Impact Alliance is the collaboration between CARE, Mercy Corps, and Save the Children, and this episode is the first time we have had it in the room. Vanessa Self is its Project Director, after fifteen years at Save the Children and earlier food security work with CARE in the Sahel, and she joined Kim Kucinskas, Thomas Jepson-Lay, and Ali Al Mokdad for a conversation that was less a pitch than an honest progress report. Then she left, the microphones stayed on, and the three of us said what we actually thought. Both halves are in the episode, and both are worth your time.</p>

<h2>A Space for What Could Be</h2>

<p>The origin story matters because of when it happened. By Vanessa's telling, the three CEOs, Michelle Nunn of CARE, Tjada D'Oyen McKenna of Mercy Corps, and Janti Soeripto of Save the Children, came together in what she has come to understand as a moment of solidarity, in the middle of the funding shock that hit the heart of their organisations. This was not an external crisis their teams were responding to on behalf of others. Colleagues were managing it and internalising it themselves, and asking people in the middle of that to collaborate is, in her words, a challenging one. What was created out of it is the part that stayed with us.</p>

<blockquote>This became a space where we talked about what could be possible, where we were creative and ambitious.</blockquote>

<p>While most of the sector's conversations were about what to stop, what to cut back, what to no longer do, this one became a space for what could be. She was equally honest about how the idea probably first landed with stressed, anxious, grieving staff: like a lead balloon. And when Ali shared the news in his own circles, the question that kept coming back was, is this a merger? Vanessa's answer, for the record, is no. Each organisation retains its own strategy, its own identity, its own history and values.</p>

<h2>Practising, Not Theorising</h2>

<p>Vanessa opened her account with what she called a generous helping of humility and self-awareness, and it set the register for the whole conversation. She is not claiming the Alliance has it sorted. Collaboration is slower, harder, and less intuitive than working alone, particularly for overstretched teams, and there is internal resistance to explain, not deny.</p>

<blockquote>We are practising our way into what the future will look like.</blockquote>

<p>That line is the episode in one sentence. The whole sector is talking about the future of INGOs. Instead of theorising it, three CEOs decided to just do it, to give it a go, with trial and error in the open and a promise to be transparent about what they learn. Whatever you think of the Alliance's chances, that is a different posture from another strategy paper.</p>

<h2>From 81 Possibilities to Three Workstreams</h2>

<p>The discipline behind the ambition is a list. By Vanessa's account, the Alliance began with 81 possible things it could do together and tested them down to the three that showed real promise. Collaborative procurement is the first: procurement is the sector's largest spend on third parties, and she puts the potential savings at around ten million dollars over the coming year on the spend categories piloted so far, with Plan International also part of that workstream. The second is a community insights engine, which she describes as accountability, but not as you know it: instead of asking communities how a project is doing, it asks how they are doing, and it is being built primarily as something useful to local organisations. The third is scale works, which takes interventions that already have an evidence base but have never been taken to scale, such as anticipatory cash before a crisis, and supports governments to scale them. A lighter piece of work on partner due diligence produced the number that surprised us most: the three organisations share only around 2% of their partners, which punctures the assumption that the big INGOs are all working with the same people.</p>

<p>Thomas told a story from his Save the Children years that makes the procurement case better than any slide. After a multi-million pound emergency award, the largest his own organisation had ever handled, they went to the manufacturers of therapeutic food and were told to wait, because UNICEF and WFP were in the queue with orders that added zeros to theirs. What was for them a phenomenally large procurement was small fry in the pipeline. Buying together is not a technicality. It is the difference between being a customer suppliers wait for and one who waits.</p>

<h2>Efficiency Is Not Transformation</h2>

<p>Ali's reflection gave the episode its sharpest distinction, and it is the one we would ask you to carry out of it.</p>

<blockquote>We have to distinguish between efficiency and transformation.</blockquote>

<p>Saving time and cost through shared processes, tools, and structures is achievable, and worth doing. The harder question is transformation: not of one organisation but of the ecosystem, at country level, regional level, and headquarters level. If the Alliance banks its efficiency wins and stops, it will have been a good procurement project. The bigger question is whether it can start a wave that moves the wider system. Vanessa's answer was direct: the Alliance does not see it as sequential, efficiency first and change later. Localisation, she argued, is at the heart of each workstream, with community insights being built primarily as something useful to local organisations rather than as an input to the three INGOs' own programming.</p>

<p>Ali also pointed at something the Alliance did not have to invent: the spirit of it already lives at country level. Country directors and programme coordinators already collaborate on procurement, advocacy, access negotiations, and partner information, informally and often in a WhatsApp group. His hope is that the Alliance finds those practical, field-level solutions that already exist and scales them, rather than designing collaboration from the top down. Kim's version of the same instinct came from her systems work: what she called small-t transformation, because collaborating in a system that is designed for fragmentation is radical, and the lessons the Alliance is learning in real time about leadership, culture, and feedback loops are exactly the ones the wider sector needs.</p>

<h2>A Canary in the Coal Mine</h2>

<p>Thomas placed the Alliance in its wider moment. Each of the three organisations keeps its own identity, but each of those identities is currently being questioned and revised, in very practical conversations about who these organisations are in five, ten, twenty years. Which makes the Alliance a test of something bigger than itself.</p>

<blockquote>This alliance is a bit of a canary in the coal mine type initiative, almost, in terms of how organisations are willing to change.</blockquote>

<p>Not a test of whether a plan gets executed, but of how willing organisations really are to change: to reach outside themselves, to be influenced by others, to give up some control. If the spirit of the Alliance survives and starts to permeate other parts of organisational thinking, he argued, it will be a phenomenal success. If it gets hard and quietly shrinks back to a procurement arrangement, that will tell the sector something too.</p>

<h2>The Message to Funders</h2>

<p>Asked what would help, Vanessa was blunt in the way this show tries to reward.</p>

<blockquote>Funders need to support this kind of collaboration. They haven't in the past. Funding actively disincentivises it.</blockquote>

<p>The Alliance stood itself up on seed funding from largely non-traditional sources: individuals, trusts, foundations, and corporates, plus services offered at low or no cost by people who want to see what the sector can do next. The mainstream funding architecture, by her account, still rewards organisations for competing. The Alliance will be at UNGA with its own side event, holding dialogues as a collective, which is itself a small piece of evidence that the posture is changing.</p>

<h2>The Hot Debrief</h2>

<p>Then Vanessa left, and we kept recording. Thomas described himself as equally excited and frustrated: excited by the intentionality and spirit behind the Alliance, frustrated that nothing in the conversation suggested the INGOs are going to start looking outside the traditional environments they have always occupied. Ali added the fatigue the sector carries: we have seen this movie so many times already. Kim reached for panarchy, one of her favourite systems frameworks, with its feedback loops between individuals, organisations, ecosystem, and sector: the CEOs have made the commitment, and the question is whether the loops that connect their commitment to the doers, and the doers back to the system, actually get built. Ali also named the questions there was no time to ask, about governance, processes, and the honest differences between three organisations whose mandates are not the same. And Kim closed on the line that reframes the whole thing.</p>

<blockquote>It isn't any individual actor or organisation's job to fix the sector. It's everyone's job to do within their sphere of control.</blockquote>

<p>So we wish the Alliance well, and we meant it. We also agreed to come back to it, Ali proposing an adult conversation in a couple of months, Thomas suggesting one side of the year-end break, and to invite Vanessa back to say out loud whether the practising has become the future or another pilot. That is the deal this show tries to keep: optimism, with a follow-up date.</p>

<p>A note on these notes, because this page promises honesty about how it is made. This essay is our reading of the conversation, drafted from the episode transcript. The quoted passages are as spoken on camera. Everything else is interpretation, and that interpretation is ours. The episode itself, including the Hot Debrief, is the place to hear it in full.</p>`
  },
  {
    epId: 'KPgZ2FhQpb4',
    epN: 9,
    slug: 'what-do-you-tell-the-next-generation',
    title: 'Purpose and Task: What Do You Tell the Next Generation?',
    excerpt: 'Hosts-only. The question all three keep getting asked, from students, emerging leaders, and colleagues who lost their jobs. What survives when the old pathway breaks, when AI takes the task, and when the sector cannot agree what it stands for?',
    readTime: '8 min',
    reflections: [
      "Look at one entry-level role you influence. If AI can now do its tasks, what is the purpose that role still exists to build, and are you protecting that purpose or quietly cutting it along with the tasks?",
      "Separate motivation from identity in your own case. What values first drew you to this work, and how much of what you now call your identity is really the job title, the organisation, and the architecture around it? Which part would survive if the vehicle disappeared tomorrow?",
      "Find the place in your team where someone junior needs to make a real decision, and be allowed to get it wrong, to build judgement. Is that still happening, or has efficiency quietly removed the room to practise?",
      "Name one private truth you hold in the corridor but would not say in the public session. What would it cost you to close the gap between the two by even one sentence?",
      "Think of the most junior person in your last big meeting. Were they there to take notes, or to build judgement, and which did your own behaviour actually invite? What would you change in the next one?"
    ],
    body: `<p>Three people who have spent their careers in this sector keep getting the same question, from three different directions. Students who have just spent thousands on a degree. Emerging leaders who signed up for one kind of impact and are no longer sure it exists. Colleagues who came home from country operations, or lost the assignment, and are working out what a normal life is supposed to feel like. Underneath all of them sits the same question. What do you tell someone about a career in humanitarian and development work now that the old way in has broken?</p>

<p>This episode is the three of us sitting with that question without pretending to have a clean answer. Kim Kucinskas put the honest frame on it early. Getting into this work never had a clear trajectory, but the old pathways are broken now, and even people with established careers are struggling. To say anything useful to a newcomer, you have to make a bet about where the sector is going. So we made a few.</p>

<h2>Motivation Is Not Identity</h2>

<p>The first bet is that people have been confusing two things that were never the same. Kim named it as motivation versus identity. Most of us say I work in this, and this is who I am, and when the job goes, the identity goes with it. The people struggling most right now, the ones who came back from the field and the ones who were made redundant, are wrestling with identity in both directions.</p>

<p>Thomas Jepson-Lay pushed it further with a story about a colleague, Gareth Owen, being interviewed after a response. He introduces himself as having been a humanitarian for the last twenty years, and the reporter asks, what were you before, a bastard? The joke lands because it exposes the trick. The identity gets so wrapped up in the job title and the architecture around it that it strips out the thing underneath. Thomas put the challenge plainly.</p>

<blockquote>Isn't identity associated with the values you enact, and the job is just the vehicle for exercising that identity?</blockquote>

<p>If that is true, the honest advice to a newcomer is not here is how you get the job. It is go back to first principles: what impact do you actually want, and what values are you trying to enact? The demand for people who want to exercise humanity is not going away. It is going to increase. The jobs will still exist. They will just look different, sit in different places, and be more competitive. The scaffolding moved. The reason to do the work did not.</p>

<h2>Purpose and Task</h2>

<p>The second bet is the sharpest idea in the episode, and it is where AI comes in. Ali Al Mokdad told a small story that stayed with all three of us. He was assigned an assistant on a project, started collaborating, and then realised he preferred not having one. A friend had reached the same conclusion independently. The reason was uncomfortable. The effort it takes to orient, train, engage, coordinate and supervise an assistant is now greater than the effort it takes to prompt an AI agent to do the same tasks, faster.</p>

<p>That could be read as a case for cutting entry-level roles. Ali argued the opposite, and the distinction is the one to hold onto.</p>

<blockquote>We need to distinguish between purpose and task.</blockquote>

<p>The task, taking the minutes, drafting the email, setting up the calendar invite, following up, is changing, and he is in favour of it changing. The purpose, overseeing the flow of a project cycle, learning while engaging with different people, building judgement about how an organisation actually works, should remain and be built on further. The role should not disappear. The reason the role exists should get stronger. The busywork that used to fill it can go.</p>

<p>Kim Kucinskas put the hard question to that optimism. The old logic said the value of an intern taking notes was being in the room, absorbing the culture and the language, getting inducted into the work just by being present. If AI takes the note-taking, was that presence ever really valuable, or was it a story we told ourselves? And even if the seat survives, are they just being taught the same power structures everyone says need to change? The answer the three of us landed on was not to remove the seat. It was to change what the person in it spends their time on. Keep them in the room. Point their hours at judgement, not administration.</p>

<h2>The Pipeline Problem</h2>

<p>Underneath the optimism sits a real risk, and Kim named it most clearly. If the lower-level work is handed to AI for the sake of efficiency, where does a young workforce get the hard-won judgement that a manager or a leader actually needs? If they never get to exercise judgement and make mistakes, what happens to the pipeline five, ten, fifteen years out?</p>

<p>Thomas Jepson-Lay called the danger by its name: short-termism. The leaders who get this right will make a decision that looks less efficient today, investing in people, and more effective later, because those people will have gone through the slower, harder journey that builds judgement. The glass-half-full version is that this happens partly by accident, because leaders are not ready to hand full control to AI and keep people around out of caution. Either way, the honest part remains. There will be fewer formal jobs, and a smaller structured architecture, than the sector used to offer. Pretending otherwise does the next generation no favours.</p>

<h2>Private Truths and Public Lies</h2>

<p>Then the conversation turned, and it got more personal than we usually get. Ali said something he does not often say in public. He is worried the sector is fracturing into movements that no longer sit under the same idea of humanity, some drifting in directions he cannot quite name, some tearing at each other in public while the whole sector gets branded as one thing from the outside. He gets pressure to use his platform for specific positions he does not always agree with, and he has made a deliberate choice to stay measured, because the role he tries to play depends on it.</p>

<p>He calls that role humanitarian diplomacy. Some people keep the door open, some are fine closing it. Keeping it open means engaging with people who are not fans of the sector, and with armed groups and de facto authorities, on questions like access and participation, even without full agreement on principles, because someone has to. You cannot build a bridge while going in on full attack. And he named the quieter cost of the sector's caution directly.</p>

<blockquote>There are private truths and public lies.</blockquote>

<p>The corridor conversations at headquarters and country level, on localisation, on effectiveness, on what is really working, are often not the ones held in public. Kim Kucinskas offered the constructive version. We do not all have to agree in order to coordinate and reinforce each other. You can disagree on the how and still hold the same underlying belief that civil society is a public good. What undermines everyone is tripping over each other in the same rooms, contradicting each other, and calling it principle.</p>

<h2>The Truck That Beat Us to It</h2>

<p>Thomas told the story that made the point impossible to dodge. Mozambique, 2019, after Cyclone Idai. His team got into a flooded settlement and did what the sector does. They walked around, talked to community leaders, gathered an understanding of the needs, waited for permission, waited to raise the money for helicopters. While they were doing that, a truck arrived. By the time they had finished their conversations, the people from the truck had set up a health facility, started treating patients, put a drone in the air and had a comms team filming. On the side of the truck it said China Aid.</p>

<p>Thomas was careful, and so are we. He cannot speak to the motivations, and this is not a verdict on any government. His point was about us. If the outcome is saving lives, and the standard of the response is good, where does the sector get to hold a moral high ground that says you cannot be in the club? He named the alternative for what it is.</p>

<blockquote>The guise of familiarity gets put forward as certainty, and that's just managed decline.</blockquote>

<h2>The Advantage of Not Having to Unlearn</h2>

<p>The episode ends somewhere hopeful, which surprised us given where it travelled. Thomas ran the same leadership programme for two groups in parallel, one of chief executives, one of emerging leaders. He rewrote the manual for the younger cohort and showed the new introduction to his wife, a senior leader at a large international NGO. She read it and said she was jealous. The emerging leaders, she said, do not need to unlearn anything. They get to learn it straight off the bat.</p>

<p>That is the advantage. The leaders currently at the top built their identity around an environment that no longer exists. The people coming in do not carry that weight. What they need is not a five-point plan. Kim said it best.</p>

<blockquote>I'd much rather someone who asks a good question, or admits they don't know what they're doing, than someone who arrives with a five-point plan.</blockquote>

<p>Which puts the responsibility back on the people already inside. The task is not to keep an intern in the room to learn the old language. It is to hold space for them to bring the new and uncomfortable ideas, and to be secure enough not to treat that as a threat. Ali put the generational frame on it. Maybe the emerging leaders are the ones who get to define what it even means to be a humanitarian now. The job of everyone already here is to clear the space for them to do it.</p>

<p>A note on these notes, because this page promises honesty about how it is made. This essay is our reading of the conversation, drafted from the episode transcript. The quoted passages are as spoken on camera. Everything else is interpretation, and the episode itself is the place to hear the three of us think it through in full.</p>`
  },
  {
    epId: 'm8wvagMeDQs',
    epN: 8,
    slug: 'risk-in-the-round',
    seoDescription: 'Notes from our conversation with Sabrina Segal: once risk is the effect of uncertainty on objectives, the tick-box register stops making sense.',
    title: 'Risk in the Round: From Compliance to Strategy, and the Generational Fight',
    excerpt: 'Notes from our conversation with Sabrina Segal, Director of The Risk Collaborative. Once risk is the effect of uncertainty on objectives, the tick-box register stops making sense, and the question becomes who carries the power.',
    readTime: '7 min',
    reflections: [
      "Pull up your organisation's risk register. Is it only a list of things that might go wrong, or does it also name the opportunities you would lose by playing it safe? What does the imbalance tell you about how the place actually thinks?",
      "On the episode, Sabrina points to the ISO 31000 definition: risk is the effect of uncertainty on objectives. Pick one objective your team is chasing right now. Did anyone do the risk thinking while you were setting it, or only afterwards, when the register was due?",
      "Where in your work does risk get transferred down to the partner with the least power to carry it, and called due diligence? If you named that out loud in the next meeting, what would happen?",
      "Find the fragile part of your organisation, the one everyone knows about but nobody writes down. Is it fragile because it has to be, or because no one has been willing to redesign it?",
      "Ali calls it the generational fight. Name one piece of outdated process or governance in your own work that you could actually retire this year, instead of waiting for permission to question it."
    ],
    body: `<p>Sabrina Segal told a story on this episode about being accused of being too strategic. A prospective client had decided, in so many words, that her approach to risk was a bit much for what they had in mind. She took it to LinkedIn at the time, the community helped her think it through, and she told it on the episode with a laugh. We keep coming back to that story because of what it accidentally photographs: a sector in which strategic is something a risk person can be accused of.</p>

<p>The default it photographs is risk as compliance. A list of bad things that might happen, scored with some impact-times-likelihood arithmetic, filed in a register the length of a small annex, dusted off once a quarter and handed to the trustees. Sabrina Segal is the Director of The Risk Collaborative, and the work she described on the episode runs almost exactly the other way.</p>

<h2>Six Words</h2>

<p>The definition she pointed to is not hers. It belongs to the International Organization for Standardization, ISO 31000, and it is six words long: <em>the effect of uncertainty on objectives</em>.</p>

<p>Read it slowly, because two things fall out of it that the compliance version hides. The first is that risk starts with an objective, not with a threat. You begin with what the organisation is actually trying to achieve, and you do the analysis outward from there. The second is that uncertainty cuts both ways. Threats on one side, opportunities on the other. A risk process that only ever asks staff what could go wrong is throwing away half of their judgement and half of the actual picture. That reading is ours, but it is hard to sit through the episode and come away with a different one.</p>

<h2>The Tick-Box and the Map</h2>

<p>The conversation kept circling the difference between a register and a map. The traditional register is linear. It lists, it scores, it files. The way Sabrina described her work with organisations, it lands closer to a systems map, though by her own telling she avoids the phrase systems thinking in the room, because it makes people freeze. Colours and a board instead, and start with the objective. What will prevent us from reaching it. What will accelerate it. Who needs to be in the conversation before it is set.</p>

<p>Ali Al Mokdad added a layer from the operational side. Risk means different things depending on where you sit. At field level it is access, safety, security. At country level it becomes compliance and positioning and how you treat your local partners. At headquarters it is enterprise risk, reputational risk, the flashing Excel sheet. Same word, different worlds. He also named the quieter truth: at country level you sometimes brand something as a risk precisely because that is the word that gets headquarters to pay attention. The register is not only a control. It is a political instrument.</p>

<h2>The Chain and the Rope</h2>

<p>Here is where the episode turned from interesting to important. The dominant way the sector handles risk is to transfer it. The highest-power, best-resourced player passes the risk down to the lowest-power, least-resourced one, and calls the paperwork due diligence. Picture delivery as a chain, and the weakest link is the one that breaks.</p>

<p>The image Sabrina set against that is a woven rope. Risk sharing instead of risk transfer. The funder's concerns woven toward the frontline, the frontline's concerns woven back toward the funder, and the risk carried by whoever is actually positioned to carry it rather than dumped on whoever has the least power to refuse it. She was just as plain about what she was not promising:</p>

<blockquote>Shift the power is a great slogan. I don't think it happens in reality. But balancing the power, that we can actually do.</blockquote>

<p>The structure she walked through is her three P framework: Project, Partner, Patron. Everyone agrees on the project objective. Reduce maternal and child mortality, protect the forest, check on the elderly through winter. But the funder, the intermediary, and the local partner each see the risk of that objective differently. So the partner is asked, not whether they are high, medium or low risk against a Western checklist, but what their risk capacity is inside their own operating environment. The example she used has stayed with us: a women's organisation in Sudan that cannot buy insurance, because there is no insurance market to buy it from, is not high risk. It is operating in a context the checklist was never written for. And the patron, the funder, is asked to plot themselves honestly on a line from command-and-control to trust. In her experience, most say trust and land closer to control. Now there is data and a shared language, instead of a power imbalance dressed up as assurance.</p>

<h2>Coffee Without Cream</h2>

<p>Ali Al Mokdad offered a story that reframed the whole thing. A man walks into a cafe and orders a coffee without cream. The waitress says, sorry, we have no cream, but we can do you a coffee without milk. Chemically the cup is identical. Black coffee either way. But the moment you look at what is missing, you stop talking about materials and start talking about ideology, about class, about how a place sees itself.</p>

<p>His point: risk management without the Excel sheet is not the same thing as risk management with it, even when the thinking is identical, because for a large part of the sector the register is not a tool. It is a culture, an ideology about what serious operations are supposed to look like. The first thing people notice about a new approach is not what it delivers. It is what it leaves out. And when you start pulling on what it leaves out, you find the problem was never the tool or the technique. It was the philosophy underneath.</p>

<h2>Don't Predict, Prepare</h2>

<p>On threats, one line from Sabrina stuck: do not predict, prepare. The sector pours enormous effort into predicting the next shock and very little into knowing where it is already fragile. Over-reliance on one large funder sat on risk registers across the sector for years. How much good did the register do when the funding actually disappeared? Most organisations found out where they were fragile in real time, with no luxury to buffer or redesign first.</p>

<p>That is the work now, in the quieter aftermath. Stand back and ask which fragilities are inherent, so they need buffering, and which exist only because nobody has been willing to redesign them. Then have the hard conversation about scope. What is the mission, where did scope creep in, what gets doubled down on. The organisations Sabrina described coming through this in one piece are the ones being honest about that with their boards and their staff, rather than the ones still doing something for the seventh year because they once promised the board they would.</p>

<h2>The Generational Fight</h2>

<p>Near the end, the conversation stopped being about risk at all. Ali Al Mokdad named what he thinks this generation is actually for:</p>

<blockquote>Those who came before us set the foundation. Our job is to clear out the outdated governance and the nonsense, so the people who come after us can focus on the real problems. This is our generational fight.</blockquote>

<p>The annexes nobody will ever implement, the process fetish, the structures that exist because they have always existed. Clear them out, so the next people can spend their energy on climate, on hunger, on health. Sabrina's answer ran tactical: if the language of risk is the Trojan horse that gets risk sharing and localisation into the rooms where funders actually sit, use it. People in power lean in when you say risk. They glaze over at psychology and they run from systems change. Use the entry point you actually have. Kim Kucinskas had her own name for the same move: a crack of opportunity.</p>

<p>Thomas Jepson-Lay closed by reducing the whole hour to one shift. Stop managing risk as a compliance strategy. Start managing the risk of not meeting your objectives. Kim called it risk in the round. It is a small reframe with a large door behind it.</p>

<p>A note on these notes, because this page promises honesty about how it is made: this essay is our reading of the conversation, drafted from the episode transcript. The two quoted passages are as spoken on camera. Everything else is interpretation, and the episode itself is the place to hear Sabrina make her case in her own words.</p>`
  },
  {
    epId: 'vPJAWTb2dPI',
    epN: 7,
    slug: 'sunday-knock',
    title: 'Not Just a Funding Problem: A Sunday Knock and What Came After',
    excerpt: 'Ali Al Mokdad opened the door on a Sunday morning. A family with two children, holding an NGO flyer. His trained brain went straight to overhead and disallowed costs. Then it stopped.',
    readTime: '6 min',
    reflections: [
      "What was the last moment in your work when the systems view obscured the human view standing in front of you? What do you remember about the pause?",
      "Pick one cause your organisation claims as its work. Are you in social contract with the people you serve, or in a transaction with the funders who pay you? Which one would they say?",
      "Where in your week is AI helping you do more, and where is the time it saved getting quietly clawed back into more workload, not more humanity?",
      "Name a skill you used to have that you now reach for AI to perform. If you were forced to do it without AI tomorrow, how much of it would still work?",
      "Identify someone in your organisation who quietly holds collaboration together. If they left next month, what would actually fall apart? What does that tell you about how the work is really structured?"
    ],
    body: `<p>It was a Sunday. Ali Al Mokdad was at home with coffee. There was a knock at the door.</p>

<p>A family was standing there, a mother and two children, holding a small flyer. The pitch started right away. The campaign was familiar; Ali Al Mokdad recognised the NGO and the format immediately. He had been on the other side of campaigns just like it not long ago.</p>

<p>He reached for his phone to send the money. While the transfer was processing, his brain was already doing the thing trained operators' brains do. Where will this actually land. How much will get absorbed at headquarters before it leaves the building. Is this going to cover a loss account. Is this going to a summit. He had spent years inside the machinery that turns donations into restricted and unrestricted lines, and the machinery does not stop running just because there is a family at your door.</p>

<p>Then he stopped.</p>

<h2>What He Actually Saw</h2>

<p>The family on the step had no idea about loss accounts. They did not need to. They had chosen to spend their Sunday going door to door, building to building, repeating the same short pitch about why people here should give money to people elsewhere. The children were tired. They had clearly knocked on a lot of doors already.</p>

<p>The campaign collected over a million dollars that weekend. Ali Al Mokdad learned that later in a thank-you message on his phone. By then he had spent two days thinking less about where the million dollars would actually go and more about what those families had been doing that day. Practising values. Showing their children what solidarity looks like outside the slide deck. Stepping into the institution from the public side.</p>

<blockquote>For a few hours on a Sunday, the sector's most powerful resource was not its grants office. It was a family standing on a step.</blockquote>

<h2>Not Just a Funding Problem</h2>

<p>Kim has been carrying around a framing that became the spine of this episode. <em>The problem in the sector is not only a funding problem. It is also a social contract problem.</em></p>

<p>Kim made the full argument after Episode 6: a funding problem has a funding solution, and the sector loves funding problems because they are, in theory, solvable. A social contract problem asks something harder, whether anyone on the other side still believes the arrangement is working. This episode is what that looks like at the door.</p>

<p>When a family knocks on your door on a Sunday, they are not waiting for the strategic review. They are renewing the contract in person. The funding crisis you read about in the board paper is the signal that the contract was already in trouble. The Sunday knock is one of the few places it is still being practised.</p>

<h2>The Alternative Reality</h2>

<p>The conversation shifted to AI, and Ali Al Mokdad brought a different story. He had been supporting a local NGO through a proposal cycle. The international NGO that was the prime applicant requested twenty-two annexes from the local partner two days before deadline. Policies. Processes. Frameworks. Most of them were not applicable in the country office's context. The executive director did not have the capacity to write twenty-two annexes that would, in any case, never be implemented. So Ali Al Mokdad generated them with AI.</p>

<p>One side using AI to request things that will never be implemented. The other side using AI to produce things that will never be implemented. Documents flowing in both directions, none of them attached to the real work.</p>

<blockquote>It felt like something was broken. We were building an alternative reality.</blockquote>

<p>This is the part of the AI conversation the sector keeps not having. Not whether AI will steal jobs. Not whether it will lift productivity. Whether it is being used to absorb the cost of bureaucracy that nobody believes in, on both sides of a relationship that used to be about something else.</p>

<h2>The Productivity Trap</h2>

<p>About three years ago, Ali Al Mokdad ran a small experiment inside an international NGO. He was using AI tools and automation in his grants role and his workload had measurably dropped. He went to his line manager with a documented case. He had about 30% of his time back. He proposed reinvesting half of it in HR work on diversity and inclusion, and the other half in raising organisational awareness about AI.</p>

<p>HR said yes. IT said yes. The line manager said yes. Everyone was excited.</p>

<p>Then NGO culture did what NGO culture does. Within months, the freed time had been filled with three additional roles. Compliance work here. Document review there. The 30% that was supposed to go into thoughtful new work was repurposed into "we need someone to cover this." The productivity gain showed up on the org chart as more responsibilities for the same person, not as space.</p>

<p>If AI helps the sector do more with less, the honest question is what happens to the savings. So far, the answer in too many places is the same: the savings get clawed back into workload, and the original case for AI quietly dissolves.</p>

<h2>Collaboration as a Discipline</h2>

<p>Then Kim turned the conversation toward something she has been working on. Collaboration as a word is becoming what trust and equity already became, a term that means everything and nothing. Nobody is against it. Nobody agrees what it actually requires. Most strategies invoke it and most workshops list it as a value.</p>

<p>The reframe Kim brought from an article she had read recently: <em>collaboration is a discipline, not just a value.</em></p>

<p>That is a different proposition. A value is something you affirm. A discipline is something you train. Collaboration as a value sits in the principles document and waits to be cited. Collaboration as a discipline shows up in how meetings are designed, who gets to decide, when to push someone and when to give them space, how to hold competing motivations in the same room without papering over them.</p>

<p>The sector is full of platforms named after collaboration. Clusters. Working groups. NGO forums. Coordination meetings. Whether any of them are actually building collaboration is a question for the people who have sat in those rooms. The honest answer is usually: sometimes, mostly no, and almost never in the way the strategy document claims.</p>

<h2>What This Episode Was Actually About</h2>

<p>Donations, AI, collaboration. The three threads ended up in the same conversation because they are all asking the same underlying question. <em>What is the relational infrastructure of this sector, and who is still maintaining it?</em></p>

<p>A family on a step on a Sunday is maintaining it from the outside. A local NGO that was handed twenty-two annexes two days before deadline is being asked to maintain it on terms that do not match its reality.</p>

<p>Civil society for most of the last two decades has assumed the relational infrastructure was a background condition. It was something everyone shared. It did not need explaining. The work of the sector could focus on programmes, results, reporting, scale.</p>

<p>That background condition no longer holds. The publics have noticed. The local partners have noticed. The frontline staff have noticed. The infrastructure is the work now. Anything else done on top of it is borrowed time.</p>

<p>The Sunday knock was not nostalgia. It was a reminder. There are still people doing the work that everyone else takes for granted. The question is whether the rest of the sector is going to learn from them, or keep building alternative realities that pretend they are not there.</p>`
  },
  {
    epId: '7w_FXEcBzs4',
    epN: 6,
    slug: 'sector-is-changing',
    title: 'The Sector Is Changing. How Do You Make Sense Of It?',
    excerpt: 'Kim Kucinskas came back from a month on the road, Buenos Aires then Oxford, and needed to think out loud. This episode is that conversation. About civil society, public goods, and what it actually means to make sense of a sector in transition.',
    readTime: '4 min',
    reflections: [
      "What does \"civil society\" mean to the people you serve? Not to your org's theory of change. To the actual humans. When did you last check?",
      "Pick one thing your sector does that the public experiences as a burden rather than a benefit. What would it take to change that?",
      "Kim says this isn't just a funding problem. It's a social contract problem. Which contracts in your work have quietly expired without anyone saying so?",
      "If your organisation disappeared tomorrow, what gap would the public actually notice? What wouldn't they notice?",
      "What's the difference between making sense of something and making peace with it? Are you doing the first, or just the second?"
    ],
    body: `<p>There's a particular kind of conversation that only happens when someone has just come back from somewhere. The ideas are still loud. The context hasn't settled yet. The person hasn't had time to translate the experience into the version they'll give at the next panel.</p>

<p>Kim Kucinskas had just come back from two back-to-back trips. A gathering of bridge builders and network weavers in Buenos Aires, and the Skoll World Forum in Oxford. She came into this conversation needing to think out loud. What happened became one of the most honest episodes we've recorded.</p>

<h2>It's Not a Funding Problem</h2>

<p>The framing Kim introduces early in the conversation is one the hosts return to throughout: <em>this is not just a funding problem. It's a social contract problem.</em></p>

<p>That distinction matters. A funding problem has a funding solution. You find different donors, build new revenue streams, cut costs, restructure. The sector is very good at treating everything as a funding problem, because funding problems are, in theory, solvable.</p>

<p>Social contract problems are harder. They ask whether the people you're supposed to serve still believe the arrangement is working for them. Whether the implicit bargain (we provide services, you grant us legitimacy) still holds. Whether the public experiences civil society as a public good, or as a specialist industry operating on their behalf without their meaningful involvement.</p>

<blockquote>When people stop experiencing civil society as theirs, the social contract starts to break. The funding crisis is often just the signal that the contract was already in trouble.</blockquote>

<h2>What Civil Society Is Actually For</h2>

<p>The Buenos Aires gathering gave Kim something specific to think with: a room full of people who were building bridges between sectors, between communities, between formal and informal power. People who didn't fit cleanly into the old categories of donor, implementer, beneficiary.</p>

<p>The question that kept surfacing: <em>what is civil society actually for?</em> Not in the theory of change sense. In the lived-experience-of-the-public sense.</p>

<p>In too many places, the answer has quietly become: civil society is for civil society. It advocates, convenes, documents, reports, and coordinates, increasingly with itself. The people nominally at the centre of the work feel this. They've been feeling it for a while. The funding contraction is forcing the conversation that should have happened years ago.</p>

<h2>Skoll and the Question of Scale</h2>

<p>Oxford had a different energy. The Skoll World Forum still carries the weight of the sector's optimism about social enterprise and systems change. Kim came away with a complicated feeling.</p>

<p>The ideas were good. The people were thoughtful. The problem is the gap between the quality of the thinking in the room and the pace of change outside it. The sector has never been better at analysing itself. It has rarely been slower at acting on the analysis.</p>

<p>Thomas names the thing nobody wants to say: <em>the sector has gotten very comfortable with being in transition.</em> Transition is a safe state. It implies change is coming. It excuses the present. The harder question is what happens when transition becomes the permanent condition. When the work of preparing for change substitutes for change itself.</p>

<h2>Making Sense vs Making Peace</h2>

<p>One of the most useful distinctions in this episode is the difference between <em>making sense</em> of what's happening and <em>making peace</em> with it.</p>

<p>Making sense is active. It requires taking in information that challenges your framework and updating your mental model. It's uncomfortable. It usually means admitting that something you believed no longer holds.</p>

<p>Making peace is passive. It's what happens when you're too tired to make sense. When you absorb the reality and decide not to fight it. When the strategy document quietly shifts from "here's how we change things" to "here's how we survive things."</p>

<p>The sector is doing a lot of making peace right now and calling it strategic adaptation. The three hosts don't pretend there's a clean answer. But they name the distinction. That's a start.</p>

<h2>What the Conversation Was Actually About</h2>

<p>By the end of the episode, it's clear this conversation was really about one question: <em>who is civil society accountable to?</em></p>

<p>Not theoretically. Not in the annual report. In practice, in the decisions, in the rooms where the choices get made.</p>

<p>If the answer is primarily donors, funders, peer organisations, and internal governance structures, the social contract is already broken, and the funding crisis is just the invoice arriving. If the answer is genuinely the people the work is for, then there's still something worth building from.</p>

<p>Most organisations are somewhere in the middle, drifting toward the first and hoping nobody notices.</p>

<p>This episode is for the people who noticed.</p>`
  },

  {
    epId: null,
    epN: 0,
    pinned: true,
    slug: 'notes-from-the-editing-room',
    published: '2026-05-07',   // the day it went online; for search engines, not shown on the page
    title: 'Notes from the Editing Room: How This Podcast Actually Works',
    excerpt: 'How we choose guests. Why we publish irregularly. What we are listening for in 2026. The editorial logic behind the conversations.',
    readTime: '3 min',
    reflections: [
      "Pick one room you sit in this month. Are the people there the ones who can actually answer the question, or just the ones who happened to be available?",
      "What's a conversation you're having privately with colleagues that you'd never have in public? What would it cost to put it on the record?",
      "If your work was only allowed to publish when there was something worth saying, not when the calendar said so, what would you stop doing?",
      "Name something you've said publicly this year that you didn't fully believe. What pulled you to say it?",
      "What part of your work would stop working the moment it became a brand?"
    ],
    body: `<p>The Sector Debrief is not a content strategy. It is three friends with microphones and a strong shared instinct that the most useful thinking in our world rarely makes it into the official record.</p>

<p>This essay is about how we actually do this. Not the brand version. The real one.</p>

<h2>How We Choose Guests</h2>

<p>We do not have a guest pipeline. We do not have a sponsor pitching us names. We do not have a producer with a roster. We have a short list of people we deeply respect, a longer list of people we want to learn from, and a third list of people we keep being told we should talk to but probably will not.</p>

<p>The criteria we actually use: Has this person said something we could not get from a panel? Are they willing to be wrong on the record? Will the conversation be different from the version they have already given on every other podcast in the sector?</p>

<blockquote>When the answer to all three is yes, we record. When the answer is no, we do not. The episodes you do not hear are part of the editorial decision too.</blockquote>

<h2>Why We Publish Irregularly</h2>

<p>The sector publishes on calendar logic. Quarterly reports. Annual reviews. Pegged to summits and donor cycles. We publish when there is something worth saying. Sometimes that is twice in a month. Sometimes it is not for six weeks.</p>

<p>This is intentional. The fastest way to get bad on a podcast is to feel obligated to publish.</p>

<h2>What We Are Listening For</h2>

<p>The questions we keep coming back to in 2026:</p>

<p>What does the next decade of humanitarian response actually look like, when the institutional architecture of the last twenty years is contracting faster than the alternative is forming?</p>

<p>What does locally led work look like once the slides are turned off and someone has to choose?</p>

<p>How do leaders in this work hold their values when the cost of holding them is no longer abstract?</p>

<p>What is the sector's relationship with risk now that reputation has quietly become its dominant currency?</p>

<p>If you have ideas on any of these, write to us.</p>

<h2>What Is Coming</h2>

<p>A few episodes are already in the calendar. We are not announcing them. The kinds of guests we are trying to land take longer to land. We would rather record a real conversation in three months than a polished one next week.</p>

<p>We will publish when it is ready. The conversations do not expire.</p>

<h2>What We Are Trying Not to Become</h2>

<p>A brand. A panel circuit. A think tank. A platform for our own consultancies.</p>

<p>The day this stops being three friends having the conversation we would be having anyway is the day the show stops working. We know that. We have seen what happens to other projects in this sector that mistook attention for purpose.</p>

<p>If you are listening: thank you. The show works because the people who listen are the people we would want to be talking to. That is not a marketing line. It is literally why this exists.</p>

<p>The microphones are on. Pull up a chair.</p>`
  },
  {
    epId: 'bv47XLE50hw',
    epN: 5,
    slug: 'who-are-you-in-the-room',
    title: 'Who Are You in the Room? Identity, Positionality, and the Quiet Politics of Showing Up',
    excerpt: 'When Aisha Tambajang sat down with us, she didn\'t reach for talking points. She reached for a question. One most of the sector keeps avoiding.',
    readTime: '4 min',
    reflections: [
      "Think about a room you'll be in this week. Who decided you'd be there, and what would change if you brought your full identity into it instead?",
      "Identify someone in your work whose positionality is doing more talking than their identity. What would it take for that to flip?",
      "Where in your work are you rushing to fix versus curious enough to solve? Be honest about which mode is louder.",
      "Whose names live in your inheritance? What do they expect of the work you're choosing to do this week?",
      "Think of the last room where you softened your answer to fit the power in it. What would the unsoftened version have cost, and who pays for the softened one?"
    ],
    body: `<p>There's a particular silence that happens when someone in the humanitarian sector is asked who they are in the room. Not what they do. Not which agency they represent. Who they <em>are</em>.</p>

<p>It's an uncomfortable question because the sector trained most of us to lead with title. Country Director. Programme Coordinator. Senior Advisor for the Something-or-Other Cluster. The vocabulary is professional armour. The minute you take it off, things get political and personal, fast.</p>

<p>Aisha Tambajang came to this conversation prepared to take it off.</p>

<h2>Identity vs Positionality</h2>

<p>The distinction that anchors this episode is one the sector talks around but rarely talks <em>about</em>. Identity is what you bring into the room. Your background, your history, the people whose names live in your inheritance. Positionality is what the room does with you. Where it places you. What it permits you to say. What it expects you to be.</p>

<blockquote>You can have a strong identity and a weak positionality. You can have a weak identity and a strong positionality. Most of the harm in this sector comes from people pretending those two are the same thing.</blockquote>

<p>Aisha is clear: this isn't an academic distinction. It shows up in coordination meetings, in donor calls, in the quiet moment when a national staff member is asked to validate a decision that was already made in another time zone. The room knows where everyone sits. Pretending it doesn't is its own kind of violence.</p>

<h2>Ancestral Responsibility</h2>

<p>One of the most striking ideas in this episode is what Aisha calls ancestral responsibility. The sense that her work isn't only accountable to the present moment but to the people who made her possible, and to the people her decisions will make possible (or impossible) tomorrow.</p>

<p>It's a framing that cuts against the sector's usual time horizon. Logframes work in twelve-month cycles. Strategic plans cap out at five years. Donors want results before the next grant window. Ancestral responsibility says: <em>none of those timelines are mine</em>.</p>

<p>That's not a rejection of accountability. It's a deeper one.</p>

<h2>Rushing to Fix vs Curiosity to Solve</h2>

<p>The sector loves a fix. A pilot. A pivot. A new framework. The annual report is full of them. But Aisha draws a line between rushing to fix something and being curious enough to actually solve it. She argues most of what we call innovation is the former.</p>

<p>Rushing to fix is reactive. It's anxious. It treats the problem as the obstacle to the work. Curiosity to solve is patient. It treats the problem as the work. The difference, she suggests, is whether you trust the people closest to the problem to be part of the answer, or whether you've already decided they're not.</p>

<h2>Leadership in Times of Disruption</h2>

<p>And then the conversation turns, as conversations on this podcast tend to, to leadership. Specifically, leadership when the ground is moving.</p>

<p>The sector is in a disruption phase that nobody wanted and nobody planned for. Funding contraction. Donor consolidation. Geopolitical realignment. The infrastructure of the last twenty years is shrinking faster than the infrastructure of the next twenty is forming. People in leadership positions are trying to hold organisations together while the organisations themselves are quietly asking whether they should.</p>

<p>Aisha doesn't offer a recipe. She offers a question: <em>what does it mean to lead with values when the values cost something?</em></p>

<p>If your values only show up when it's safe, when the funding is there, when the politics align, when the cost is borne by someone else, they're not values. They're preferences.</p>

<h2>The Uncomfortable Bottom Line</h2>

<p>This episode doesn't end with action items. It ends with a recognition. The room you walk into matters. The room you build matters more. And the people you bring into both, and the people you leave outside, say more about your leadership than any framework ever will.</p>

<p>Who are you in the room?</p>

<p>It might be the only question worth asking before any of the others.</p>`
  },
  {
    epId: 'qNM0NWeZ4fA',
    epN: 4,
    slug: 'urgent-patience',
    title: 'Urgent Patience: Why Idealism Is Not Naivety, and Other Lessons from a CEO Who Lasted',
    excerpt: 'Sofia Sprechmann Sineiro spent thirty years inside one of the largest humanitarian organisations in the world. She left with her values intact. That alone is worth a podcast episode.',
    readTime: '4 min',
    reflections: [
      "What does it cost you to keep your values in your work right now? If the answer is nothing, you probably haven't tested them yet.",
      "Name a decision you made fast this quarter that needed slowness, and one you slow-walked that people are paying for. Which one would you defend in public?",
      "Pick a decision your team made last quarter. Was it idealism, pragmatism, or cynicism dressed up as maturity?",
      "If your work is locally led, who actually decides? Not who consults. Not who is consulted. Who decides.",
      "What's a value of yours that someone else in your organisation pays the cost for, while you don't?"
    ],
    body: `<p>It's rare to interview someone who has spent three decades in this sector and still talks about it with conviction. The maths usually doesn't work. The cynicism accumulates. The compromises stack. The original reason you came in becomes a story you tell new hires at the welcome drinks.</p>

<p>Sofia Sprechmann Sineiro is the rare exception, and this episode is essentially a long-form attempt to figure out why.</p>

<h2>The CEO Job Nobody Talks About</h2>

<p>Most conversations about sector leadership focus on the symbolic side of the role. The keynotes, the panels, the strategic positioning. Sofia is more interested in the part nobody films. The board management. The donor renegotiations. The internal communications when 400 people are about to lose their jobs and you have to be the face of why.</p>

<blockquote>You don't run a humanitarian organisation. You run the contradiction between what it's supposed to be and what it actually has to be to survive next year.</blockquote>

<p>That contradiction is where almost every CEO in this sector lives. The mission is universal. The funding is conditional. The promise is solidarity. The structure is hierarchical. You can either pretend those tensions don't exist, or you can lead through them. There is no third option, even though the sector keeps trying to invent one.</p>

<h2>Pragmatic Optimism</h2>

<p>Sofia uses the phrase "pragmatic optimism" early in the conversation, and it deserves to be unpacked. It's not optimism as denial. It's not optimism as marketing. It's optimism as a discipline. The choice, made daily, to assume there is still a path forward, even when the evidence is mixed.</p>

<p>The pragmatic part matters. Optimism without pragmatism is naivety. Pragmatism without optimism is bureaucracy. The sector tends to oscillate between the two and call the oscillation maturity. Sofia argues the actual maturity is holding both at once.</p>

<h2>Idealism as Strategy</h2>

<p>One of the most quotable lines from this episode is also one of the most contested: <em>idealism is not naivety</em>. The sector treats them as synonyms, especially when budgets are tight. The idealists get nudged toward communications. The pragmatists get the operational roles. The cynics get the leadership roles.</p>

<p>Sofia pushes back. Idealism, she argues, is the only sustainable energy source in a sector that pays poorly, asks too much, and rarely delivers a clean win. Take the idealism out and you're left with a transactional NGO industry, which, she notes, is what some donors quietly want.</p>

<h2>Locally Led, Or Locally Said?</h2>

<p>The conversation turns inevitably to localisation. It always does. Sofia spent a significant part of her career trying to make CARE genuinely locally led, and she's honest about how hard it was, how slow it remains, and how much of the public discourse is performative.</p>

<p>Locally led development isn't a programme model. It's a power transfer. And power, she reminds us, is rarely transferred voluntarily, even by the people who write the strategy documents calling for it.</p>

<p>The honest test is simple: who decides? Not who consults. Not who is consulted. Who decides. If the answer hasn't moved in a decade, the strategy hasn't moved either, no matter how many frameworks you've drafted.</p>

<h2>Urgent Patience</h2>

<p>The phrase that titles this episode came organically. Ali Al Mokdad was asking how she stayed in the role for so long without burning out. Sofia paused, then said: <em>urgent patience</em>.</p>

<p>The urgency is non-negotiable. People are dying. Systems are failing. The cost of slow is high. But patience is also non-negotiable, because the changes worth making are the ones that take longer than a single tenure, a single grant cycle, a single news cycle. If you are only urgent, you burn out. If you are only patient, you become part of the problem.</p>

<p>The sector keeps choosing one and forgetting the other.</p>

<h2>The Question She Left Us With</h2>

<p>Near the end of the conversation, Sofia turned the question back: <em>what does it cost you to keep your values?</em></p>

<p>Not "do you have values?" Everyone says yes. The harder question. The cost. Because if there is no cost, you haven't tested them. And if you can't name the cost, they probably aren't there.</p>

<p>Three decades in, she could name it. Most people can't.</p>

<p>That, more than the title or the tenure, is what makes her worth listening to.</p>`
  },
  {
    epId: 'nQpnWvOoEio',
    epN: 3,
    slug: 'leadership-under-pressure',
    title: 'Leadership Under Pressure: When the System Stops Working and No One Wants to Say It',
    excerpt: 'There\'s a moment in every sector reform conversation when someone says "we need to be honest." Then everyone leans in. Then no one is.',
    readTime: '4 min',
    reflections: [
      "Is your organisation in survival mode or build mode? Be honest about which one is driving the decisions you're making this week.",
      "When was the last time your organisation took a position that carried real reputational cost? What did it actually cost?",
      "Where is the gap widest in your work between stated identity and working strategy? Who in your team is paying the cost of that gap?",
      "When did your organisation last refuse a funder requirement on principle? If you can't remember, what does that tell you about who's actually steering?",
      "If you knew the system you're maintaining wouldn't exist in five years, what would you do differently next Monday?"
    ],
    body: `<p>The humanitarian sector has been talking about leadership under pressure for so long that the phrase has lost most of its useful meaning. Every workshop has a panel on it. Every strategy document mentions it. Every leadership programme promises to teach it.</p>

<p>And yet, when the pressure actually arrives, like it has, like it is, the response from the sector's institutional leadership has been remarkably similar to the responses of every previous decade. More frameworks. More convenings. More language about transformation that quietly assumes the institutions doing the transforming will still exist on the other side.</p>

<p>This episode tries to sit with the discomfort of that.</p>

<h2>Two Different Sectors</h2>

<p>One of the framings the hosts return to throughout the conversation is that there are now effectively two sectors operating in parallel.</p>

<p>The first is the institutional sector. The large UN agencies, the international NGOs, the legacy networks. This sector is in survival mode. Its leaders are spending most of their cognitive energy on cash flow, restructuring, and political positioning. The work is real. The constraints are also real. And the leadership culture inside these organisations is shaped less by mission and more by the slow defensive logic of trying to preserve as much as possible while losing as little as possible.</p>

<p>The second is what Ali Al Mokdad calls the grassroots sector. Smaller, mostly national, often newer, frequently informal. This sector is in a different mode entirely. The leaders aren't asking how to preserve. They're asking how to build. The constraints are different. The cost structure is different. The relationship with risk is different.</p>

<blockquote>The institutional sector keeps writing the future of the humanitarian system. The grassroots sector keeps building it. These are no longer the same conversation.</blockquote>

<h2>Reputational Risk Is Doing Most of the Talking</h2>

<p>One thing this episode names that few others do: in many large organisations, reputational risk has quietly become the dominant decision-making logic.</p>

<p>What looks like strategy is often risk management. What looks like principles is often legal. What looks like cautious leadership is often communications worried about the next news cycle. None of this is unreasonable on its own. Together, it produces a kind of paralysis that nobody chose but everyone enacts.</p>

<p>The most interesting question in this episode is whether the sector still has space for leaders who are willing to take principled positions that carry reputational cost. The honest answer the hosts arrive at is: yes, but mostly in organisations small enough that the cost stays containable.</p>

<h2>Identity vs Strategy</h2>

<p>Another thread runs through the conversation: the distinction between identity and strategy.</p>

<p>Most large organisations have a stated identity (mission, values, principles) and a working strategy (how they actually operate). When those two are aligned, the organisation makes sense. When they drift apart, the organisation becomes politically interesting, because internal staff start to notice the gap, and external partners start to design around it.</p>

<p>The sector is in a moment where many of these gaps are widening. The principles documents say one thing. The decisions on the ground show another. Leaders are spending increasing amounts of time managing the gap rather than closing it.</p>

<h2>What Comes Next</h2>

<p>The episode resists the temptation to end with a clean prescription. The honest answer to "what comes next" is: nobody knows, and the people who pretend they know are usually selling something.</p>

<p>What the hosts do offer is a frame. The systems that are breaking down were not designed to be permanent. The systems that emerge will not look like better versions of the old ones. They will look different. Some will be smaller. Some will be more local. Some will be more federated. Some will not call themselves humanitarian at all.</p>

<p>The leaders who are most useful in this transition are not the ones with the loudest answers. They're the ones with the most useful questions, and the willingness to ask them out loud.</p>

<p>This episode is mostly questions. We think that's the right register for the moment.</p>`
  },
  {
    epId: 'VVe2TM2z5UI',
    epN: 2,
    slug: 'what-does-sector-mean',
    title: 'What Does "Sector" Even Mean Anymore?',
    excerpt: 'A listener wrote in. They wanted to know if we actually believed in the word in our own podcast title. It was the right question.',
    readTime: '3 min',
    reflections: [
      "Are you in the sector, or are you in an industry trying to hold its identity together? What's your honest answer?",
      "If the word sector fragments tomorrow, which conversation would you most want to keep being part of?",
      "Who's invited into your strategy meetings but excluded from your decisions? What would it take to flip that?",
      "Pick someone your organisation calls a partner. Where do they sit in your decisions: deciding, consulting, or just being consulted? Where would they say they sit?",
      "What part of your professional identity is built on a word that may not survive the decade? What would you build it on instead?"
    ],
    body: `<p>It's the kind of email that sits in your inbox a little longer than the rest. A listener, a national staff member at an INGO, asked with a generosity that felt sharper than most criticism: <em>what do you mean when you say "sector"? Because I'm not sure I'm in it.</em></p>

<p>This episode is essentially the long answer to that email.</p>

<h2>The Word Was Never Neutral</h2>

<p>The first thing worth saying: "sector" was never a neutral word. It came out of a specific moment, from a specific kind of institutional self-understanding. The humanitarian sector. The development sector. The aid sector. The non-profit sector. Each of these labels did political work. They drew lines. They claimed legitimacy. They sorted people into who belonged and who was being served.</p>

<p>For a long time, that taxonomy was invisible to most of the people inside it. The people outside noticed sooner.</p>

<h2>What "Sector" Used to Mean</h2>

<p>The hosts walk through what the word used to imply: a coherent professional space with shared standards, shared language, shared institutions, shared career pathways. International staff moved between organisations. Donor frameworks were broadly compatible. The Sphere standards. The IASC. The cluster system. There was a "we." Not a perfect one. But a recognisable one.</p>

<p>That coherence was always partial. It left out a lot of people, particularly local actors. But it was real enough to organise around.</p>

<h2>What "Sector" Means Now</h2>

<p>Today, the coherence is fraying in obvious ways and in subtle ones.</p>

<p>The obvious: funding consolidation, the contraction of major donors, the political decoupling of aid from humanitarian principles in several large markets. The subtle: the divergence between what big institutions still call themselves and what their actual operating logic now is.</p>

<blockquote>If you have to keep insisting you're part of the sector, you're not really part of it anymore. You're part of an industry trying to hold its identity together.</blockquote>

<h2>The Listener's Real Question</h2>

<p>The listener wasn't asking for a definition. They were pointing at a tension. The "sector" they were told they belonged to does not, in their experience, treat them as belonging. Their voice is invited; their decisions are not. Their context is consulted; their authority is not.</p>

<p>If sector means anything coherent, it has to include them in a way that's structurally real, not rhetorically real. Most of the institutional architecture is still designed around the older meaning of the word.</p>

<h2>Three Possible Futures for the Word</h2>

<p>The hosts sketch three possible futures, none of which is endorsed.</p>

<p><strong>One:</strong> The word holds, but its centre of gravity moves. The "sector" survives, but the legitimate actors inside it shift dramatically. More local, more federated, less London-Geneva-New York. The institutional language stays; the institutional power moves.</p>

<p><strong>Two:</strong> The word fragments. We stop talking about "the sector" because there is no longer one. We get a humanitarian field, a development field, a localisation field, a climate-adjacent field, each with its own identity, donor base, and professional logic. The cluster model dies quietly. New coordination forms emerge.</p>

<p><strong>Three:</strong> The word becomes a brand. "The sector" becomes shorthand for the legacy institutions that survived consolidation. Everyone outside that label does similar work but doesn't claim the title. The word narrows. So does its political weight.</p>

<h2>Why This Matters</h2>

<p>This isn't a vocabulary debate. The words we use shape the rooms we build, the strategies we draft, the people we hire, the ones we don't, and the conversations we have when we say "we." The listener was right to push us.</p>

<p>If you're reading this and you're working on humanitarian or development response, wherever you sit, whatever your title, you probably have a personal answer to whether you're "in the sector." That answer matters more than the institutional one.</p>

<p>The episode doesn't conclude with a definition. It concludes with an invitation: stop letting the legacy of the word do the political work the present moment requires you to do yourself.</p>`
  },
  {
    epId: 'FqxeBin5bbQ',
    epN: 1,
    slug: 'what-this-space-is-about',
    title: 'What This Space Is About: Why We Started The Sector Debrief',
    excerpt: 'There are enough polished podcasts in this sector. There are enough panels. There are enough frameworks. We started this for the conversations that don\'t fit those formats.',
    readTime: '3 min',
    reflections: [
      "What's the conversation you'd be having anyway, the one that would happen without a microphone? Have you ever made it visible to anyone outside the room?",
      "Where in your week is the official version of the conversation furthest from the real one? What's the smallest move that closes 10% of that gap?",
      "If balance wasn't the goal of your work and clarity was, what would you say next that you currently soften?",
      "Who in your sector doesn't get invited to the panels? What's their actual answer to the question you're trying to solve?",
      "What's a position you held three years ago that you've quietly changed your mind on? Who knows, and who doesn't?"
    ],
    body: `<p>The first episode of any podcast carries a particular kind of weight. You're explaining why you exist before you've earned the right to. You're claiming a space you haven't yet shown you can hold. You're hoping the people you most want to listen are still listening by minute fifteen.</p>

<p>So we'll keep this short.</p>

<h2>What This Is</h2>

<p>The Sector Debrief is a conversation between three people who have spent a long time inside humanitarian and development work, and who have collectively run out of patience with the official version of what that work is.</p>

<p>Kim Kucinskas. Thomas Jepson-Lay. Ali Al Mokdad. Three different vantage points. Three different relationships to the institutions. One shared instinct: the conversations that actually shape this sector, the honest ones, the unguarded ones, the ones where someone admits they don't have the answer, happen when the microphones are off.</p>

<blockquote>We turned the microphones back on.</blockquote>

<h2>What This Isn't</h2>

<p>This isn't a media training exercise. It isn't a personal-brand vehicle. It isn't a place where we agree with each other in expensive ways. It isn't a panel. It isn't a launch. It isn't a podcast you put on at 1.5x while you do email, though we won't stop you.</p>

<p>It's also not balanced in the way the sector usually means balanced. We are not pretending to represent every position equally. We have positions. We say them. When we change our minds, we say that too.</p>

<h2>What We're Going to Talk About</h2>

<p>Political shifts. Shrinking budgets. Power dynamics. Localisation. Operational pressure. Leadership that survives versus leadership that lasts. The future of crisis response. The futures, plural. There isn't one.</p>

<p>We'll bring guests on. Some of them you'll know. Some you won't. The rule is the same for all of them: come honest, or don't come.</p>

<h2>Why Now</h2>

<p>The sector is in a moment that doesn't reward unprepared honesty. Funding is contracting. Donors are consolidating. Reputational risk has become a dominant decision-making logic. The official language of the sector is increasingly designed not to say things.</p>

<p>That gap, between what people in this work talk about with their colleagues at the end of a long day, and what they're permitted to say in public, has become large enough to be politically interesting. We think filling some of it might be useful.</p>

<h2>How We're Going to Do This</h2>

<p>We're going to publish irregularly, when there's something worth saying. We're going to keep the production light. We're not going to over-rehearse. We're going to be okay with episodes that don't end neatly. We're going to disagree on the show. We're going to be wrong sometimes, and try to say so when we are.</p>

<p>And we're going to listen. To listeners, to guests, to the part of the sector that doesn't get invited to most of the panels. If you're one of those people, write to us. We mean it.</p>

<h2>The Last Thing</h2>

<p>This episode ends without a clean takeaway. That's intentional. The work this podcast wants to do isn't to give you another framework. It's to be one of the spaces where the harder conversations can actually happen.</p>

<p>If that sounds useful, stay with us. If it doesn't, no hard feelings.</p>

<p>Either way, welcome to The Sector Debrief.</p>`
  }
];

const TRANSLATIONS = {
  en: { name: 'English', dir: 'ltr' },
  fr: { name: 'Français', dir: 'ltr' },
  ar: { name: 'العربية', dir: 'rtl' }
};

const HOSTS = [
  {
    photo: 'assets/host-ali.jpg',
    photoW: 600, photoH: 421,
    initial: 'A',
    name: 'Ali Al Mokdad',
    slug: 'ali-al-mokdad',
    live: '#23457F', // plays /assets/living/people/<slug>.mp4 over <slug>.jpg on the About pages
    role: 'Co-Host',
    bio: 'Senior Strategic Leader in Global Impact Operations, Governance Reform, and Humanitarian Diplomacy. Author of Quantum Humanitarian. Held multiple senior leadership roles in country operations across some of the hardest displacement contexts of the last decade, moving between field offices and headquarters. Writes openly about the operational pressure most leaders feel but rarely say out loud, and about the distance between what the sector announces and what it actually does.',
    linkedin: 'https://www.linkedin.com/in/ali-al-mokdad/',
    accent: 'cobalt'
  },
  {
    photo: 'assets/host-kim.jpg',
    photoW: 469, photoH: 555,
    initial: 'K',
    name: 'Kim Kucinskas',
    slug: 'kim-kucinskas',
    live: '#9E3527', // plays /assets/living/people/<slug>.mp4 over <slug>.jpg on the About pages
    role: 'Co-Host',
    bio: 'Systems thinker connecting strategy and implementation. Based at Humentum in Washington, working on operational change in international development. Spends her time in the messy middle of organisational change. Interested in the difference between strategy on paper and strategy that actually moves a building. Cares about what equitable, locally led work looks like once the slides are turned off and someone has to choose. A practitioner who keeps asking who the system is currently designed for.',
    linkedin: 'https://www.linkedin.com/in/kim-kucinskas/',
    accent: 'crimson'
  },
  {
    photo: 'assets/host-thomas.jpg',
    photoW: 437, photoH: 472,
    initial: 'T',
    name: 'Thomas Jepson-Lay',
    slug: 'thomas-jepson-lay',
    live: '#B98516', // plays /assets/living/people/<slug>.mp4 over <slug>.jpg on the About pages
    role: 'Co-Host',
    bio: 'Independent leadership coach for the humanitarian sector. Former senior operational lead across multiple international NGOs. Eighteen years of senior leadership across some of the most demanding humanitarian environments on earth. Now coaches the people who carry that kind of weight. Brings a calm, irreverent, and structural read on what leadership under pressure actually costs, and what it can still do when most of the certainty has left the room.',
    linkedin: 'https://www.linkedin.com/in/thomas-jepson-lay/',
    accent: 'mustard'
  }
];

// ─── Guests ──────────────────────────────────────────────
// People who joined a conversation, listed in the order they appeared.
//
// Every LinkedIn link here was verified against at least two independent public signals before
// being published, because sending readers to the wrong person of the same name is a real harm,
// not a broken link: Sabrina's profile names The Risk Collaborative, the role the episode gives
// her; Sofia's is corroborated by CARE International's own site, her Wikipedia entry, and World
// Bank and European Humanitarian Forum speaker pages; Aisha's matches the Gambia and Denmark
// connections and the development career she describes in her own words on the episode.
//
// The bios describe what each guest brought to their conversation and the roles they are publicly
// known for. They deliberately stop short of asserting current job titles that are not verifiable
// from a public source, and nothing here is inferred from the transcript beyond what was said on
// camera.
//
// Photographs are stills from the episodes themselves, taken at a second where the person is
// provably on screen: for Sofia and Aisha the video burns their name into the frame, and Sabrina's
// and Vanessa's come from their own speaking turns and were confirmed by eye.
//
// Vanessa's LinkedIn was supplied by the show directly and matches a public profile that names
// Save the Children, CARE, and Mercy Corps, the three organisations of the Impact Alliance role
// the episode gives her.
const GUESTS = [
  {
    name: 'Sofia Sprechmann Sineiro',
    slug: 'sofia-sprechmann-sineiro',
    live: '#1E5668', // plays /assets/living/people/<slug>.mp4 over <slug>.jpg on the About pages
    role: 'Former Secretary General, CARE International',
    bio: 'Spent three decades at CARE International, latterly as its Secretary General, and makes the case for locally led development as a practice rather than a term. On the show she argued that idealism is not naivety, and that authenticity and institutional survival are not the opposites the sector often assumes.',
    linkedin: 'https://www.linkedin.com/in/sofia-sprechmann-72794019',
    photo: 'assets/guest-sofia.jpg', photoW: 440, photoH: 440,
    epN: 4, epSlug: 'ceo-perspective-urgent-patience'
  },
  {
    name: 'Aisha Tambajang',
    slug: 'aisha-tambajang',
    live: '#A8502C', // plays /assets/living/people/<slug>.mp4 over <slug>.jpg on the About pages
    role: 'Humanitarian and development practitioner',
    bio: 'Works across international development between the Gambia and Denmark, and treats identity and positionality as practical questions rather than abstract ones. On the show she unpacked code switching, ancestral responsibility, and the difference between rushing to fix something and staying curious enough to solve it.',
    linkedin: 'https://www.linkedin.com/in/aisha-tambajang-81129b1b0/',
    photo: 'assets/guest-aisha.jpg', photoW: 440, photoH: 440,
    epN: 5, epSlug: 'identity-and-positionality'
  },
  {
    name: 'Sabrina Segal',
    slug: 'sabrina-segal',
    live: '#2F5E8C', // plays /assets/living/people/<slug>.mp4 over <slug>.jpg on the About pages
    role: 'Director, The Risk Collaborative',
    bio: 'Works on integrity, risk and compliance across the third sector, having spent years in humanitarian and development roles before that. On the show she argued that risk is the effect of uncertainty on objectives, which makes it opportunity as much as threat, and pressed for risk sharing instead of pushing risk down to the least resourced partner.',
    linkedin: 'https://uk.linkedin.com/in/smsegal',
    photo: 'assets/guest-sabrina.jpg', photoW: 440, photoH: 440,
    epN: 8, epSlug: 'rethinking-risk-management'
  },
  {
    name: 'Vanessa Self',
    slug: 'vanessa-self',
    live: '#8C2F45', // plays /assets/living/people/<slug>.mp4 over <slug>.jpg on the About pages
    role: 'Project Director, the Impact Alliance',
    bio: 'Leads the Impact Alliance, the collaboration between CARE, Mercy Corps, and Save the Children, after fifteen years at Save the Children in global and technical leadership roles, most recently as Director of Regional and Multi-Country Programmes, with earlier food security and livelihoods work for CARE in the Sahel. On the show she was honest about how much harder collaboration is than the slogans suggest, and described an alliance that is practising its way into the future of INGOs rather than theorising about it.',
    linkedin: 'https://www.linkedin.com/in/vanessa-self-7155aa15a/',
    photo: 'assets/guest-vanessa.jpg', photoW: 440, photoH: 440,
    epN: 10, epSlug: 'inside-the-impact-alliance'
  },
  {
    name: 'Susan le Jeune d\'Allegeershecque',
    slug: 'susan-le-jeune-d-allegeershecque',
    live: '#A97A14', // plays /assets/living/people/<slug>.mp4 over <slug>.jpg on the About pages
    role: 'Secretary General, St John International',
    bio: 'Secretary General of St John International, the London office at the centre of the St John federation, after more than thirty years in the British diplomatic service, latterly as High Commissioner to Canada. On the show she described an organisation that never had to localise because it was locally led by design, and was candid about holding a loose federation together by cooperation rather than coercion, and about the joy of leading without control.',
    linkedin: 'https://uk.linkedin.com/in/susan-le-jeune-d-allegeershecque-35b78659',
    photo: 'assets/guest-susan.jpg', photoW: 440, photoH: 440,
    epN: 11, epSlug: 'collaboration-over-control'
  },
  {
    name: 'Ahmed Ibrahim',
    slug: 'ahmed-ibrahim',
    live: '#2B5140', // plays /assets/living/people/<slug>.mp4 over <slug>.jpg on the About pages
    role: 'Twenty years in the NGO sector in East Africa',
    bio: 'Has worked in the NGO sector in East Africa for close to twenty years, across the UN, international organisations, consultancies, universities and government work as a consultant. On the show he described leading through the cuts from the place where decisions made at headquarters meet the work in the field, named justification fatigue, and argued that trust is expensive.',
    linkedin: 'https://www.linkedin.com/in/ahmed-ibrahim-23a60718/',
    photo: 'assets/guest-ahmed.jpg', photoW: 440, photoH: 440,
    epN: 13, epSlug: 'the-justification-fatigue'
  },
  {
    name: 'Yuriy Boyechko',
    slug: 'yuriy-boyechko',
    live: '#6B4A6D', // plays /assets/living/people/<slug>.mp4 over <slug>.jpg on the About pages
    role: 'Founder and CEO, Hope for Ukraine',
    bio: 'Leads a humanitarian organisation that has worked on the ground in Ukraine since 2016, and is the author of the forthcoming book Defiant Hope: Ordinary Lives, Extraordinary Courage, and the Fight for Ukraine. On the show he described an organisation run through operations, volunteers and its own technology, and told the story of a woman who works with them in Kherson and whose answer is always: if not us, then who?',
    linkedin: 'https://www.linkedin.com/in/yuriy-boyechko/',
    website: 'https://hfu.org/',
    photo: 'assets/guest-yuriy.jpg', photoW: 440, photoH: 440,
    epN: 14, epSlug: 'a-moral-story'
  }
];

// Real channel stats · updated from the YouTube channel
// Home page headline numbers as of 2026-12-23, the same as the Audience reach page (thesectordebrief.com/#audience):
// listeners and viewers across YouTube, the podcast feed and Google Search, and the countries they were in.
const STATS = {
  episodes: EPISODES.length,
  views: '158,955',
  countries: 106
};

// The First Ten: a film cut from the first ten episodes, marking 100,000 viewers and listeners.
// Not an episode (it does not join EPISODES, the archive count, or the episode schema); it has its own feature on the Episodes page.
const FILM = {
  id: 'oc6JpmMzj1o',
  title: 'Ten Episodes. 100,000 Viewers and Listeners. One Platform.',
  name: 'The First Ten',
  date: '2026-09-12',
  duration: '22 min',
  milestone: '100,000',
  description: 'A film cut from the first ten episodes of The Sector Debrief, made to mark 100,000 viewers and listeners. Twenty-two minutes of the conversations that got us here: the vision, the system, risk, identity, trust, growth, the future, in the voices of the hosts and the guests who said them.',
  thumb: 'assets/first-ten.jpg'
};


// ─── Node export shim ────────────────────────────────────────
// In browsers, this block is silently a no-op (module is undefined).
// In Node (sync script + tests), this lets `require('./data.js')`
// pull the live data. Doesn't affect runtime behaviour at all.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PLATFORMS, episodeOn, EPISODES, QUOTES, BLOG_POSTS, TRANSLATIONS, HOSTS, GUESTS, STATS, FILM };
}
