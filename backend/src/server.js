

const express = require("express");
const cors = require("cors");
const db = require("./database");
const multer = require("multer");
const bcrypt = require("bcrypt");
const session = require("express-session");

const path = require("path");
const fs = require("fs");



const app = express();

// ==========================================
// CONFIGURATION GENERALE
// ==========================================

//app.use(cors());
app.use(cors({
    origin: "http://localhost:3001",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"]
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: "ma_cle_secrete_a_changer",
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false, // true si HTTPS
        maxAge: 1000 * 60 * 60 * 24 // 24 heures
    }
}));

// ==========================================
// CONFIGURATION DU DOSSIER MEDIA
// ==========================================

// Chemin absolu : backend/src/media
const mediaDir = path.join(__dirname, "media");

// Création automatique du dossier
if (!fs.existsSync(mediaDir)) {
    fs.mkdirSync(mediaDir, { recursive: true });
}

// Rendre les images accessibles depuis le navigateur
app.use("/media", express.static(mediaDir));

// ==========================================
// CONFIGURATION DE MULTER
// ==========================================

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, mediaDir);
    },

    filename: (req, file, cb) => {
        const extension = path.extname(file.originalname);
        const nomUnique = Date.now() + extension;

        cb(null, nomUnique);
    }

});

const upload = multer({
    storage: storage
});

// ==========================================
// ROUTES UTILISATEURS
// ==========================================

// ROUTE 1 : Récupérer tous les utilisateurs

app.get("/api/users", (req, res) => {

    const sql = "SELECT * FROM user";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json(result);

    });

});

// ROUTE 2 : Récupérer un utilisateur par ID

app.get("/api/users/:id", (req, res) => {

    const id = req.params.id;

    const sql = "SELECT * FROM user WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json(result);

    });

});


// ROUTE 3 : Ajouter un utilisateur

app.post("/api/users", async (req, res) => {

    const { pseudo, email, pass } = req.body;

    try {
        // 1. Crypter le mot de passe
        const hashedPassword = await bcrypt.hash(pass, 10);

        // 2. Vérifier si l'utilisateur existe déjà
        const sqlSearch = "SELECT * FROM user WHERE email = ?";

        db.query(sqlSearch, [email], (err, result) => {

            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (result.length !== 0) {
                return res.sendStatus(409);
            }

            // 3. Insérer le nouvel utilisateur
            const sqlInsert = `
                INSERT INTO user (pseudo, email, pass)
                VALUES (?, ?, ?)
            `;

            db.query(sqlInsert, [pseudo, email, hashedPassword], (err, result) => {

                if (err) {
                    return res.status(500).json({ error: err.message });
                }

                console.log("Utilisateur créé !");
                return res.status(201).json({
                    message: "Utilisateur ajouté avec succès",
                    id: result.insertId
                });

            });
        });

    } catch (err) {
        return res.status(500).json({ error: err.message });
    }

});


// ROUTE 4 : Modifier un utilisateur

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
            return res.status(500).json({
                error: err.message
            });
        }

        res.json({
            message: "Utilisateur modifié",
            affectedRows: result.affectedRows
        });

    });

});

// ROUTE 5 : Supprimer un utilisateur

app.delete("/api/users/:id", (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM user WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json({
            message: "Utilisateur supprimé",
            affectedRows: result.affectedRows
        });

    });

});


// ROUTE : Connexion utilisateur

//vient de deepseek
app.get("/api/me", (req, res) => {
    if (!req.session.user) {
        return res.status(401).json({ message: "Non authentifié" });
    }
    res.json({ user: req.session.user });
});
//==========================================================
app.post("/api/login", (req, res) => {

    const { pseudo, pass } = req.body;

    // Vérifier que les champs sont remplis
    if (!pseudo || !pass) {
        return res.status(400).json({
            message: "Veuillez remplir tous les champs"
        });
    }

    //==========================
    //route session
    //==========================

    // Rechercher l'utilisateur par pseudo
    const sql = "SELECT * FROM user WHERE pseudo = ?";

    db.query(sql, [pseudo], async (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        // Vérifier si l'utilisateur existe
        if (result.length === 0) {
            return res.status(401).json({
                message: "Pseudo ou mot de passe incorrect"
            });
        }

        const user = result[0];

        try {

            // Comparer le mot de passe avec le hash stocké
            const passwordValid = await bcrypt.compare(
                pass,
                user.pass
            );

            if (!passwordValid) {
                return res.status(401).json({
                    message: "Pseudo ou mot de passe incorrect"
                });
            }

            // Régénérer la session après authentification
            req.session.regenerate((err) => {

                if (err) {
                    return res.status(500).json({
                        message: "Erreur lors de la création de session"
                    });
                }

                // Créer une session personnalisée
                req.session.user = {
                    id: user.id,
                    pseudo: user.pseudo,
                    email: user.email
                };

                // Envoyer les informations de connexion
                res.status(200).json({
                    message: "Connexion réussie",
                    user: req.session.user
                });

            });

        } catch (error) {
            return res.status(500).json({
                error: error.message
            });
        }

    });

});

