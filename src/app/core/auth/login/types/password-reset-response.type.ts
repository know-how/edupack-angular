export interface PasswordResetResponse {
    message: string;
    /** Present only in dev builds where SMTP is not configured. */
    resetToken?: string | null;
}
