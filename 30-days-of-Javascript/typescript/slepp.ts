// //Given a positive integer millis, write an asynchronous function that sleeps for millis milliseconds. It can resolve any value.

// Note that minor deviation from millis in the actual sleep duration is acceptable.


async function sleep(millis: number): Promise<void> {
  return new Promise<void>((delayresolve, reject) => {
    if (typeof millis !== 'number' || isNaN(millis)) {
      reject(new Error('Invalid argument. Expected a number.'));
    } else {
      setTimeout(delayresolve, millis);
    }
  });
}

 console.log('Sleeping for 2 seconds...');
sleep(2000)
  .then(() => {
    console.log('Awake now!');
  })
  .catch((error) => {
    console.error('Error:', error.message);
  });