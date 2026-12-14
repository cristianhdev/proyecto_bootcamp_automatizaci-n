import 'dotenv/config';

export interface BbvaCredentials {
  readonly tipoDocumento: string;
  readonly user: string;
  readonly password: string;
}

function requireEnv(name: 'TIPO_DOCUMENTO' | 'USER' | 'PASSWORD'): string {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`${name} no está definida en el archivo .env`);
  }

  return value;
}

export const bbvaCredentials: BbvaCredentials = {
  tipoDocumento: requireEnv('TIPO_DOCUMENTO'),
  user: requireEnv('USER'),
  password: requireEnv('PASSWORD'),
};