const express = require('express');
const router = express.Router();
const { createOrganization, getOrganization } = require('../controllers/orgController');

router.post('/', createOrganization);
router.get('/:id', getOrganization);

module.exports = router;