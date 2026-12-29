//  2637. Promise Time Limit
 
// Given an asynchronous function fn and a time t in milliseconds, return a new time limited version of the input function. fn takes arguments provided to the time limited function.

// The time limited function should follow these rules:

// If the fn completes within the time limit of t milliseconds, the time limited function should resolve with the result.
// If the execution of the fn exceeds the time limit, the time limited function should reject with the string "Time Limit Exceeded".
 


type Fn = (...params: any[]) => Promise<any>;

const timeLimit = function(fn: Fn, t: number): Fn {

  return async function (...args: any[]) {

    return new Promise((delayresolve, reject) => {

      const timeoutId = setTimeout(() => {

        clearTimeout(timeoutId);
        reject("Time Limit Exceeded");
      }, t);

      fn(...args)
        .then((result) => {
          clearTimeout(timeoutId);
          delayresolve(result);
        })
        .catch((error) => {
          clearTimeout(timeoutId);
          reject(error);
        });
    });
  };
}