// Working with Events
const path = require('path');
const events = require('events');
//Check INVOCATION
if (process.argv.length !== 4 ){
    console.log(`Usage: ${path.basename(process.argv[1])}  ["word"] ["sentence"]`);
    return;
}
//create a new event object
const eventObj =  new events.EventEmitter();

//write the handler for the event
const eventHandler = (count, pos)=>{
    if (count ===1){
        console.log(`There is ${count} copy at position ${pos}`);
    } else if (count === 2){
        console.log(`There is a ${count}nd copy at position ${pos}`);
    }else if (count === 3){
        console.log(`There is a ${count}rd copy at position ${pos}`);
    }else{
        console.log(`There is a ${count}th copy at position ${pos}`);
    }
}

// Extract command-line arguments
const searchWord = process.argv[2]; // The word to search for
const sentence = process.argv[3];   // The sentence to search in

// Define the event name explicitly
const eventName = 'wordFound';

// Register the event handler
eventObj.on(eventName, eventHandler);

// Search for the word in the sentence
let pos = sentence.indexOf(searchWord);
let cnt = 0;
while (pos > -1) {
    cnt++;
    eventObj.emit(eventName, cnt, pos); // Emit the event with the explicit name
    pos = sentence.indexOf(searchWord, pos + 1);
}

console.log (`'${searchWord}' is found ${cnt} times`  );