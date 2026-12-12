import { Hono } from 'hono'
import { z } from 'zod'
import type { AppContext } from '../env'
import { requireUser } from '../middleware/auth'
import { validate } from '../validator'

/** Example of routes that need a signed-in user. Replace with your own resources. */
const me = new Hono<AppContext>()

me.use('*', requireUser)

me.get('/', c => c.json({ userId: c.get('userId') }))

// validate() rejects a bad body with a 400 before the handler runs, and types `c.req.valid`.
const noteSchema = z.object({ text: z.string().trim().min(1).max(500) })

me.post('/notes', validate('json', noteSchema), c => {
  const { text } = c.req.valid('json')
  return c.json({ id: crypto.randomUUID(), userId: c.get('userId'), text }, 201)
})

export default me
