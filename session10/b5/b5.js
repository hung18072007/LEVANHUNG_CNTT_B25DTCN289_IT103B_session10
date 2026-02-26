const teamHistory = [
    {
        name: "Messi",
        position: "Forward",
        nationality: "Argentina",
        seasons: {
            "2022-2023": { matches: 34, goals: 21, assists: 14, yellowCards: 2 },
            "2023-2024": { matches: 37, goals: 25, assists: 15, yellowCards: 2 },
            "2024-2025": { matches: 28, goals: 18, assists: 12, yellowCards: 1 }
        }
    },
    {
        name: "Ronaldo",
        position: "Forward",
        nationality: "Portugal",
        seasons: {
            "2022-2023": { matches: 38, goals: 28, assists: 8, yellowCards: 5 },
            "2023-2024": { matches: 35, goals: 30, assists: 10, yellowCards: 4 },
            "2024-2025": { matches: 30, goals: 22, assists: 9, yellowCards: 3 }
        }
    }
];
function generatePlayerSeasonReport(playerName, teamHistory){

    const findPlayer = teamHistory.find((players)=>{
        return player.name=== playerName;
    });
    if (!findPlayer ) {
        alert(`Ko tìm thấy cầu thủ  ${playerName}`)
    }
    let totalMatches = 0 ;
    let totalGoal = 0;
    let totalAssists = 0;
    let totalYellowCard = 0;
    let bestSeason = "";
    let maxGoal = 0;
    for (let seasons in findPlayer.season) {
        const seasonData = foundPlayer.seasons[season];
        totalMatches +=findPlayer.matches;
        totalGoals += seasonData.goals;
        totalAssists += seasonData.assists;
        totalYellowCards += seasonData.yellowCards;

        if (seasonData.goals > maxGoals) {
            maxGoals = seasonData.goals;
            bestSeason = season;
        }
    }
    return {
        name: foundPlayer.name,
        position: foundPlayer.position,
        nationality: foundPlayer.nationality,
        careerStats: {
            totalMatches: totalMatches,
            totalGoals: totalGoals,
            totalAssists: totalAssists,
            totalYellowCards: totalYellowCards,
            averageGoalsPerMatch: Number((totalGoals / totalMatches).toFixed(2)),
            averageAssistsPerMatch: Number((totalAssists / totalMatches).toFixed(2)),
            bestSeason: {
                season: bestSeason,
                goals: foundPlayer.seasons[bestSeason].goals,
                assists: foundPlayer.seasons[bestSeason].assists
            }
        }
    };
}
let keyword = prompt("Nhập tên cầu thủ cần tìm");

const find = generatePlayerSeasonReport(keyword, teamHistory);
console.log(find);