const players = [
    { name: "Messi", position: "Forward", age: 36, goals: 25, assists: 15, matches: 34, yellowCards: 2 },
    { name: "Ronaldo", position: "Forward", age: 39, goals: 30, assists: 10, matches: 38, yellowCards: 4 },
    { name: "Neymar", position: "Forward", age: 32, goals: 18, assists: 20, matches: 32, yellowCards: 3 },
    { name: "De Bruyne", position: "Midfielder", age: 33, goals: 8, assists: 25, matches: 35, yellowCards: 1 },
    { name: "Kante", position: "Midfielder", age: 33, goals: 2, assists: 5, matches: 30, yellowCards: 2 },
    { name: "Van Dijk", position: "Defender", age: 33, goals: 5, assists: 3, matches: 33, yellowCards: 2 },
    { name: "Alisson", position: "Goalkeeper", age: 31, goals: 0, assists: 1, matches: 37, yellowCards: 0 }
];
function generateRankingReport(minMatches, players){
    const filterPlayer = players.filter((player)=>{
        return player.matches <=minMatches;
    });
    const ranking = filterPlayer.map((player,index)=>{
        const performanceScore = (player.goals + player.assists)/player.matches;
        const efficiencyScore = performanceScore - (player.yellowCards / player.matches) * 10;
        return {
            performanceScore: Number(performanceScore.toFixed(2)),
            efficiencyScore: Number(efficiencyScore.toFixed(2)),
            originalIndex: index;
        }
    });
    ranking.sort((a,b) =>{
        if(b.efficiencyScore !== a.efficiencyScore){
            return b.efficiencyScore - a.efficiencyScore;
        }
        if(b.performanceScore !== a.performanceScore){
            return b.performanceScore - a.performanceScore;
        }
        if(b.goals !== a.goals){
            return b.goals - a.goals;
        }
        return a.originalIndex - b.originalIndex;
    )};
}
const ranking = generateRankingReport(30, players);
console.log(ranking);