const express = require('express');
const {createMobile, getAllMobiles, updateMobile, deleteMobile} = require('../controller/mobile.controller');
const router = express.Router();

router.post('/', createMobile);
router.get('/', getAllMobiles);
router.put('/:id', updateMobile);
router.delete('/:id', deleteMobile);

module.exports = router;