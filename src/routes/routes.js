import { Router } from 'express'
import { getPortfolio, getAllPortfolio, searchPortfolio, searchById,createMultiplePortfolios } from '../controllers/portfolio.controller.js'
import { getAllExperience,postExperience } from '../controllers/experience.controller.js'
import { getVisits } from '../controllers/visits.controller.js'


import { authRequired } from '../middleware/auth.middleware.js';

const router = Router()
router.get('/getPortfolio', getPortfolio)
router.get('/getAllPortfolio', getAllPortfolio);
router.get('/searchPortfolio', searchPortfolio);
router.get('/searchById', searchById);
router.post('/createMultiplePortfolios', authRequired, createMultiplePortfolios);

router.get('/getAllExperience', getAllExperience);
router.post('/postExperience', authRequired, postExperience);
router.get("/visits", getVisits);

export default router
