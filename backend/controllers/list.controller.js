import List from "../models/list.model.js";
import mongoose from "mongoose";

export const createList = async (req, res) => {
  try {
    const { title, completed, priority, dueDate } = req.body;

    const taskList = await List.create({
      title,
      completed,
      priority,
      dueDate,
    });

    res.status(201).json({
      success: true,
      data: taskList,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const AllList = async (req, res) => {
  try {
    const data = await List.find();
    res.status(200).json({
      success: true,
      count: data.length,
      data: data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const updateList = async (req, res) => {
  try {
    const { id } = req.params;

    // 1️⃣ Check if ID is valid Mongo ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID format",
      });
    }

    // 2️⃣ Find and update task
    const updatedTask = await List.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,         // return updated document
        runValidators: true // enforce schema validation
      }
    );

    // 3️⃣ If task not found
    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    // 4️⃣ Success response
    res.status(200).json({
      success: true,
      data: updatedTask,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const deleteList = async (req, res) => {
  try {
    const { id } = req.params;

    // 1️⃣ Validate ID format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID format",
      });
    }

    // 2️⃣ Delete task
    const deletedTask = await List.findByIdAndDelete(id);

    // 3️⃣ If task not found
    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found",
      });
    }

    // 4️⃣ Success
    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      data: deletedTask,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};