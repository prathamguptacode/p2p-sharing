import { Request, Response } from "express";

export function recieve(req: Request, res: Response) {
  const files = req.files
  if (files === undefined) {
    return res.status(404).json({ message: "Files not found" })
  }
  res.json({ message: "Files shared successfully" })
}
