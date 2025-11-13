const bcrypt = require('bcrypt');

const generateUsers = async (num) => {
  const users = [];
  for (let i = 0; i < num; i++) {
    const role = Math.random() > 0.5 ? 'admin' : 'user';
    const passwordHash = await bcrypt.hash('coder123', 10);
    users.push({
      username: `user${i + 1}`,
      password: passwordHash,
      role: role,
      pets: [],
    });
     }
  return users;
};

const generatePets = (num) => {
  const pets = [];
  const petTypes = ['Dog', 'Cat', 'Bird', 'Fish'];
  for (let i = 0; i < num; i++) {
    pets.push({
      name: `Pet${i + 1}`,
      type: petTypes[Math.floor(Math.random() * petTypes.length)],
      age: Math.floor(Math.random() * 10) + 1,
    });
  }
  return pets;
};

module.exports = { generateUsers, generatePets };