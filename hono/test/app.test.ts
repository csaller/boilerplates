import { sign } from 'hono/jwt'
import { describe, expect, it } from 'vitest'
import { authHeaders, INTERNAL_HEADERS, request } from './helpers'

describe('public routes', () => {
  it('serves /health without credentials and echoes a request id', async () => {
    const res = await request('/health')
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ status: 'healthy', environment: 'test' })
    expect(res.headers.get('X-Request-Id')).toBeTruthy()
  })

  it('answers CORS preflight only for allowlisted origins', async () => {
    const preflight = (origin: string) =>
      request('/me', {
        method: 'OPTIONS',
        headers: { Origin: origin, 'Access-Control-Request-Method': 'GET' }
      })

    const allowed = await preflight('http://localhost:3000')
    expect(allowed.headers.get('Access-Control-Allow-Origin')).toBe('http://localhost:3000')

    const denied = await preflight('https://evil.example')
    expect(denied.headers.get('Access-Control-Allow-Origin')).toBeNull()
  })
})

describe('auth', () => {
  it('rejects a missing token with the standard error body', async () => {
    const res = await request('/me')
    expect(res.status).toBe(401)
    expect(await res.json()).toEqual({ code: 'UNAUTHORIZED', status: 401, message: 'Unauthorized' })
  })

  it('rejects a token signed with another secret', async () => {
    const token = await sign({ sub: 'user_1' }, 'wrong-secret', 'HS256')
    const res = await request('/me', { headers: { Authorization: `Bearer ${token}` } })
    expect(res.status).toBe(401)
  })

  it('rejects an expired token', async () => {
    const token = await sign(
      { sub: 'user_1', exp: Math.floor(Date.now() / 1000) - 60 },
      'test-jwt-secret'
    )
    const res = await request('/me', { headers: { Authorization: `Bearer ${token}` } })
    expect(res.status).toBe(401)
  })

  it('identifies the user from a valid token', async () => {
    const res = await request('/me', { headers: await authHeaders('user_42') })
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ userId: 'user_42' })
  })

  it('does not let the internal key stand in for a user', async () => {
    const res = await request('/me', { headers: INTERNAL_HEADERS })
    expect(res.status).toBe(401)
  })
})

describe('internal routes', () => {
  it('accepts the internal key', async () => {
    const res = await request('/internal/env', { headers: INTERNAL_HEADERS })
    expect(res.status).toBe(200)
    expect(await res.json()).toMatchObject({ hasJwtSecret: true, hasInternalKey: true })
  })

  it('forbids a signed-in user without the key', async () => {
    const res = await request('/internal/env', { headers: await authHeaders() })
    expect(res.status).toBe(403)
  })
})

describe('validation and errors', () => {
  const post = async (body: unknown) =>
    request('/me/notes', {
      method: 'POST',
      headers: { ...(await authHeaders()), 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })

  it('creates a note from a valid body', async () => {
    const res = await post({ text: '  hello ' })
    expect(res.status).toBe(201)
    expect(await res.json()).toMatchObject({ userId: 'user_1', text: 'hello' })
  })

  it('answers an invalid body with the standard 400 error', async () => {
    const res = await post({ text: '' })
    expect(res.status).toBe(400)
    expect(await res.json()).toMatchObject({ code: 'BAD_REQUEST', status: 400 })
  })

  it('refuses an oversized body', async () => {
    const res = await post({ text: 'x'.repeat(2 * 1024 * 1024) })
    expect(res.status).toBe(413)
  })

  it('answers an unknown route with the standard 404', async () => {
    const res = await request('/nope', { headers: await authHeaders() })
    expect(res.status).toBe(404)
    expect(await res.json()).toEqual({ code: 'NOT_FOUND', status: 404, message: 'Not found' })
  })
})
