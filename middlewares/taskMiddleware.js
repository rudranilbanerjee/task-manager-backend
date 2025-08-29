    const validate = (schema) => (req, res, next) => {
        const { error } = schema.validate(req.body); // Or req.query, req.params
        if (error) {
            return res.status(400).json({ message: error.details[0].message });
        }
        next(); // Proceed to the next middleware or route handler
    };

    module.exports = {
        validate
    };