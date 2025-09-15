const express = require('express')
const router = express.Router()
const {signup, login} = require('../controller/auth.controller.js')

router.post('/register', signup)
router.post('/login', login)

module.exports = router;