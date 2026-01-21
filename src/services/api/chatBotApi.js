// src/services/api/chatBotApi.js
import axios from "axios";

// إعدادات API
const BASE_URL = "https://localhost:7021/api";

const chatBotApi = {
  /**
   * إرسال رسالة إلى شات بوت
   * @param {string} message نص الرسالة
   * @returns {Promise<Object>} { answer: "..." }
   */
  sendMessage: async (message) => {
    if (!message || message.trim() === "") {
      throw new Error("Message cannot be empty");
    }

    try {
      const response = await axios.post(
        `${BASE_URL}/ChatBot/send`,
        { message },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // نتوقع أن السيرفر يرسل { answer: "..." }
      return response.data;
    } catch (error) {
      console.error("ChatBot API error:", error);

      // إذا كان السيرفر رد بخطأ
      if (error.response && error.response.data) {
        throw error.response.data;
      } else {
        throw { error: error.message || "Unknown error" };
      }
    }
  },
};

export default chatBotApi;
