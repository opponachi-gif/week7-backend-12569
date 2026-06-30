import { add } from './mathUtils.js';
import greet from './greet.js'
import { formatMoney } from './money.js'

const result = add(5, 10);
console.log(result);

const hi = greet(`สมชาย`);
console.log(hi);

const sum = formatMoney(100);
console.log(sum);
