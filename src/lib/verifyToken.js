import jwt from "jsonwebtoken";

export function verifyToken(req) {
  const token = req.cookies.get("token")?.value;
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded; // { id, role }
  } catch (err) {
    return null;
  }
}