//====================
//fermeture session
//====================

app.post("/api/logout", (req, res) => {

    req.session.destroy((err) => {

        if (err) {
            return res.status(500).json({
                message: "Erreur lors de la déconnexion"
            });
        }

        res.clearCookie("connect.sid");

        res.status(200).json({
            message: "Déconnexion réussie"
        });

    });

});



// ==========================================
// ROUTES ARTICLES
// ==========================================

// ROUTE 1 : Récupérer tous les articles

app.get("/api/articles", (req, res) => {

    const sql = "SELECT * FROM articles";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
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
            return res.status(500).json({
                error: err.message
            });
        }

        res.json(result);

    });

});

// ROUTE 3 : Ajouter un article avec une photo

app.post(
    "/api/articles",
    upload.single("picture"),
    (req, res) => {

        const { title, alt, content, user_id } = req.body;

        // Vérifier la présence de la photo

        if (!req.file) {
            return res.status(400).json({
                error: "Une photo est obligatoire"
            });
        }

        // Vérifier les informations obligatoires

        if (!title || !content || !user_id) {

            // Supprimer la photo si les données sont incomplètes
            fs.unlink(req.file.path, () => {});

            return res.status(400).json({
                error: "Le titre, le contenu et l'identifiant utilisateur sont obligatoires"
            });

        }

        // Chemin de la photo enregistré en base de données

        const picture = `/media/${req.file.filename}`;

        const sql = `
            INSERT INTO articles
            (title, alt, content, picture, user_id)
            VALUES (?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [title, alt, content, picture, user_id],
            (err, result) => {

                if (err) {

                    console.error("Erreur MySQL :", err);

                    // Supprimer la photo si l'insertion échoue
                    fs.unlink(req.file.path, () => {});

                    return res.status(500).json({
                        error: err.message
                    });

                }

                res.status(201).json({

                    message: "Article créé avec succès",

                    articleId: result.insertId,

                    picture: picture

                });

            }
        );

    }
);

// ROUTE 4 : Modifier un article

app.put("/api/articles/:id", (req, res) => {

    const id = req.params.id;

    const { title, alt, content, picture, user_id } = req.body;

    const sql = `
        UPDATE articles
        SET title = ?,
            alt = ?,
            content = ?,
            picture = ?,
            user_id = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [title, alt, content, picture, user_id, id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    error: err.message
                });
            }

            res.json({
                message: "Article correctement modifié",
                affectedRows: result.affectedRows
            });

        }
    );

});

// ROUTE 5 : Supprimer un article

app.delete("/api/articles/:id", (req, res) => {

    const id = req.params.id;

    const sql = "DELETE FROM articles WHERE id = ?";

    db.query(sql, [id], (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json({
            message: "Article correctement supprimé",
            affectedRows: result.affectedRows
        });

    });

});

// ==========================================
// GESTION DES ROUTES INEXISTANTES
// ==========================================

app.use((req, res) => {

    res.status(404).json({
        error: "Route introuvable : " + req.originalUrl
    });

});

// ==========================================
// GESTION GLOBALE DES ERREURS
// ==========================================

app.use((err, req, res, next) => {

    console.error("Erreur serveur :", err);

    if (res.headersSent) {
        return next(err);
    }

    res.status(err.status || 500).json({
        error: err.message || "Erreur interne du serveur"
    });

});

// ==========================================
// DEMARRAGE DU SERVEUR
// ==========================================

const PORT = 3000;

app.listen(PORT, () => {

    console.log("--------------------------------");
    console.log("API démarrée !");
    console.log(`http://localhost:${PORT}`);
    console.log(`Images : http://localhost:${PORT}/media`);
    console.log("--------------------------------");

});
