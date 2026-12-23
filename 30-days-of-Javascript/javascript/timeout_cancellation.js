//  Timeout Cancellation

// Given a function fn, an array of arguments args, and a timeout t in milliseconds, return a cancel function cancelFn.

// After a delay of cancelTimeMs, the returned cancel function cancelFn will be invoked.

// setTimeout(cancelFn, cancelTimeMs)
// Initially, the execution of the function fn should be delayed by t milliseconds.

// If, before the delay of t milliseconds, the function cancelFn is invoked, it should cancel the delayed execution of fn. Otherwise, if cancelFn is not invoked within the specified delay t, fn should be executed with the provided args as arguments.

//soution

let cancellable = function(fn, args, t) {
    // call setTimeout, which is set to call fn after t amount of time
    var timeout = setTimeout(() =>
        fn(...args)
    , t)

    // define a clearTimeout
    var cancelFn = () => clearTimeout(timeout);

    // When/if we call the function, it will return cancelFn,
    // and since the return line calls (and consequentially executes)
    // cancelFn, timeout will be cancelled, thereby cancelling fn
    return cancelFn;
}
console.log(cancellable((a, b) => console.log(a + b), [1, 2], 1000)()) 