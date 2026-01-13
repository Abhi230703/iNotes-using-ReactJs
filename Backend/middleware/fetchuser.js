const jwt = require('jsonwebtoken');
const JWT_SECRET = 'abcd$0by';

const fetchuser = (req, res, next) => {
  const token = req.header('auth-token');

  if (!token) {
    return res.status(401).send({ error: "Please authenticate using valid credential" });
  }

  try {
    const data = jwt.verify(token, JWT_SECRET);
    req.user = data.user;
    next();
  } catch (error) {
    return res.status(401).send({ error: "Please authenticate using valid credential" });
  }
}

module.exports = fetchuser;
