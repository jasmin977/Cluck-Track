import express from "express";
import cors from "cors";
import authRouter from "./infrastructure/web/routes/authRoutes";
import testRouter from "./infrastructure/web/routes/testRoutes";
import cageRouter from "./infrastructure/web/routes/cageRoutes";
import eggLogRouter from "./infrastructure/web/routes/eggLogRoutes";
import expenseRouter from "./infrastructure/web/routes/expenseRoutes";
import expenseCategoryRouter from "./infrastructure/web/routes/expenseCategoryRoutes";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./infrastructure/web/swagger";

const app = express();
const port = parseInt(process.env.PORT || "3001", 10);

// CORS configuration
const corsOptions = {
  origin: [
    "http://127.0.0.1:5173", // for local web dev
    "http://localhost:5173", // for local web dev
    "http://10.138.138.190:5173", // for local web dev with device
    "http://10.138.138.190:8100", // 👈 add this for mobile dev
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  credentials: true,
};
app.use(cors(corsOptions));

app.use(express.json());

// --- Swagger UI ---
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/", (req, res) => {
  res.send("Hello from the CluckTrack TypeScript Server!");
});

app.use("/api/auth", authRouter);
app.use("/api/test", testRouter);
app.use("/api/cages", cageRouter);
app.use("/api/egg-logs", eggLogRouter);
app.use("/api/expenses", expenseRouter);
app.use("/api/expense-categories", expenseCategoryRouter);

if (process.env.NODE_ENV !== "test") {
  app.listen(port, "0.0.0.0", () => {
    console.log(`Server listening at http://0.0.0.0:${port}`);
    console.log(`Server available at http://10.138.138.190:${port}`);
  });
}

export default app;
