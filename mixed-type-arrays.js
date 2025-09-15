let user1 = ['princessmanifest', 24, 'US', ['coding','math','volunteering']];
console.log(user1);
console.log(user1[0]);
console.log(user1[3][1]);

user1 = user1.fill(25,1,2);
console.log(user1);

user1 = user1.fill(['coding','math','volunteering','exercising'],3,4);
console.log(user1);


