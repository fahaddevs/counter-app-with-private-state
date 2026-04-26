'use strict';

function createCounter(maxValue){
  let count = 0;

  return {
    increment(){
      if(count < maxValue) {
        count++;
      } else {
        console.log("Max limit exceed");
      }
      return count;
    },
    decrement(){
      if (count > 0) {
        count--;
      }
      return count;
    },
    reset(){
      count = 0;
      return count;
    }
  }
}

const counter = createCounter(10);

const count = document.getElementById('count');
const increment = document.getElementById('increment-btn');
const decrement = document.getElementById('decrement-btn');
const reset = document.getElementById('reset-btn');

increment.addEventListener("click", () => {
  count.textContent = counter.increment();
});

decrement.addEventListener("click", () => {
  count.textContent = counter.decrement();
});

reset.addEventListener("click", () => {
  count.textContent = counter.reset();
})