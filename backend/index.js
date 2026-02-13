import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { MongoClient } from "mongodb";

const app = express();
app.use(cors());
app.use(bodyParser.json());

const port = 8080;
const host = "localhost";

let mockSubmissions = [
  { id: 101, username: "FakerFan22", champion: "Ahri", videoLink: "https://youtube.com/watch?v=example1", status: "pending" },
  { id: 102, username: "JungleKing", champion: "Lee Sin", videoLink: "https://youtube.com/watch?v=example2", status: "pending" },
  { id: 103, username: "TopGap", champion: "Teemo", videoLink: "https://youtube.com/watch?v=example3", status: "approved" },
];

const mockUsers = [
  { id: 1, username: "admin", password: "123", role: "admin" },
  { id: 2, username: "user", password: "123", role: "user" }
];

const mongoUrl = "mongodb://127.0.0.1:27017";
const dbName = "secoms3190";
const mongoClient = new MongoClient(mongoUrl);
const mongoDb = mongoClient.db(dbName);

app.get("/submissions", (req, res) => {
  console.log("GET /submissions requested");
  res.status(200).send(mockSubmissions);
});

app.post("/submissions", (req, res) => {
  console.log("POST /submissions requested");
  const newId = Math.floor(Math.random() * 10000) + 1000;
  const newSubmission = {
    id: newId,
    username: req.body.username || "Anonymous",
    champion: req.body.champion || "Unknown",
    videoLink: req.body.videoLink || "",
    status: "pending"
  };

  mockSubmissions.push(newSubmission);
  res.status(201).send(newSubmission);
});

app.put("/submissions/:id", (req, res) => {
  const id = Number(req.params.id);
  console.log(`PUT /submissions/${id} requested`);

  const item = mockSubmissions.find((s) => s.id === id);
  if (item) {
    item.status = "approved";
    res.status(200).send({ message: "Status updated to approved", item });
  } 
  else {
    res.status(404).send({ message: "Submission not found" });
  }
});

app.delete("/submissions/:id", (req, res) => {
  const id = Number(req.params.id);
  console.log(`DELETE /submissions/${id} requested`);

  const initialLength = mockSubmissions.length;
  mockSubmissions = mockSubmissions.filter((s) => s.id !== id);

  if (mockSubmissions.length < initialLength) {
    res.status(200).send({ message: "Deleted successfully" });
  } else {
    res.status(404).send({ message: "Submission not found" });
  }
});

app.post("/auth/login", (req, res) => {
  const { username, password } = req.body;
  console.log(`Login attempt for: ${username}`);

  const user = mockUsers.find(u => u.username === username && u.password === password);

  if (user) {
    res.status(200).send({ 
      success: true, 
      user: { id: user.id, username: user.username, role: user.role } 
    });
  } 
  else {
    res.status(401).send({ success: false, message: "Invalid credentials" });
  }
});

app.post("/auth/signup", async (req, res) => {
  const { username, password, email } = req.body;

  try {
    await mongoClient.connect();

    const account = mongoDb.collection("account");

    const existing = await account.findOne({
      $or: [{ username: username }, { email: email }],
    });

    if (existing) {
      if (existing.username === username) {
        return res.status(409).send({ message: "Username taken", field: "username" });
      }
      return res.status(409).send({ message: "Email taken", field: "email" });
    }

    const last = await account.find({}).sort({ id: -1 }).limit(1).toArray();
    const nextId = (last[0]?.id ?? 0) + 1;

    const newUser = {
      id: nextId,
      username,
      password,
      email,
      role: "user",
    };

    await account.insertOne(newUser);

    if (!mockUsers.find((u) => u.username === username)) {
      mockUsers.push({ id: newUser.id, username, password, role: "user" });
    }

    res.status(201).send({ success: true, user: newUser });
  } catch (e) {
    console.error(e);
    res.status(500).send({ message: "Internal Server Error" });
  }
});

app.get("/getChampions", async (req, res) => {
  await mongoClient.connect();
  const query = {};
  const results = await mongoDb.collection("champions").find(query).limit(100).toArray();
  res.status(200).send(results);
});

app.get("/champion/:id", async (req, res) => {
  const champId = Number(req.params.id);
  await mongoClient.connect();
  const query = { id: champId };
  const result = await mongoDb.collection("champions").findOne(query);
  if (!result) res.status(404).send("Not Found");
  else res.status(200).send(result);
});

app.post("/addChampion", async (req, res) => {
  try {
    await mongoClient.connect();
    const newChampion = req.body;
    const result = await mongoDb.collection("champions").insertOne(newChampion);
    res.status(200).send(result);
  } catch (e) {
    console.error(e);
    res.status(500).send({ message: "Internal Server Error" });
  }
});

