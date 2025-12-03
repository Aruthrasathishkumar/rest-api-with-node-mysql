// Getting Ready to Handle the GET Method
let weekdays = ['Saturday', 'Sunday', 'Monday','Tuesday','Wednesday'];
weekdays.push('Thursday', 'Friday');
console.log(weekdays);
workdays = weekdays.splice(2);
console.log(workdays);
let str1 = workdays.map((element, index)=>{
  return `${index + 1}) ${element}`;
}).join('\n');
console.log(str1);
workdays.splice(4,1);
let str2 ='';
workdays.forEach((element, index)=>{
  str2 += `${index + 1}) ${element}\n`;
});
console.log(str2);