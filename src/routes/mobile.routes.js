const express = require('express');
const {createMobile, getAllMobiles, updateMobile, deleteMobile} = require('../controller/mobile.controller');
const router = express.Router();
const protect = require('../middleware/auth.middleware');
router.post('/', protect, createMobile);
router.get('/', getAllMobiles);
router.put('/:id', protect, updateMobile);
router.delete('/:id', protect, deleteMobile);

module.exports = router;