import { merge } from "./merge.ts";

// output [0, 1, 2, 3, 4, 5, 6, 8, 9]
console.log(merge([0, 4, 8], [9, 5, 1], [2, 3, 6]));
