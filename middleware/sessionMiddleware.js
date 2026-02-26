import UserSession from '../models/UserSession.js';

const protectSession = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];

            const session = await UserSession.findOne({ sessionToken: token });

            if (!session) {
                return res.status(401).json({ error: 'Session expired or invalid' });
            }

            req.session = session;
            next();
        } catch (error) {
            console.error(error);
            return res.status(401).json({ error: 'Not authorized, session failed' });
        }
    } else {
        return res.status(401).json({ error: 'Not authorized, no session token' });
    }
};

export default protectSession;
