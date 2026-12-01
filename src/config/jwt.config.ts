export function secret() { const s = process.env.JWT_SECRET; if (!s || s.length < 32)
    throw new Error('Set JWT_SECRET to at least 32 characters'); return s; }
