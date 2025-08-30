Créer une API RESTful avec TSOA pour gérer une bibliothèque. L’API doit permettre :

    d’ajouter un livre

    de récupérer la liste des livres

    de récupérer un livre par son ID

    de supprimer un livre


CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255),
  author VARCHAR(255),
  published_year INT
);


POST /create
GET /
GET /:id
DELETE /:id
