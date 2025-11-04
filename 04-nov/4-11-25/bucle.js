let lines = ['Bucle for:'];
for (let i=1;i<=5;i++) {
  lines.push('Iteración ' + i);
}
lines.push('\nBucle while:');
let j = 0;
while (j < 3) {
  lines.push('Vuelta ' + j);
  j++;
}
console.log(lines.join('\n'));
