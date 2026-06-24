const express = require('express');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const {
  generate,
  list,
  getOne,
  remove,
  toggleShare,
  getShared,
} = require('../controllers/itineraryController');

const router = express.Router();

// Public — must be defined before :id routes to avoid conflicts
router.get('/share/:token', getShared);

// All routes below require authentication
router.use(protect);

router.post('/generate', upload.array('documents', 5), generate);
router.get('/', list);
router.get('/:id', getOne);
router.delete('/:id', remove);
router.post('/:id/share', toggleShare);

module.exports = router;
