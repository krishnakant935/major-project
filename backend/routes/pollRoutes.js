const express = require("express");
const router = express.Router();
const Poll = require("../models/Poll");

/* -------- CREATE POLL -------- */

router.post("/", async (req, res) => {

try {

```
const { question, options } = req.body;

if (!question || !options) {
  return res.status(400).json({
    error: "Question and options are required"
  });
}

const poll = new Poll({
  question,
  options: options.map(option => ({
    text: option,
    votes: 0
  }))
});

await poll.save();

res.json(poll);
```

} catch (error) {
res.status(500).json({ error: error.message });
}

});

/* -------- GET POLLS -------- */

router.get("/", async (req, res) => {

try {

```
const polls = await Poll.find();

res.json(polls);
```

} catch (error) {
res.status(500).json({ error: error.message });
}

});

/* -------- VOTE -------- */

router.post("/:id/vote", async (req, res) => {

try {

```
const { optionIndex } = req.body;

const poll = await Poll.findById(req.params.id);

if (!poll) {
  return res.status(404).json({
    message: "Poll not found"
  });
}

poll.options[optionIndex].votes += 1;

await poll.save();

res.json({
  message: "Vote recorded",
  poll
});
```

} catch (error) {
res.status(500).json({ error: error.message });
}

});

module.exports = router;