app.put("/updateChampion/:id", async (req, res) => {
  const id = Number(req.params.id);
  const query = { id: id };

  await mongoClient.connect();

  const updateData = {
    $set: {
      key: req.body.key,
      name: req.body.name,
      images: req.body.images,
      description: req.body.description,
      info: req.body.info,
      youtubeUrl: req.body.youtubeUrl,
      youtubeText: req.body.youtubeText
    },
  };

  const results = await mongoDb.collection("champions").updateOne(query, updateData, {});
  res.status(200).send(results);
});

app.delete("/deleteChampion/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    await mongoClient.connect();
    const query = { id: id };

    const champToDelete = await mongoDb.collection("champions").findOne(query);
    if (champToDelete) {
      const results = await mongoDb.collection("champions").deleteOne(query);
      res.status(200).send(results);
    } else {
      res.status(404).send("Champion Not Found");
    }
  } catch (error) {
    console.error("Error deleting champion:", error);
    res.status(500).send({ message: "Internal Server Error" });
  }
});

function shuffleInPlace(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = arr[i];
    arr[i] = arr[j];
    arr[j] = t;
  }
}

app.get("/quiz/session", async (req, res) => {
  // console.log("GET /quiz/session requested");
  const countRaw = Number(req.query.count);
  const count = Number.isFinite(countRaw) && countRaw > 0 ? Math.min(countRaw, 30) : 8;

  await mongoClient.connect();

  const docs = await mongoDb.collection("quiz").find({}).toArray();

  const pool = [];
  for (const d of docs) {
    const qs = d.questions ?? [];
    for (const q of qs) {
      pool.push({
        qid: q.qid,
        championId: d.id,
        championKey: d.key,
        championName: d.name,
        prompt: q.prompt,
        options: q.options
      });
    }
  }

  shuffleInPlace(pool);
  const selected = pool.slice(0, count);

  res.status(200).send({ questions: selected });
});

app.post("/quiz/submit", async (req, res) => {
  const accountId = Number(req.body.accountId);
  const responses = Array.isArray(req.body.responses) ? req.body.responses : [];

  await mongoClient.connect();

  const docs = await mongoDb.collection("quiz").find({}).toArray();

  const answerKey = {};
  for (const d of docs) {
    const qs = d.questions ?? [];
    for (const q of qs) {
      answerKey[q.qid] = {
        qid: q.qid,
        championId: d.id,
        championKey: d.key,
        championName: d.name,
        prompt: q.prompt,
        options: q.options,
        answer: q.answer
      };
    }
  }

  const correct = [];
  const incorrect = [];

  for (const r of responses) {
    const qid = Number(r.qid);
    const selected = r.selected;

    const key = answerKey[qid];
    if (!key) continue;

    const item = {
      qid: key.qid,
      championId: key.championId,
      championKey: key.championKey,
      championName: key.championName,
      prompt: key.prompt,
      options: key.options,
      selected: selected,
      answer: key.answer
    };

    if (selected === key.answer) correct.push(item);
    else incorrect.push(item);
  }

  const total = correct.length + incorrect.length;
  const score = correct.length;

  const resultDoc = {
    accountId: Number.isFinite(accountId) ? accountId : 0,
    score: score,
    total: total,
    correct: correct,
    incorrect: incorrect,
    createdAt: new Date()
  };

  const insert = await mongoDb.collection("quizResults").insertOne(resultDoc);

  res.status(200).send({ insertedId: insert.insertedId, ...resultDoc });
});

app.get("/quizResults/:accountId", async (req, res) => {
  const accountId = Number(req.params.accountId);

  await mongoClient.connect();

  const results = await mongoDb
    .collection("quizResults")
    .find({ accountId: accountId })
    .sort({ createdAt: -1 })
    .limit(50)
    .toArray();

  res.status(200).send(results);
});

app.get("/championKey/:key", async (req, res) => {
  const key = String(req.params.key || "").toLowerCase();

  await mongoClient.connect();

  const result = await mongoDb.collection("champions").findOne({ key });

  if (!result) res.status(404).send("Not Found");
  else res.status(200).send(result);
});

app.get("/accounts", async (req, res) => {
  try {
    await mongoClient.connect();
    const results = await mongoDb
      .collection("account")
      .find({}, { projection: { _id: 0, id: 1, username: 1, email: 1 } })
      .toArray();
    res.status(200).send(results);
  } catch (e) {
    console.error(e);
    res.status(500).send({ message: "Internal Server Error" });
  }
});


app.listen(port, () => {
  console.log(`Server running at http://${host}:${port}`);
});