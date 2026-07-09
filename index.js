let saldo = ranking(10, 5);

function ranking (vit,derr){
    let total = vit - derr;
    let nivel;

    if (total < 0) {
        nivel = "Derrotado";
    } else if (total >= 0 && total <= 5) {
        nivel = "Ferro";
    } else if (total > 5 && total <= 10) {
        nivel = "Bronze";
    } else if (total > 10 && total <= 15) {
        nivel = "Prata";
    } else if (total > 15 && total <= 20) {
        nivel = "Ouro";
    } else if (total > 20 && total <= 25) {
        nivel = "Platina";
    } else if (total > 25 && total <= 30) {
        nivel = "Ascendente";
    } else if (total > 30 && total <= 35) {
        nivel = "Imortal";
    } else {
        nivel = "Radiante";
    }

    return nivel;
}