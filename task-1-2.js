// Первое

function func(a = 0) {
  function sum(b) {
    if (b !== undefined) {
      a += b;
    }
    return sum;
  }
  sum.valueOf = () => a;
  sum.toString = () => String(a);
  return sum;
}

console.log(+func());

// Второе
const str = 'one.two.three.four.five';
// let obj = str.split('.').reduceRight((val, key) => ({ [key]: val }), {});
function Obj(str, sep = '.', value = {}) {
  if (!str) {
    return value;
  }
  return str.split(sep).reduceRight((val, key) => ({ [key]: val }), value)
}

console.log(JSON.stringify(Obj(str), null, 2))