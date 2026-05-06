// import solveDoubt from '../services/ai.service.js';

// export default async function getReview(req,res) {
//     const code = req.body.code;

//     if(!code) {
//         return res.status(400).json("Prompt is required");
//     }

//     const response =  await solveDoubt(code);

//     return res.status(200).json(response);
// };


import solveDoubt from "../services/ai.service.js";

export default async function getReview(req, res) {
  try {
    const code = req.body.code;

    if (!code) {
      return res.status(400).json({
        message: "Prompt is required",
      });
    }

    const response = await solveDoubt(code);

    return res.status(200).json({
      message: response,
    });
  } catch (err) {
    console.error("Review Error:", err);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
}