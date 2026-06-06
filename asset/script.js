'use strict';

for(let i=0; i<10; i++) {
    console.log(`count ${i}`)
}

for(let u=5; u>0; u--) {
    console.log(`start ${u}`)
}

let k=0
while(k<5) {
    console.log(`i am happy ${k}`)
    k++
}

const gendercalc = function(female,male) {
    gender = male-female
    console.log(gender)
}
gendercalc(5,15)