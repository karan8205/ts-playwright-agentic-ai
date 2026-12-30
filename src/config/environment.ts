export const environment = {
  baseUrl: process.env.BASE_URL ?? 'https://opensource-demo.orangehrmlive.com',
  username: process.env.ORANGEHRM_USERNAME ?? '',
  password: process.env.ORANGEHRM_PASSWORD ?? '',
};

export function assertEnvironment(): void {
  if (!environment.username || !environment.password) {
    throw new Error('ORANGEHRM_USERNAME and ORANGEHRM_PASSWORD must be set');
  }
}
