const players = [
    { name: "Messi", years: 18, salary: 100 },
    { name: "Ronaldo", years: 20, salary: 95 },
    { name: "Neymar", years: 12, salary: 90 },
    { name: "Mbappe", years: 7, salary: 85 },
    { name: "Haaland", years: 5, salary: 80 },
    { name: "Modric", years: 22, salary: 70 },
    { name: "Benzema", years: 19, salary: 75 }
];
function analyzeSalary(minYears, teamPlayers){
    const minYearsPlayer = teamPlayers.filter((players)=>{
        return players.years >= minYears;
    })
    let  salary = 0;
    for(let i = 0; i<minYearsPlayer.length;i++){
        salary += minYearsPlayer[i].salary;
    }
    let maxSalaryPlayer =  minYearsPlayer[0];
    let minSalaryPlayer = minYearsPlayer[0];
    for(let i = 0;i <minYearsPlayer.length;i++){
        if(minYearsPlayer[i].salary > maxSalaryPlayer.salary){
            maxSalaryPlayer = minYearsPlayer[i];
        }
        if(minYearsPlayer[i].salary < minSalaryPlayer.salary){
            minSalaryPlayer = minYearsPlayer[i];
        }
    }
    return{
        players:minYearsPlayer,
        totalSalary:salary,
        highestPaid : maxSalaryPlayer,
        lowesPaid : minSalaryPlayer,
    }
}
const result = analyzeSalary(10, players);
console.log(result);