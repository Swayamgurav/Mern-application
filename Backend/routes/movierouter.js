const express = require('express');
const { addmovies, showmovies, showmovie, updatemovies, deletemovies } = require('../controllers/moviecontroller');

const routes = express.Router();

routes.post('/add', addmovies);
routes.get('/', showmovies);
routes.get('/:id', showmovie);      
routes.put('/edit/:id', updatemovies);
routes.delete('/:id', deletemovies);

module.exports = routes;