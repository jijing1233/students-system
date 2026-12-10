const bcrypt = require('bcrypt');
(async () => {
  const h = await bcrypt.hash('123456', 10);
  console.log(h);
})();
