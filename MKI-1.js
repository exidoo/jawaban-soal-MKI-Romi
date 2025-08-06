const data = [
  [0, 2, 3, 4, 6, 8, 9, 11, 13],
  [0, 3, 6, 8, 10, 11, 13],
  [0, 2, 4, 6, 9, 10, 11, 13],
  [0, 2, 3, 4, 6, 8, 10, 11, 13],
  [0, 2, 3, 4, 6, 8, 9, 11, 13],
];

const pola = (dataPola) => {
  const maxLength = 14;

  dataPola.forEach((row) => {
    let outputRow = '';
    for (let i = 0; i < maxLength; i++) {
      outputRow += row.includes(i) ? '- ' : 'x ';
    }
    console.log(outputRow);
  });
};

pola(data);
