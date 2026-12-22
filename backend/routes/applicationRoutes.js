const express = require('express');
const controller = require('../controllers/applicationController');

const router = express.Router();

router.get('/stats', controller.getStats);
router.route('/').get(controller.getApplications).post(controller.createApplication);
router.route('/:id').get(controller.getApplication).put(controller.updateApplication).delete(controller.deleteApplication);

module.exports = router;
