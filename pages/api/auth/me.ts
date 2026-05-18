// pages/api/auth/me.ts
import type { NextApiRequest, NextApiResponse } from "next"
import { prisma } from "@/lib/prisma"
import jwt from "jsonwebtoken"

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const token = req.cookies.token

  if (!token) {
    return res.status(401).json({ error: "Nu esti autentificat" })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string }

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, email: true, name: true, role: true }
    })

    if (!user) {
      return res.status(401).json({ error: "Utilizator negasit" })
    }

    return res.status(200).json({ user })
  } catch {
    return res.status(401).json({ error: "Token invalid" })
  }
}
