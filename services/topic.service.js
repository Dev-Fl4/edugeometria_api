import connection from "../db/connection.js";
const topicService = {
  addContentTopicService: async (data) => {
    try {
      await connection.execute(
        "INSERT INTO tema (title, content, topic, image_url, tipe, num, video_url, form_embed) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [
          data.title,
          data.content,
          data.topic,
          data.image_url,
          data.tipe,
          data.num,
          data.video_url,
          data.form_embed,
        ]
      );
      return "Tema added succesfully";
    } catch (error) {
      throw error;
    }
  },
  getContentTopicService: async (topic) => {
    try {
      const [rows] = await connection.execute(
        "SELECT * FROM tema WHERE tema.topic = ?",
        [topic]
      );
      if (rows.length === 0) {
        return "There is not content here";
      }

      return rows;
    } catch (error) {
      throw error;
    }
  },
  saveCurrentProgresService: async (data) => {
    try {
      const column = data.type; // Asegúrate de validar que sea un nombre de columna válido
      const value = data.num;
      const userId = data.user_id;

      const query = `UPDATE user SET \`${column}\` = ? WHERE id = ?`;

      await connection.execute(query, [value, userId]);
      return "updated succesfully";
    } catch (error) {
      throw error;
    }
  },
  saveQuestion: async (data) =>{
    try {
      const [rows] = await connection.execute('INSERT INTO questions (question, topic, num) VALUES (?, ?, ?)', [data.question, data.topic, data.num])
      const questionID = rows.insertId;
      await connection.execute('INSERT INTO responses (response, question_id, correct) VALUES (?, ?, ?)', [data.response1, questionID, false ]);
      await connection.execute('INSERT INTO responses (response, question_id, correct) VALUES (?, ?, ?)', [data.response2, questionID, true]);
      await connection.execute('INSERT INTO responses (response, question_id, correct) VALUES (?, ?, ?)', [data.response3, questionID, false]);
      await connection.execute('INSERT INTO responses (response, question_id, correct) VALUES (?, ?, ?)', [data.response4, questionID, false]);
      return 'question added succesfully'
    } catch (error) {
      throw error;
    }
  },
  getQuestion: async (question_id) =>{
    try {
      const [rows] = await connection.execute('SELECT * FROM questions WHERE questions.id = ?', [question_id]);
      const [responserows] = await connection.execute('SELECT * FROM responses WHERE responses.question_id = ?', [question_id]);

      return {question: rows[0].question, responses: responserows}
    } catch (error) {
      throw error;
    }
  }
};

export default topicService;
