
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: "https://milabirhanu41-arch.github.io"
}));
app.use(express.json({ limit: "20kb" }));

// Test backend
app.get("/", (req, res) => {
  res.send("🔥 ALEXO GAME STORE BACKEND IS RUNNING!");
});

// PUBG Player ID verification
app.post("/api/verify-id", async (req, res) => {
  try {
    const { game, playerId } = req.body;

    if (game !== "pubg") {
      return res.status(400).json({
        valid: false,
        message: "Verification is currently available for PUBG only."
      });
    }

    if (!/^\d{5,20}$/.test(String(playerId || ""))) {
      return res.status(400).json({
        valid: false,
        message: "Invalid PUBG Player ID."
      });
    }

    const apiKey = process.env.RANTEY_API_KEY;

    if (!apiKey) {
      return res.status(503).json({
        valid: false,
        message: "PUBG verification is not configured."
      });
    }

    const response = await fetch(
      `https://api.rantey.com/v1/pubgm/${encodeURIComponent(playerId)}`,
      {
        headers: { "X-Api-Key": apiKey },
        signal: AbortSignal.timeout(20000)
      }
    );

    if (!response.ok) {
      return res.status(502).json({
        valid: false,
        message: "Player verification service error."
      });
    }

    const result = await response.json();
    const data = result.data;

    if (!data || !data.username) {
      return res.status(404).json({
        valid: false,
        message: "PUBG player not found."
      });
    }

    res.json({
      valid: true,
      nickname: data.username,
      level: data.level ?? null
    });

  } catch (error) {
    console.error("Verification error:", error);
    res.status(500).json({
      valid: false,
      message: "Server error. Please try again."
    });
  }
});

// Receive orders for manual review
app.post("/api/order-and-topup", async (req, res) => {
  try {
    const {
      game, category, playerId, nickname,
      package: packageName, price, payment,
      transactionRef
    } = req.body;

    if (!game || !playerId || !packageName ||
        !payment || !transactionRef) {
      return res.status(400).json({
        success: false,
        message: "Please complete all order details."
      });
    }

    const safe = value =>
      String(value ?? "N/A").slice(0, 200);

    const orderId = "ALX-" + Date.now();

    const message =
      `🛒 NEW ALEXO STORE ORDER\n\n` +
      `Order: ${orderId}\n` +
      `Game: ${safe(game)}\n` +
      `Category: ${safe(category)}\n` +
      `Player ID: ${safe(playerId)}\n` +
      `Nickname: ${safe(nickname)}\n` +
      `Package: ${safe(packageName)}\n` +
      `Price: ${safe(price)} ETB\n` +
      `Payment: ${safe(payment)}\n` +
      `Transaction Ref: ${safe(transactionRef)}\n\n` +
      `Status: PENDING ADMIN REVIEW`;

    const token = process.env.BOT_TOKEN;
    const adminId = process.env.ADMIN_CHAT_ID;

    if (token && adminId) {
      const telegramResponse = await fetch(
        `https://api.telegram.org/bot${token}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: adminId,
            text: message
          }),
          signal: AbortSignal.timeout(15000)
        }
      );

      if (!telegramResponse.ok) {
        throw new Error("Telegram notification failed");
      }
    } else {
      console.log(message);
    }

    res.json({
      success: true,
      orderId,
      status: "pending_admin_review",
      message: "Order received for manual review."
    });

  } catch (error) {
    console.error("Order error:", error);
    res.status(500).json({
      success: false,
      message: "Could not submit order. Please try again."
    });
  }
});

app.listen(PORT, () => {
  console.log(`ALEXO backend running on port ${PORT}`);
});
