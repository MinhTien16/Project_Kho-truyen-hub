const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
const novelRoutes = require('./novelRoutes');
const adminRoutes = require('./adminRoutes');

/**
 * index.js - Gom tất cả các Route lại
 */
router.use('/auth', authRoutes);
router.use('/novels', novelRoutes);
router.use('/admin', adminRoutes);

module.exports = router;
