export type Racer = {
  id: number;
  name: string;
  department: string;
  interest?: string;
  tagline: string;
  intro: string;
  racing: string[];
  overtake: string;
  victory: string;
  defeat: string;
  color: string;
  initials: string;
};

export const racers: Racer[] = [
  {
    id: 1, name: 'Pushpendra Sir', department: 'Botany', tagline: 'The Root Uprooter',
    intro: 'Beta, plants ki growth aur opponents ki downfall dono dekhte hain!',
    racing: ['Ab tumhari growth permanently uproot hone wali hai!', 'Photosynthesis chhodo, acceleration dekho!'],
    overtake: 'Side ho jao, botanical takeover ho raha hai!',
    victory: 'Aaj competition ki growth ruk gayi!',
    defeat: 'Lagta hai aaj weeds zyada grow kar gaye!',
    color: '#71d68b', initials: 'PS'
  },
  {
    id: 2, name: 'Avi Sir', department: 'Mathematics', tagline: 'The Equation Expert',
    intro: 'Race ka result pehle hi calculate kar liya hai!',
    racing: ['Tumhari speed ka derivative bhi zero hai!', 'Meri victory mathematically proven hai!'],
    overtake: 'Ye overtake nahi, calculated result hai!',
    victory: 'First position proved. Hence Proved!',
    defeat: 'Calculation mein kahin error aa gaya!',
    color: '#79a9ff', initials: 'AS'
  },
  {
    id: 3, name: 'Bhawna Mam', department: 'Chemistry', interest: 'Stock Market', tagline: 'The Bull-Market Racer',
    intro: 'Market ho ya race, entry hamesha perfect honi chahiye!',
    racing: ['Portfolio green, opponents red!', 'Aaj market aur race dono mein profit!'],
    overtake: 'Meri speed ka graph bullish ja raha hai!',
    victory: 'Perfect reaction! Portfolio bhi green!',
    defeat: 'Aaj market correction ho gaya!',
    color: '#e9a1ff', initials: 'BM'
  },
  {
    id: 4, name: 'Ravi Sir', department: 'Chemistry', interest: 'Stock Market', tagline: 'The Market Mover',
    intro: 'Market crash ho sakta hai, meri speed nahi!',
    racing: ['Tumhara stock bhi down aur rank bhi down!', 'Bull market meri speed jaisi hoti hai!'],
    overtake: 'Bear market tumhare liye, bull run mere liye!',
    victory: 'Aaj opponents ka portfolio red kar diya!',
    defeat: 'Market mein aaj loss ho gaya!',
    color: '#ffbd69', initials: 'RS'
  },
  {
    id: 5, name: 'Ankit Sir', department: 'Physics', tagline: 'The Force Master',
    intro: 'Newton ka third law yaad hai? Action ka reaction milega!',
    racing: ['Velocity maximum, competition minimum!', 'Force lagao, warna peeche reh jaoge!'],
    overtake: 'F = ma... aur ab main aa gaya!',
    victory: 'Force lagaya aur first position paaya!',
    defeat: 'Friction ne aaj dhokha de diya!',
    color: '#ff7777', initials: 'AK'
  },
  {
    id: 6, name: 'Vivek Sir', department: 'Physics', tagline: 'The Acceleration King',
    intro: 'Meri acceleration dekhkar Newton bhi shock ho jayega!',
    racing: ['Momentum sambhalo, main aa raha hoon!', 'Acceleration ka asli meaning ab samjhe?'],
    overtake: 'Momentum mera, rear-view mirror tumhara!',
    victory: 'F = ma, aur victory meri!',
    defeat: 'Aaj acceleration thodi kam reh gayi!',
    color: '#76e5e0', initials: 'VS'
  },
  {
    id: 7, name: 'Abhishek Sir', department: 'Student Support Team', tagline: 'Support on Track',
    intro: 'Beta, problem kya hai? Race mein bhi support chahiye?',
    racing: ['Your complaint has been registered!', 'Overtaking request approved!'],
    overtake: 'Your overtaking request is now approved!',
    victory: 'Your query has been resolved. Rank 1 confirmed!',
    defeat: 'Your complaint is under review!',
    color: '#f0d36d', initials: 'AB'
  },
  {
    id: 8, name: 'Uttkarsh Sir', department: 'Coordinator', tagline: 'The Race Coordinator',
    intro: 'Sab racers apni position maintain karein!',
    racing: ['Race meri supervision mein hai!', 'Discipline maintain karo, racers!'],
    overtake: 'Please maintain lane discipline. Overtake in progress!',
    victory: 'Race successfully coordinated. First position approved!',
    defeat: 'Race rescheduled for better performance!',
    color: '#b4a0ff', initials: 'US'
  }
];
