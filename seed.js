const { db, User, Task } = require("./models");

async function seed() {
  await db.sync({ force: true });

  const user = await User.create({
    name: "Angel",
    email: "Angel@example.com",
    password: "Angel1234",
  });

  await Task.create({ title: "Write project proposal", priority: 3, status: "todo", UserId: user.id });
  await Task.create({ title: "Review pull requests", priority: 2, status: "doing", UserId: user.id });
  await Task.create({ title: "Water the plants", priority: 1, status: "done", UserId: user.id });

  console.log("Seeded!");
  await db.close();
}

seed();
