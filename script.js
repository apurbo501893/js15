async function sleep() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(45);
    }, 1000);
  });
}

(async function main() {
  let a = await sleep();
  console.log(a);
  let b = await sleep();
  console.log(b);

  let ob = {
    a: 1,
    b: 2,
    c: 3,
  };
  let arr = [1, 4, 6];
  console.log(sum(...arr)); 


})();
