import { H3Event } from 'h3'
import pool from '../db/client'

export default defineEventHandler(async (event: H3Event) => {
  const [rows] = await pool.query('SELECT * FROM products')
  return rows
})
