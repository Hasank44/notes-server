const router = require('express').Router();
const {
    noteGetController, notePostController ,noteOneGetController,
    noteUpdateController, noteDeleteContoller
} = require('../controllers/noteController')
router.get('/', noteGetController);
router.get('/:id', noteOneGetController);
router.post('/', notePostController);
router.put('/:id', noteUpdateController);
router.delete('/:id', noteDeleteContoller);

module.exports = router;