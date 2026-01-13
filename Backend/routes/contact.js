const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");
const Contact = require("../models/Contact"); // we'll create this model next

// POST: /api/contact
router.post(
  "/",
  [
    body("name", "Name is required").notEmpty(),
    body("email", "Enter a valid email").isEmail(),
    body("message", "Message must be at least 5 characters").isLength({ min: 5 }),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { name, email, message } = req.body;
      const contact = new Contact({ name, email, message });
      const savedContact = await contact.save();
      res.json(savedContact);
    } catch (error) {
      console.error(error.message);
      res.status(500).send("Internal Server Error");
    }
  }
);

module.exports = router;
