import jwt from "jsonwebtoken"

export const verifyToken = (req, res, next) => {
    try {
        const token = req.cookies.access_token || req.header("Authorization")?.replace("Bearer ", "")
        if (!token) {
            return res.status(401).json({ message: "Unauthorized" })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret")
        req.user = decoded

        next()
    } catch (error) {
        return res.status(403).json({ message: "Invalid or expired token" })
    }
}
