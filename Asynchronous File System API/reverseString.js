// Review JS Functions
function reverseText(text){ 
  //function code to reverse the words in text 
 let textArray = text.replace('\n', ' \n ').split(' ');
 let reverseArray = textArray.reverse();
 let reverseTxt = reverseArray.join(' ');
 return reverseTxt.replace(' \n ', '\n');
} 
let testText = 'This is a test String\nThis is a second String'; 
console.log(`Original Text:\n${testText}`); 
console.log(`Reversed Text:\n${reverseText(testText)}`); 

