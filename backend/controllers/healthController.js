const checkHealth = (req, res) => {
    res.status(200).json({
        success: true,
        message: "SkillSwap backend is healthy!"
    });
};

module.exports = { checkHealth };