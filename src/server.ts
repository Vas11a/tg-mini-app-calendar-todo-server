import { createApp } from "./app.js";
import dotenv from "dotenv";
import { startBot } from "./bot/index.js";

dotenv.config();

const PORT = process.env.PORT || 3000;

const app = createApp();

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});

startBot();
