const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();

app.use(cors());
app.use(express.json());

// ROUTE 1 : Récupérer toutes les personnes
app.get("/api/users", (req, res) => {
  const sql = "SELECT * FROM user";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(result);
  });
});

// ROUTE 2 : Récupérer une personne par ID
app.get("/api/users/:id", (req, res) => {
  const id = req.params.id;

  const sql = "SELECT * FROM user WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(result);
  });
});

// ROUTE 3 : Ajouter une personne
app.post("/api/users", (req, res) => {
  const { pseudo, email, pass } = req.body;

  const sql = `
        INSERT INTO user (pseudo, email, pass)
        VALUES (?, ?, ?)
    `;

  db.query(sql, [pseudo, email, pass], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.status(201).json({
      message: "User ajoutée avec succès",
      id: result.insertId,
    });
  });
});

// ROUTE 4 : Modifier une personne
app.put("/api/users/:id", (req, res) => {
  const id = req.params.id;
  const { pseudo, email, pass } = req.body;

  const sql = `
        UPDATE user
        SET pseudo = ?, email = ?, pass = ?
        WHERE id = ?
    `;

  db.query(sql, [pseudo, email, pass, id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "User modifiée",
      affectedRows: result.affectedRows,
    });
  });
});

// ROUTE 5 : Supprimer une personne
app.delete("/api/users/:id", (req, res) => {
  const id = req.params.id;

  const sql = "DELETE FROM user WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "User supprimée",
      affectedRows: result.affectedRows,
    });
  });
});
                                            //----------------routes pour articles
// ROUTE 1 : Récupérer tout les articles
app.get("/api/articles", (req, res) => {
  const sql = "SELECT * FROM articles";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(result);
  });
});

// ROUTE 2 : Récupérer un article par ID
app.get("/api/articles/:id", (req, res) => {
  const id = req.params.id;

  const sql = "SELECT * FROM articles WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(result);
  });
});

// ROUTE 3 : Ajouter un article
app.post("/api/articles", (req, res) => {
  const { title, alt, content, picture, user_id } = req.body;

  const sql = `
        INSERT INTO articles (title, alt, content, picture, user_id)
        VALUES (?, ?, ?, ?, ?)
    `;

  db.query(sql, [title, alt, content, picture, user_id ], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.status(201).json({
      message: "Article ajouté avec succès",
      id: result.insertId,
    });
  });
});

// ROUTE 4 : Modifier un article
app.put("/api/articles/:id", (req, res) => {
  const id = req.params.id;
  const { title, alt, content, picture, user_id } = req.body;

  const sql = `
        UPDATE articles
        SET title = ?, alt = ?, content = ?, picture = ?, user_id = ?
        WHERE id = ?
    `;

  db.query(sql, [title, alt, content, picture, user_id, id], (err, result) => {
    if (err) {
    return res.status(500).json({ error: err.message });
}

    res.json({
      message: "Article correctement modifié",
      affectedRows: result.affectedRows,
    });
  });
});

// ROUTE 5 : Supprimer un article
app.delete("/api/articles/:id", (req, res) => {
  const id = req.params.id;

  const sql = "DELETE FROM articles WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json({
      message: "Article correctement supprimé",
      affectedRows: result.affectedRows,
    });
  });
});

// Démarrer le serveur
app.listen(3000, () => {
  console.log("API démarrée sur http://localhost:3000");
});
