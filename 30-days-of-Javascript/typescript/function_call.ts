//Allow One Function Call

// Given a function fn, return a new function that is identical to the original function except that it ensures fn is called at most once.

// The first time the returned function is called, it should return the same result as fn.
// Every subsequent time it is called, it should return undefined.
export {}

type Func<T, U> = (...args: T[]) => U;

function once<T, U>(fn: Func<T, U>): Func<T, U | undefined> {
  let hasBeenCalled = false;
  let result: U;

  return function (...args: T[]): U | undefined {
    if (!hasBeenCalled) {
      result = fn(...args);
      hasBeenCalled = true;
      return result;
    } else {
      return undefined;
    }
  }
}

 
let fn = (a: number, b: number, c: number) => (a + b + c);
let onceFn = once(fn);

console.log(onceFn(1, 2, 3));  
console.log(onceFn(2, 3, 6)); 