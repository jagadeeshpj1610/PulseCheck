// const jwt = require("jsonwebtoken");
// const config = require('../config/index')

// const verifyToken = (req, res, next) => {
//     try {
//         let token = null;
//         const authHeader = req.headers.authorization;

//         if (authHeader) {
//             const [scheme, value] = authHeader.split(" ");
//             if (scheme === "Bearer" && value) {
//                 token = value;
//             }
//         }

//         if (!token) {
//             return res.status(401).json({ success: false, message: "Access denied. No token provided." });
//         }

//         const decoded = jwt.verify(token, config.JWT_SECRET, { algorithms: ["HS256"] });

//         req.user = {
//             id: decoded.id,
//         };

//         next();
//     } catch (error) {
//         return res.status(401).json({
//             success: false,
//             message: "Invalid or expired token."
//         });
//     }
// };

// module.exports = { verifyToken }

import jwt from 'jsonwebtoken';
import config from '../config/index';
import { Request, Response, NextFunction } from 'express'

const verifyToken = (req: Request, res: Response, next: NextFunction): void => {
    try {
        let token: string | null = null;
        const authHeader = req.headers.authorization;
        if (authHeader) {
            const [scheme, value] = authHeader.split(" ");
            if (scheme === "Bearer" && value) {
                token = value;
            }
        }

        if (!token) {
            res.status(401).json({ success: false, message: "Access denied. No token provided." });
            return;
        }
        const decoded = jwt.verify(token, config.JWT_SECRET, { algorithms: ["HS256"] }) as { id: string };
    
        if (typeof decoded !== "object" ||
            typeof decoded.id !== "string") {
            res.status(401).json({
                success: false,
                message: "Invalid token payload."
            });
            return;
        }

        req.user = {
            id: decoded.id
        };
        next();
    } catch (error) {
        res.status(401).json({
            success: false,
            message: "Invalid or expired token."
        });
    }
}

export {verifyToken}