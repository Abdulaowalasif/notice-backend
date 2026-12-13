
const express = require("express");
const router = express.Router();

const Notice = require("../models/Notice");

// GET /notices
// GET /notices?filter=unread

router.get("/", async (req, res) => {
  console.log("Received request for notices .");
  try {
    const filter = {};

    if (req.query.filter === "unread") {
      filter.is_read = false;
    }

    const notices = await Notice.find(filter)
      .select("-_id -__v -createdAt -updatedAt")
      .sort({ published_at: -1 });

    await new Promise(resolve => setTimeout(resolve, 5000)); 

    res.status(200).json({
      server_time: new Date().toISOString(),
      notices
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// POST /notices/:id/read
// Mark one notice as read

router.post("/:id/read", async (req, res) => {
  try {
    const notice = await Notice.findOneAndUpdate(
      {
        id: req.params.id,
        is_read: false
      },
      {
        $set: { is_read: true }
      },
      {
        new: true
      }
    ).select("-_id -__v -createdAt -updatedAt");

    if (!notice) {
      const exists = await Notice.exists({ id: req.params.id });

      if (!exists) {
        return res.status(404).json({
          message: "Notice not found"
        });
      }

      return res.status(200).json({
        id: req.params.id,
        is_read: true
      });
    }

    res.status(200).json({
      id: notice.id,
      is_read: notice.is_read
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});


// POST /notices/read-all
// Mark all unread notices as read

router.post("/read-all", async (req, res) => {
  try {
    const result = await Notice.updateMany(
      { is_read: false },
      { $set: { is_read: true } }
    );

    res.status(200).json({
      updated: result.modifiedCount
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;
