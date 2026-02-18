import Contact from "../models/contact.model.js";


export const sendMessage = async (req, res) => {
  try {
    const { name, email, mobile, subject, message } = req.body;

  
    if (!name || !email || !mobile || !subject || !message) {
      return res.json({
        success: false,
        message: "All fields are required!",
      });
    }

   
    const newMessage = new Contact({
      name,
      email,
      mobile,
      subject,
      message,
    });

    await newMessage.save();

    res.status(200).json({
      success: true,
      message: "Message sent successfully!",
    });

  } catch (error) {
    console.error(" Contact Error:", error);
    res.json({
      success: false,
      message: "Server error! Could not send message.",
    });
  }
};

export const getAllMessages = async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      data: messages
    });
  } catch (error) {
    console.log("Error fetching contact messages:", error);
    res.status(500).json({
      success: false,
      message: "Failed to load messages",
    });
  }
};


export const deleteMessage = async (req, res) => {
  try {
    const { id } = req.params;

    await Contact.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "Message deleted successfully!",
    });
  } catch (error) {
    console.log("Delete Message Error:", error);
    res.json({
      success: false,
      message: "Failed to delete message",
    });
  }
};

