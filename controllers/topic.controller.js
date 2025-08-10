import topicService from "../services/topic.service.js";
const topicController = {
  addContentTopicService: async (req, res) => {
    try {
      let {
        title,
        content,
        topic,
        tipe,
        num,
        image_url,
        video_url,
        form_embed,
      } = req.body;
      if (!title || !content || !topic || !tipe || !num) {
        return res.status(400).json({ message: "all params required" });
      }
      if (!image_url) {
        image_url = "none";
      }
      if (!form_embed) {
        form_embed = "none";
      }
      if (!video_url || video_url === null) {
        video_url = "none";
      }
      const response = await topicService.addContentTopicService({
        title,
        content,
        topic,
        tipe,
        num,
        image_url,
        video_url,
        form_embed,
      });

      res.status(201).json({ message: response });
    } catch (error) {
      res.status(400).json({ error: error.message || error });
    }
  },
  getContentTopic: async (req, res) => {
    try {
      const { topic } = req.params;
      if (!topic) {
        return res.status(400).json({ message: "all params required" });
      }
      const response = await topicService.getContentTopicService(topic);
      res.status(200).json({ data: response, message: "succesfully" });
    } catch (error) {
      res.status(400).json({ error: error.message || error });
    }
  },
  saveCurrentProgres: async (req, res) => {
    try {
      const { user_id, num, type } = req.body;
      if (!user_id || !num || !type) {
        return res.status(400).json({ message: "all params required" });
      }
      const response = await topicService.saveCurrentProgresService({
        user_id,
        num,
        type,
      });
      res.status(200).json({
        message: "progress saved successfully",
        data: response,
      });
    } catch (error) {
      res.status(400).json({ error: error.message || error });
    }
  },
  saveQuestion: async (req, res) =>{
    try {
      const {question, topic, num, response1, response2, response3, response4} = req.body;
      if(
        !question ||
        !topic ||
        !num ||
        !response1 ||
        !response2 ||
        !response3 ||
        !response4 
      ){
        return res.status(400).json({ message: "all params required" });
      }
      const respons = await topicService.saveQuestion({question, topic, num, response1, response2, response3, response4});
      res.status(201).json({message: respons});
    } catch (error) {
      res.status(400).json({error: error.message || error})
    }
  },
  getQuestion: async (req, res) =>{
    try {
      const {question_id} = req.params;
      if(!question_id){
        return res.status(400).json({ message: "all params required" });
      }
      const response = await topicService.getQuestion(question_id);
      res.status(200).json(response);
    } catch (error) {
      res.status(400).json({error: error.message || error})
    }
  }
};

export default topicController;
