const myObject = { x: 22, y: true, z: "ac" };
Object.keys(myObject).forEach(key => console.log(key, myObject[key]));
Object.values(myObject).forEach(value => console.log(value));
