var sum_to_n_a = function(n) {
    // your code here
    let sum = 0;
const step = n >= 0 ? 1 : -1;


for (let i = step; step > 0 ? i <= n : i >= n; i += step) {
sum += i;
}


return sum;
};

var sum_to_n_b = function(n) {
    // your code here
    return n * (n + 1) / 2;
};

var sum_to_n_c = function(n) {
    // your code here
    if (n === 0) return 0;
if (n > 0) return n + sum_to_n_c(n - 1);
return n + sum_to_n_c(n + 1); 
};


console.log(sum_to_n_a(5));
console.log(sum_to_n_b(5));
console.log(sum_to_n_c(5));