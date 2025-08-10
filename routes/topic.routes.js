import express from 'express';
import topicController from '../controllers/topic.controller.js';
import verifyToken from '../middlewares/jwt.middleware.js';

const topicRoutes = express.Router();

topicRoutes
.post('/addtopic',verifyToken, topicController.addContentTopicService)
.get('/getcontenttopic/:topic', verifyToken, topicController.getContentTopic)
.patch('/saveprogres',verifyToken, topicController.saveCurrentProgres)
.post('/savequestion', verifyToken, topicController.saveQuestion)
.get('/getquestion/:question_id', verifyToken, topicController.getQuestion)


export default topicRoutes;