const macOzeti = (evSahibiTakim, deplasmanTakimi) => {
  const ozet = [];
  let evSkor = 0;
  let deplasmanSkor = 0;

  for (let i = 1; i <= 4; i++) {
    evSkor += Math.floor(Math.random() * (26 - 12 + 1)) + 12;
    deplasmanSkor += Math.floor(Math.random() * (26 - 12 + 1)) + 12;
    ozet.push(`${i}. Periyot: ${evSahibiTakim} ${evSkor} - ${deplasmanTakimi} ${deplasmanSkor}`);
  }

  if (evSkor > deplasmanSkor) {
    ozet.push(`Maç Sonucu: ${evSahibiTakim} ${evSkor} - ${deplasmanSkor} kazandı`);
  } else if (evSkor < deplasmanSkor) {
    ozet.push(`Maç Sonucu: ${evSahibiTakim} ${evSkor} - ${deplasmanSkor} kaybetti`);
  } else {
    ozet.push(`Maç ${evSkor} - ${deplasmanSkor} ile uzatmalara gitti`);
  }

  return ozet;
};


module.exports = macOzeti;
