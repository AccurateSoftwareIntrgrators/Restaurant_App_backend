import bcrypt from 'bcrypt';

const SALT_ROUNDS = Number(process.env.SALT_ROUNDS) || 12;

export const hashPassword = async (password) => {

      console.log('hashPassword args:', typeof password, typeof SALT_ROUNDS);

 if (typeof password !== 'string' || !password) {
    throw new Error('Password is required');
  }

const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
return hashedPassword;
}