// pages/api/auth/register.ts
import type { NextApiRequest, NextApiResponse } from "next"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  const { email, password, name } = req.body

  if (!email || !password) {
    return res.status(400).json({ error: "Email si parola sunt obligatorii" })
  }

  if (password.length < 6) {
    return res.status(400).json({ error: "Parola trebuie sa aiba minim 6 caractere" })
  }

  try {
    const existing = await prisma.user.findUnique({ where: { email } })
    if (existing) {
      return res.status(400).json({ error: "Exista deja un cont cu acest email" })
    }

    const hashed = await bcrypt.hash(password, 12)

    const user = await prisma.user.create({
      data: { email, password: hashed, name: name || null }
    })

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: "7d" }
    )

    res.setHeader("Set-Cookie", `token=${token}; HttpOnly; Path=/; Max-Age=${7 * 24 * 60 * 60}; SameSite=Strict`)

    return res.status(201).json({
      user: { id: user.id, email: user.email, name: user.name }
    })
  } catch (error) {
    return res.status(500).json({ error: "Eroare server. Incearca din nou." })
  }
}