import { Router } from 'express'
import { getPortfolio, getAllPortfolio, searchPortfolio, searchById,createMultiplePortfolios, updatePortfolio, deletePortfolio } from '../controllers/portfolio.controller.js'
import { getAllExperience,postExperience, updateExperience, deleteExperience } from '../controllers/experience.controller.js'
import { recordVisit, getVisitStats } from '../controllers/visits.controller.js'


import { authRequired, identifyUser } from '../middleware/auth.middleware.js';

const router = Router()
router.get('/getPortfolio', identifyUser, getPortfolio)
router.get('/getAllPortfolio', identifyUser, getAllPortfolio);
router.get('/searchPortfolio', identifyUser, searchPortfolio);
router.get('/searchById', searchById);
router.post('/createMultiplePortfolios', authRequired, createMultiplePortfolios);
router.put('/portfolio/:id', authRequired, updatePortfolio);
router.delete('/portfolio/:id', authRequired, deletePortfolio);

router.get('/getAllExperience', identifyUser, getAllExperience);
router.post('/postExperience', authRequired, postExperience);
router.put('/experience/:id', authRequired, updateExperience);
router.delete('/experience/:id', authRequired, deleteExperience);
router.get("/visits", recordVisit);
router.get("/visits/stats", getVisitStats);

export default router
