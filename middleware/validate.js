module.exports = (schema) => {
    const {error} = schema.validate(req.body);
    if(error) return resizeBy.status(400).json({error: error.details[0].message});
    next();
};