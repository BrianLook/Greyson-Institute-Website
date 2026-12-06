const monthGuide = {
  src: "/exam-practice/knuckle-months.webp",
  alt: "Left fist, from the pinky: January on a knuckle, February in a dip, March up, April down, May up, June down, July up. Jump to the right index knuckle for August, then September down, October up, November down, December up.",
};

const lessons = [
  {
    title: "The neighbor wants a million",
    alt: "The seller polishes his pineapple mailbox.",
    quote: "“My neighbor wants a million. I have the same mailbox.”",
    pages: [
      {
        lead: "Look for a price someone actually paid.",
        detail:
          "One bungalow is listed for $1 million. Another sold last week for $320,000. Start with the sale. The listing tells us what someone hopes to get.",
        note: "Search clue 1 · Sold recently",
        next: "Which sale would you use?",
      },
      {
        lead: "Now compare homes a buyer might choose between.",
        detail:
          "Two homes sold last week. One is a similar bungalow on this street. The other is a waterfront mansion. Our buyer would cross-shop the bungalow, so its sale tells us more.",
        note: "Recent sale + similar home and location = a useful comparable sale.",
        next: "Try a different home",
      },
      {
        lead: "You’re pricing a two-bedroom condo. Which record would you pull first?",
        detail:
          "The units in this example have similar interiors. Look for the strongest starting point.",
        choices: [
          "A similar unit in the building, listed yesterday",
          "A similar unit in the building, sold last week",
          "A penthouse twice the size, sold last week",
        ],
        right: 1,
        why: [
          "That unit is still for sale. Can you find a finished sale in the same building?",
          "",
          "That sale gives you a price, but the penthouse is twice the size. Which sold home is closer to yours?",
        ],
        win: "A recent sale in the same building, with similar features, gives you a useful comparable. Exam term: sales comparison approach.",
        hint: "First find the completed sales. Then pick the closest match.",
      },
    ],
  },
  {
    title: "The seller texted back",
    alt: "The buyer studies a text beside a stack of moving boxes.",
    quote: "“The seller said yes to the price. Can I book the movers?”",
    pages: [
      {
        lead: "Put the offer and the reply side by side.",
        detail:
          "Read each promise. The $300,000 stayed the same. The closing moved from June 1 to June 15. That one change gives the buyer a new decision.",
        note: "Buyer offered · $300,000, June 1     /     Seller proposes · $300,000, June 15",
        next: "What is that called?",
      },
      {
        lead: "A reply that proposes a changed deal is a counteroffer.",
        detail:
          "Tell the buyer, “The seller wants two more weeks. Does June 15 work for you?” Now the buyer can decide whether to accept the new terms.",
        note: "Compare the price, the dates, and what’s included.",
        next: "Try a different reply",
      },
      {
        lead: "Your offer includes the patio furniture. The seller replies, “Same price and date, but I’m keeping the chairs.” What happened?",
        choices: [
          "The seller accepted every term",
          "The seller made a counteroffer",
        ],
        right: 1,
        why: [
          "Read the furniture line again. Could the buyer still count on getting the chairs?",
          "",
        ],
        win: "Counteroffer. The price and date match, but the furniture term changed. Your buyer gets to decide.",
        hint: "Compare what the buyer asked to receive with what the seller is offering.",
      },
    ],
  },
  {
    title: "Wait, didn’t the seller already pay?",
    alt: "The buyer points to a calendar as her agent looks at the bill.",
    quote: "",
    pages: [
      {
        lead: "You’re buying Sam’s house on June 21.",
        detail:
          "On June 1, Sam paid the homeowners association (HOA) $300. That payment covers the whole month, including the days after the house becomes yours.",
        note: "June HOA receipt · Paid by Sam · Balance $0",
        next: "Who gets paid back?",
      },
      {
        lead: "One bill covered two people’s days.",
        detail:
          "You become the owner on June 21. Sam’s payment covered the rest of June, including the days the house is yours. Who should get that part of the money back?",
        choices: ["Sam, the seller", "The HOA"],
        right: 0,
        why: [
          "",
          "Look at the receipt. The HOA already has all $300. Who used his own money to cover your days?",
        ],
        win: "Sam, the seller! He already paid the HOA for all of June. At closing, you pay him back for the days that are yours.",
        hint: "Think about whose money paid the bill on June 1.",
        next: "Who covers closing day?",
      },
      {
        heading: "Who covers closing day?",
        lead: "You and Sam close on June 21. That’s the day the sale goes through.",
        detail:
          "You get the keys that day. Your moving truck comes on June 25.",
        note: "Your agreement with Sam says he covers the HOA dues through the day before closing. You cover the days after that.",
        prompt: "Whose share includes June 21?",
        choices: ["Sam’s share", "My share as the buyer"],
        right: 1,
        why: [
          "The day before June 21 is June 20. That’s the last day Sam agreed to cover. Who covers the next day?",
          "",
        ],
        hint: "Find Sam’s last day in the agreement. Your first day comes next.",
        win: "June 21 is yours. Sam’s share ends June 20, so you pay him back starting June 21. Moving in on the 25th doesn’t change your agreement.",
        next: "Find my first day on the calendar",
      },
      {
        lead: "Tap the first day you pay for.",
        detail:
          "Sam covers June 1–20. Tap the next date to mark where your share starts.",
        calendar: "owners",
        define: true,
        next: "How many days are in June?",
        win: "June 21 is day one. Sam covered that day for you, so it counts toward what you pay him back.",
      },
      {
        heading: "Count the months on your knuckles",
        lead: "Sam paid $300 for all of June. How many days does that cover?",
        detail:
          "Hold your fists together, knuckles up. Start at your left pinky with January. Say one month at each bump or dip until you reach June.",
        illustration: monthGuide,
        note: "Knuckles mean 31 days. Dips mean 30, except February: 28 days, or 29 in a leap year.",
        choices: ["28 days", "30 days", "31 days"],
        right: 1,
        why: [
          "February is the short month. Keep counting to the dip between May and July.",
          "",
          "May and July sit on knuckles. June sits in the dip between them. How many days does that dip mean?",
        ],
        hint: "Say it out loud: January up, February down, March up, April down, May up, June down.",
        win: "June lands in a dip. That gives you 30 days to split Sam’s $300 across.",
        next: "Find the cost of one day",
      },
      {
        lead: "Each day costs $10.",
        detail:
          "Sam paid $300 for all 30 days of June. That’s $300 ÷ 30 days = $10 per day. The calendar shows that daily cost in every square.",
        calendar: "month",
        next: "Count my days",
      },
      {
        lead: "Start with the 21st and count it as day one.",
        detail:
          "Each tap adds one of your days and another $10. Stop when you reach June 30.",
        calendar: "count",
        next: "Settle up with Sam",
      },
      {
        lead: "You pay Sam back $100 at closing.",
        detail:
          "Your ten days cost $100. That leaves Sam paying $200 for his twenty days. The HOA already received the full $300.",
        note: "In July, you own the house all month. You pay the full $300 directly to the HOA.",
        next: "What if I sell the house later?",
      },
      {
        lead: "A few years later, you’re the seller.",
        detail:
          "You’ve paid all of June’s dues. This time, a new buyer takes over on June 25 and their share starts that day. Who gets paid back at closing?",
        choices: ["I pay the new buyer", "The new buyer pays me"],
        right: 1,
        why: [
          "You already paid for their days. Think back to Sam. Whose place are you in now?",
          "",
        ],
        win: "You get paid back. You’re the one who covered the new buyer’s days.",
        hint: "Picture your own name on the paid receipt.",
        next: "Try the math as the seller",
      },
      {
        heading: "What does one day cost?",
        lead: "You paid $150 in HOA dues for June.",
        detail:
          "Give every day the same share. Try putting $1 on each of the 30 days.",
        calendar: "deal",
        whenSplit: {
          heading: "One day costs $5.",
          lead: "Your $150 covered all 30 days of June.",
          detail: "",
          calendar: "one",
          choices: ["$5", "$150"],
          right: 0,
          why: [
            "",
            "The $150 covered every square. How much is on June 30 alone?",
          ],
          win: "One square, one day, $5 back to you.",
          hint: "Read the amount on the marked square.",
          next: "Next: What if the buyer owns the house for six days?",
          prompt:
            "You sell the house on June 30. The buyer owes you for that day only. How much do they pay you back?",
        },
      },
      {
        lead: "How much does the new buyer pay you back?",
        detail:
          "Their first day is June 25. Count each marked date through June 30. Each is worth $5.",
        calendar: "practice",
        choices: ["$25", "$30", "$150"],
        right: 1,
        why: [
          "Count the 25th itself. It is the buyer’s first day.",
          "",
          "That covers all of June. Count only the buyer’s marked dates.",
        ],
        win: "Six days at $5 means the buyer pays you back $30. That’s proration, and you’ve now seen it from both sides.",
        hint: "Count June 25, 26, 27, 28, 29 and 30. Add $5 for each date.",
      },
    ],
  },
];
lessons.push({
  title: "The $649 HOA challenge",
  alt: "",
  quote: "",
  pages: [
    {
      heading: "What if Sam covers closing day?",
      lead: "This time you close on June 23. Sam has paid the $649 HOA bill for June.",
      note: "In this example, you both agree Sam will cover the dues through closing day.",
      prompt: "Which day do you start paying Sam back for?",
      choices: ["June 23", "June 24"],
      right: 1,
      why: ["Sam agreed to cover June 23 himself. Which date comes next?", ""],
      hint: "Find the last day Sam covers, then move forward one day.",
      win: "June 24. This agreement gives June 23 to Sam. On an exam, look for who gets closing day before you count.",
      next: "Count my days",
    },
    {
      heading: "How many days are yours?",
      lead: "Your first day is June 24.",
      detail:
        "Your agreement says Sam covers dues through June 23. Start with the next day and count through June 30.",
      dates: true,
      choices: ["6 days", "7 days"],
      right: 1,
      why: [
        "Start with the 24th as day one. Count each square, including the 30th.",
        "",
      ],
      hint: "Touch each of the seven date squares once.",
      win: "Seven days. Sam covered those seven days for you.",
      next: "Find the price of one day",
    },
    {
      heading: "What does one day cost?",
      lead: "Spread $649 evenly over June’s 30 days.",
      detail:
        "Tap Open calculator. Enter 649 ÷ 30 =. Which number looks like your display?",
      calc: "649 ÷ 30 =",
      choices: ["21.6333…", "92.7142…"],
      right: 0,
      why: [
        "",
        "That uses the seven buyer days as the divisor. First spread the full bill over all 30 days.",
      ],
      hint: "Enter the whole bill, tap ÷, enter all 30 days, then tap =.",
      win: "One day costs about $21.63. Keep the extra digits on the calculator until you finish.",
      next: "Work out my seven days",
    },
    {
      heading: "How much do you pay Sam back?",
      lead: "You owe seven days at the daily price.",
      detail:
        "Your daily rate is ready in the calculator. Tap × 7 =, then close it. Enter the result rounded to the nearest cent.",
      calc: "649 ÷ 30 × 7 =",
      money: true,
      hint: "The calculator gives 151.4333… Keep two digits after the decimal. The next digit is 3, so the cents stay the same.",
      win: "$151.43 back to Sam. You split the monthly bill into days, counted your seven days and rounded once at the end.",
      next: "Back to the HOA story",
    },
  ],
});
lessons.push({
  title: "Who pays for June 12?",
  alt: "",
  quote: "",
  pages: [
    {
      heading: "Who pays for June 12?",
      lead: "You’re buying a house. The sale closes June 12. You and the seller agree that closing day counts as the seller’s day for property taxes.",
      detail:
        "That means the seller pays for June 1 through June 12, including the 12th. Your share starts the next day. The seller already paid the tax collector for all of June ($600), so at closing you pay the seller back for just your days.",
      prompt: "Use your knuckles. How many days does that $600 cover?",
      illustration: monthGuide,
      choices: ["30 days", "31 days"],
      right: 0,
      why: [
        "",
        "Find May on a knuckle. June is in the next dip. Only February is the extra-short dip.",
      ],
      hint: "Start with January on your left pinky knuckle. June lands in the dip just before July.",
      win: "June has 30 days. That’s the whole month the $600 covers.",
      next: "Find the buyer’s first day",
    },
    {
      heading: "Whose day is the 12th?",
      lead: "The seller’s last tax day is June 12. You start paying for the house’s taxes the next day.",
      prompt: "What’s the first day you pay the seller back for?",
      choices: ["June 12", "June 13"],
      right: 1,
      why: [
        "The seller already covers the 12th as their own day. Move forward one date.",
        "",
      ],
      hint: "Say the seller’s last date out loud. Now say the very next date.",
      win: "June 13. The seller covers June 1–12. The buyer covers June 13–30.",
      next: "Count the buyer’s days",
    },
    {
      heading: "How many days are the buyer’s?",
      lead: "June has 30 days. The first 12 belong to the seller.",
      prompt: "Take those 12 away. How many days are left?",
      choices: ["17 days", "18 days", "19 days"],
      right: 1,
      why: [
        "June 13 counts as a full day, too. Try 30 minus 12.",
        "",
        "That would count June 12 for the buyer as well. The seller covers that day.",
      ],
      hint: "Thirty days minus ten leaves twenty. Take away two more.",
      win: "18 days. The seller’s 12 and the buyer’s 18 add back up to 30.",
      next: "Price one day",
    },
    {
      heading: "What does one day cost?",
      lead: "June’s $600 covers 30 days. Split it evenly.",
      choices: ["$20 a day", "$50 a day"],
      right: 0,
      why: [
        "",
        "Twelve is the seller’s day count. The $600 covers all 30 days, so divide by 30.",
      ],
      hint: "If 3 days cost $60, what does 1 day cost?",
      win: "$600 ÷ 30 = $20 per day. Now you have a price for each of the buyer’s days.",
      next: "Pay the seller back",
    },
    {
      heading: "How much does the buyer owe the seller?",
      lead: "The seller prepaid the taxes. The buyer owes 18 days at $20 each.",
      choices: ["$240", "$360", "$600"],
      right: 1,
      why: [
        "That covers the seller’s 12 days. Multiply $20 by the buyer’s 18 days.",
        "",
        "That covers all 30 days. The buyer only owes for 18 of them.",
      ],
      hint: "Ten days cost $200. Eight more days cost $160. Add them together.",
      win: "At closing, you pay the seller back $360 for your 18 days. That leaves the seller paying $240 for their 12 days. The tax collector already has the full $600.",
      next: "Back to the HOA story",
    },
  ],
});
lessons.push({
  title: "Who gets closing day?",
  alt: "The buyer points to a calendar while the agent checks the paperwork.",
  quote: "",
  pages: [
    {
      heading: "Can we make it June 12?",
      lead: "You want to buy Sam’s house. You ask, “Can we schedule the closing for June 10?” Sam says, “I need two more days to pack.”",
      detail: "June 12 works for both of you. Your agent writes June 12 in the contract, the written deal you and Sam sign. The day the sale goes through is called closing day.",
      prompt: "Who agreed on June 12?",
      choices: ["Sam and me", "Our real estate agents", "The person handling the closing"],
      right: 0,
      why: [
        "",
        "Your agent wrote the date down. Who asked for the 10th, and who asked for two more days?",
        "The closer can arrange the appointment. Who agreed on the date for the sale?",
      ],
      hint: "Either of you could suggest a date. It became part of the deal when both of you agreed.",
      win: "You and Sam picked the date together. Now you both know when to have the money and paperwork ready.",
      next: "What about that day’s taxes?",
    },
    {
      heading: "Two pencils. One calendar square.",
      lead: "It’s June 12. Sam hands you the keys at noon. Picture one square on a calendar for each day of property taxes.",
      detail: "Sam colors his days blue. You color yours green. You need one color for the 12th so that day gets counted exactly once.",
      prompt: "Where should the closer look to see which color goes on June 12?",
      choices: ["The clock above the key hook", "The contract Sam and I signed"],
      right: 1,
      why: ["The clock tells you when you got the keys. Which document tells you how you and Sam agreed to split the bill?", ""],
      hint: "The bill is split by whole days. Look for the line in your deal that says when Sam’s share ends or yours begins.",
      win: "Your contract gives the closer the rule. Often it’s already printed on the form you both sign. The closer uses it to work out each person’s share. That daily split is called proration.",
      next: "Color the June 12 square",
    },
    {
      heading: "Who gets the June 12 square?",
      lead: "You and Sam open your contract. Here’s the line about taxes for this sale.",
      note: "Your agreement says, “The seller pays property taxes through June 12.”",
      prompt: "Who colors June 12?",
      choices: ["Sam colors it blue", "I color it green", "We each color half"],
      right: 0,
      why: [
        "",
        "Look at “through June 12.” Sam agreed to cover that date too. Your first day comes after it.",
        "Noon is when you get the keys. Your agreement divides this bill into whole days. Who covers the 12th?",
      ],
      hint: "Picture Sam circling his dates. “Through the 12th” means he circles the 12th too.",
      win: "Sam gets the June 12 square. His share ends on the 12th and yours starts on the 13th. Every day has someone to pay for it, and nobody pays twice.",
      next: "Who gets paid back?",
    },
    {
      heading: "Sam already paid. Now what?",
      lead: "Sam prepaid the taxes for all of June. Your first day is June 13.",
      prompt: "At closing, who gets money back for June 13–30?",
      choices: ["I do", "Sam does"],
      right: 1,
      why: ["Look at the receipt. Whose money covered your days before you bought the house?", ""],
      hint: "Imagine you paid for the whole month and someone else owed the last 18 days. Who would they pay back?",
      win: "Sam does. You pay him back for your 18 days. He already covered them when he paid the tax bill.",
      next: "Change one line in the agreement",
    },
    {
      heading: "Same keys. Same noon. One line changes.",
      lead: "This time the agreement says, “The buyer pays property taxes starting on closing day.” You still close June 12.",
      prompt: "What’s the first day you pay Sam back for?",
      choices: ["June 12", "June 13"],
      right: 0,
      why: ["", "June 13 was your first day in the first deal. This time your share starts on closing day. When do you close?"],
      hint: "Find the word “starting.” Circle that date and count it as day one.",
      win: "June 12. You cover June 12–30, which is 19 days. Changing that one line moved one day of taxes from Sam’s share to yours.",
      next: "Try the HOA story",
    },
  ],
});
export default lessons;
