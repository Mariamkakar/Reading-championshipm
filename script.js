const competitors = [
  {
    name: "Mariam",
    books: ["Book A", "Book B", "Book C"],
    totalPages: [200, 150, 170],
    pagesRead: [200, 120, 140],
  },
  {
    name: "Malik", // FIXED (was Name)
    books: ["Book P", "Book Q", "Book R"],
    totalPages: [300, 260, 200],
    pagesRead: [280, 200, 190],
  },
  {
    name: "Sadaf",
    books: ["Book L", "Book M", "Book N"],
    totalPages: [150, 180, 220],
    pagesRead: [120, 150, 200],
  },
  {
    name: "Johan",
    books: ["Book 1", "Book 2", "Book 3"],
    totalPages: [100, 200, 300],
    pagesRead: [80, 150, 250],
  },
];

for (let c of competitors) {
  console.log(`Competitor: ${c.name} is ready to take on the challenge!`);
}
function calculateProgress(pagesRead, totalPages) {
  return (pagesRead / totalPages) * 100;
}

function calculateTotalPagesRead(pagesReadArray) {
  let total = 0;
  for (let pages of pagesReadArray) {
    total += pages;
  }
  return total;
}

function calculateCompletionRate(pagesReadArray, totalPagesArray) {
  let totalPercent = 0;
  for (let i = 0; i < pagesReadArray.length; i++) {
    totalPercent += calculateProgress(pagesReadArray[i], totalPagesArray[i]);
  }
  return totalPercent / pagesReadArray.length;
}

function awardPoints(totalPages, completionRate) {
  return totalPages + completionRate * 2;
}
let leaderboard = [];

for (let c of competitors) {
  let totalPagesRead = calculateTotalPagesRead(c.pagesRead);

  let completionRate = calculateCompletionRate(c.pagesRead, c.totalPages); // FIXED spelling

  let score = awardPoints(totalPagesRead, completionRate);

  leaderboard.push({ name: c.name, score: score });

  let title = "";

  if (totalPagesRead >= 400) {
    title = "Reading Star";
  } else if (totalPagesRead >= 250) {
    title = "Dedicated Reader";
  } else {
    title = "Rising Reader";
  }

  console.log("=====Cometitor Results=====");
  console.log(`${c.name}`);
  console.log(` Pages Read: ${totalPagesRead}`);
  console.log(`Completion: ${completionRate.toFixed(2)}%`);
  console.log(`Score: ${score.toFixed(2)}`);
  console.log(`Title: ${title}`);
}
let winner = leaderboard[0];

for (let i = 1; i < leaderboard.length; i++) {
  if (leaderboard[i].score > winner.score) {
    winner = leaderboard[i];
  }
}
console.log("=====Cometitor Results=====");
console.log(
  `🏆 Champion of the Reading Championship: ${winner.name} with ${winner.score.toFixed(2)} points!
`,
);
