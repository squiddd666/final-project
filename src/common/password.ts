import { argon2 } from 'node:crypto';
export async function hash(password: string, salt: Buffer): Promise<Buffer> {
    return new Promise((resolve, reject) => argon2('argon2id', { message: Buffer.from(password), nonce: salt, parallelism: 1, memory: 19456, passes: 2, tagLength: 32 }, (err, key) => err ? reject(err) : resolve(key)));
}
