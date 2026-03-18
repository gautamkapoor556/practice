const express = require('express');
const router = express.Router();
const URL = require('../models/urls');
const { handleGenerateNewShortUrl, handleRedirection } = require('../controllers/url');
const { restrictToLoggedInUserOnly } = require('../middleware/auth');

router.use(restrictToLoggedInUserOnly);

router.get('/', (req, res) => {
    return res.render('home')
});

router.post('/', handleGenerateNewShortUrl);

router.get('/:shortid', handleRedirection);

module.exports = router;