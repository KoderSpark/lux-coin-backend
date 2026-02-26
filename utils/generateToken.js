import jwt from 'jsonwebtoken';

const generateAdminToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || '8h',
    });
};

export default generateAdminToken;
