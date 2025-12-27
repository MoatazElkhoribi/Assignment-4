//=======================Part 1========================

import express from "express";
import fs from "fs";
const app = express();


//Q1

/* const app = express();
app.use(express.json());

const USERS_FILE = "./users.json";


app.post("/users", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }

  fs.readFile(USERS_FILE, "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Failed to read users file" });
    }

    const users = JSON.parse(data);

    const emailExists = users.some(user => user.email === email);
    if (emailExists) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const newUser = {
      id: Date.now(),
      name,
      email
    };

    users.push(newUser);

    fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), err => {
      if (err) {
        return res.status(500).json({ message: "Failed to save user" });
      }

      res.status(201).json({
        message: "User added successfully",
        user: newUser
      });
    });
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
 */
//=============================================================

//Q2
/* const app = express();

app.put("/users/:id", (req, res) => {
  const userId = Number(req.params.id);
  const { name, age, email } = req.body;

  fs.readFile(USERS_FILE, "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Failed to read users file" });
    }

    const users = JSON.parse(data);

    const userIndex = users.findIndex(user => user.id === userId);
    if (userIndex === -1) {
      return res.status(404).json({ message: "User not found" });
    }

    // Update only provided fields
    if (name !== undefined) users[userIndex].name = name;
    if (age !== undefined) users[userIndex].age = age;
    if (email !== undefined) users[userIndex].email = email;

    fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), err => {
      if (err) {
        return res.status(500).json({ message: "Failed to update user" });
      }

      res.status(200).json({
        message: "User updated successfully",
        user: users[userIndex]
      });
    });
  });
});
 */
//==================================================================

//Q3

/* const app = express();
app.use(express.json());

const USERS_FILE = "./users.json";


app.post("/users", (req, res) => {
  const { name, email, age } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }

  fs.readFile(USERS_FILE, "utf8", (err, data) => {
    if (err) return res.status(500).json({ message: "Failed to read users file" });

    const users = JSON.parse(data);
    if (users.some(user => user.email === email)) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const newUser = { id: Date.now(), name, email };
    if (age !== undefined) newUser.age = age;

    users.push(newUser);

    fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), err => {
      if (err) return res.status(500).json({ message: "Failed to save user" });
      res.status(201).json({ message: "User added successfully", user: newUser });
    });
  });
});


app.get("/users", (req, res) => {
  fs.readFile(USERS_FILE, "utf8", (err, data) => {
    if (err) return res.status(500).json({ message: "Failed to read users file" });
    const users = JSON.parse(data);
    res.status(200).json(users);
  });
});


app.put("/users/:id", (req, res) => {
  const userId = Number(req.params.id);
  const { name, age, email } = req.body;

  fs.readFile(USERS_FILE, "utf8", (err, data) => {
    if (err) return res.status(500).json({ message: "Failed to read users file" });

    const users = JSON.parse(data);
    const userIndex = users.findIndex(user => user.id === userId);
    if (userIndex === -1) return res.status(404).json({ message: "User not found" });

    if (name !== undefined) users[userIndex].name = name;
    if (age !== undefined) users[userIndex].age = age;
    if (email !== undefined) users[userIndex].email = email;

    fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), err => {
      if (err) return res.status(500).json({ message: "Failed to update user" });
      res.status(200).json({ message: "User updated successfully", user: users[userIndex] });
    });
  });
});


app.delete("/user/:id", (req, res) => {
  const userId = Number(req.params.id);

  if (!userId) return res.status(400).json({ message: "User ID is required" });

  fs.readFile(USERS_FILE, "utf8", (err, data) => {
    if (err) return res.status(500).json({ message: "Failed to read users file" });

    const users = JSON.parse(data);
    const userIndex = users.findIndex(user => user.id === userId);
    if (userIndex === -1) return res.status(404).json({ message: "User not found" });

    const deletedUser = users.splice(userIndex, 1)[0];

    fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), err => {
      if (err) return res.status(500).json({ message: "Failed to delete user" });
      res.status(200).json({ message: "User deleted successfully", user: deletedUser });
    });
  });
});


app.delete("/user", (req, res) => {
  const userId = Number(req.body.id);

  if (!userId) return res.status(400).json({ message: "User ID is required" });

  fs.readFile(USERS_FILE, "utf8", (err, data) => {
    if (err) return res.status(500).json({ message: "Failed to read users file" });

    const users = JSON.parse(data);
    const userIndex = users.findIndex(user => user.id === userId);
    if (userIndex === -1) return res.status(404).json({ message: "User not found" });

    const deletedUser = users.splice(userIndex, 1)[0];

    fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), err => {
      if (err) return res.status(500).json({ message: "Failed to delete user" });
      res.status(200).json({ message: "User deleted successfully", user: deletedUser });
    });
  });
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
}); */
//=================================================

