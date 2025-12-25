import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// 📌 Корневой маршрут — проверка работы сервиса
app.get("/", (req, res) => {
  res.send("🚀 Микросервис работает! Готов принимать данные о пробеге.");
});

// 📌 Основной маршрут при добавлении пробега
app.post("/mileage", (req, res) => {
  const { uid, email, mileage, date } = req.body;

  if (!uid || !mileage) {
    return res.status(400).json({ 
      ok: false, 
      error: "Не хватает данных (uid или mileage)" 
    });
  }

  console.log("📩 Получены данные от сайта:");
  console.log({ uid, email, mileage, date });

  // --- ЛОГИКА МИКРОСЕРВИСА ---
  // Предположим следующее ТО делается каждые 10 000 км:
  const NEXT_SERVICE_INTERVAL = 10000;
  const nextServiceAt = mileage + NEXT_SERVICE_INTERVAL;

  const response = {
    ok: true,
    message: "Данные успешно получены и обработаны",
    currentMileage: mileage,
    nextMaintenanceAt: nextServiceAt, // км
    recommendation: `Следующее ТО примерно через ${NEXT_SERVICE_INTERVAL} км`
  };

  return res.json(response);
});

// 📌 Запуск сервера
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🔥 Микросервис запущен: http://localhost:${PORT}`);
});
