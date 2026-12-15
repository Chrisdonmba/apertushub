

module.exports = {
    // get_home: (req, res) => { },

    get_home: (req, res) => {
        try {
            res.render("home");
        } catch (error) {
            console.error(error);
            res.status(500).send("Internal Server Error");
        }
    }
}