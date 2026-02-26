const player = {
    name: "De Bruyne",
    position : "MidFielder",
    goals : 8,
    assists : 25,
    mathesPlayed : 35,
};
function addPerformanceScore (player){
    const hieuSuat = (player.goals + player.assists)/player.mathesPlayed;
    player. performancePerMatch = hieuSuat;
    if (player.performancePerMatch >= 1) {
        player.isKeyPlayer = true;
    } else {
        player.isKeyPlayer = false;
    }
}
addPerformanceScore(player);
console.log("Player sau khi thêm vào",player);
