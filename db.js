const users = [];

function getUser(id) {
  let user = users.find(u => u.id == id);

  if (!user) {
    user = {
      id: id,
      balance: 0,
      tasks: []
    };
    users.push(user);
  }

  return user;
}

module.exports = { getUser };