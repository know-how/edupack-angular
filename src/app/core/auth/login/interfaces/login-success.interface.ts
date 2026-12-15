export interface LoginSuccess {
  jwtToken?: string;
  refreshToken?: string;
  tokenType?: string;
  twoFactorRequired?: boolean;
  challengeToken?: string;
  mustChangePassword?: boolean;
  twoFactorSetupRequired?: boolean;
}
