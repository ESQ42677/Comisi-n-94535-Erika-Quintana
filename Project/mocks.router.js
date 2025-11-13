const express = require('express');
const router = express.Router({ mergeParams: true });
const User = require('./models/user.model');
const Pet = require('./models/pet.model');
const { generateUsers, generatePets } = require('./mocking');

// Endpoint GET /mockingpets (suponiendo que lo importas o tienes definido)
router.get('/mockingpets', async (req, res) => {
  const petsData = generatePets(10);
  await Pet.insertMany(petsData);
  res.json({ message: 'Mock pets generated', data: petsData });
});

// Endpoint GET /mockingusers
router.get('/mockingusers', async (req, res) => {
  const users = await generateUsers(50);
  await User.insertMany(users);
  res.json({ message: 'Mock users generated', data: users });
});

// Endpoint POST /generateData
router.post('/generateData', async (req, res) => {
  const { users, pets } } = req.body;
  // Generamos y guardamos usuarios
  const newUsers = await generateUsers(users);
  await User.insertMany(newUsers);

  // Generamos y guardamos mascotas
  const newPets = generatePets(pets);
  await Pet.insertMany(newPets);

  res.json({ message: 'Data generated', users: newUsers, pets: newPets });
});

module.exports = router;
