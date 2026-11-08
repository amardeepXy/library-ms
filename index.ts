import { app } from "./src/app";
import { envConfig } from "./src/configs/env.config";
import { connectDb } from "./src/db/dbConfig";

console.log("Connecting MONGODB...");
console.time("db");
await connectDb();
console.timeEnd("db");
console.timeLog("db", "DB Connection time: ");

app.listen(envConfig.PORT, (err) => {
  if (err) {
    console.error("Error when starting the application ❌: ", err);
  }
  console.log(`Server started on http://127.0.0.1:${envConfig.PORT} ✅`);
})