//Q4


/* app.get("/user/getByName", (req, res) => {
  const name = req.query.name;

  if (!name) {
    return res.status(400).json({ message: "Name query parameter is required" });
  }

  fs.readFile(USERS_FILE, "utf8", (err, data) => {
    if (err) return res.status(500).json({ message: "Failed to read users file" });

    const users = JSON.parse(data);
    const matchedUsers = users.filter(user => user.name.toLowerCase() === name.toLowerCase());

    if (matchedUsers.length === 0) {
      return res.status(404).json({ message: "No user found with this name" });
    }

    res.status(200).json(matchedUsers);
  });
}); */
//========================================================

//Q5

/* app.get("/users", (req, res) => {
  fs.readFile(USERS_FILE, "utf8", (err, data) => {
    if (err) {
      return res.status(500).json({ message: "Failed to read users file" });
    }

    const users = JSON.parse(data);
    res.status(200).json(users);
  });
});
 */
//=====================================================

//Q6


/* app.get("/user/filter", (req, res) => {
  const minAge = Number(req.query.minAge);

  if (!minAge && minAge !== 0) {
    return res.status(400).json({ message: "minAge query parameter is required" });
  }

  fs.readFile(USERS_FILE, "utf8", (err, data) => {
    if (err) return res.status(500).json({ message: "Failed to read users file" });

    const users = JSON.parse(data);
    const filteredUsers = users.filter(user => user.age !== undefined && user.age >= minAge);

    if (filteredUsers.length === 0) {
      return res.status(404).json({ message: "No users found with the given minimum age" });
    }

    res.status(200).json(filteredUsers);
  });
}); */
//===============================================================

//Q7


/* app.get("/user/:id", (req, res) => {
  const userId = Number(req.params.id);

  if (!userId) {
    return res.status(400).json({ message: "User ID is required" });
  }

  fs.readFile(USERS_FILE, "utf8", (err, data) => {
    if (err) return res.status(500).json({ message: "Failed to read users file" });

    const users = JSON.parse(data);
    const user = users.find(u => u.id === userId);

    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json(user);
  });
}); */
//===============================================================

//=============================Part 2==================================

/* +-----------------+       +-----------------+
|    Musician     |       |   Instrument    |
+-----------------+       +-----------------+
| MusicianID (PK) |       | InstrumentName (PK) |
| Name            |       | MusicalKey      |
| Street          |       +-----------------+
| City            |
| PhoneNumber     |
+-----------------+
       |                  (Many-to-Many)
       | plays
       |----------------------------
       |                            |
       v                            v
+------------------------+
|  MusicianInstrument    |   <-- Join Table
+------------------------+
| MusicianID (FK)        |
| InstrumentName (FK)    |
+------------------------+


+-----------------+        +-----------------+
|      Album      | 1 --- *|      Song       |
+-----------------+ contains +-----------------+
| AlbumID (PK)    |        | SongID (PK)     |
| Title           |        | Title           |
| CopyrightDate   |        | Author          |
| ProducerID (FK) |        | AlbumID (FK)    |
+-----------------+        +-----------------+

Musician 1 --- * Album
(produces)  <-- Each album has exactly one producer, and a musician can produce multiple albums

Musician * --- * Song
(performs)  <-- Each musician can perform multiple songs, and each song can be performed by multiple musicians

 */