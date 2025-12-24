const myObject = { x: 22, y: true, z: "bc" };
for (const key in myObject) {
  console.log(`${key}: ${myObject[key]}`);
}

