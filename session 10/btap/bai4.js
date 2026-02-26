const players = [
  { name: "Messi", years: 18, salary: 100 },
  { name: "Ronaldo", years: 20, salary: 95 },
  { name: "Neymar", years: 12, salary: 90 },
  { name: "Mbappe", years: 7, salary: 85 },
  { name: "Haaland", years: 5, salary: 80 },
  { name: "Modric", years: 22, salary: 70 },
  { name: "Benzema", years: 19, salary: 75 },
];
function analyzeSalary(minYears, teamPlayers) {
  let totalSalary = 0;
  let highestPaid = null;
  let lowestPaid = null;

  for (let i = 0; i < teamPlayers.length; i++) {
    if (teamPlayers[i].years >= minYears) {
      totalSalary += teamPlayers[i].salary;
      if (highestPaid === null || teamPlayers[i].salary > highestPaid.salary) {
        highestPaid = teamPlayers[i];
      }
      if (lowestPaid === null || teamPlayers[i].salary < lowestPaid.salary) {
        lowestPaid = teamPlayers[i];
      }
    }
  }

  return {
    totalSalary: totalSalary,
    highestPaid: highestPaid,
    lowestPaid: lowestPaid
  };
}

console.log(analyzeSalary(10, players));
console.log(analyzeSalary(30, players));