
let players = [];
console.log(typeof players);

const player = {
  name: "De Bruyne",
  position: "Midfielder",
  goals: 8,
  assists: 25,
  matchesPlayed: 35,
};
console.log(`Tên: ${player.name}`)
console.log(`Vị trí: ${player.position}`)
console.log(`Bàn : ${player.goals}`)
console.log(`Kiến tạo mùa này: ${player.assists}`)

function addPerformanceScore(players){
let players1 = (player.goals + player.assists) / player.matchesPlayed;
console.log("Hiệu suất mỗi trận là: ", players1);

if(players1 >= 1.0){
    player.isKeyPlayer = true;
}else{
    player.isKeyPlayer = false;
}
    console.log(player);
}

addPerformanceScore(players);