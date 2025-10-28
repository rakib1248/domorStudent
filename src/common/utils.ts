export interface UploadedFileType extends Express.Multer.File {
  fieldname: string;
  originalname: string;
  encoding: string;
  mimetype: string;
  size: number;
  destination: string;
  filename: string;
  path: string;
  buffer: Buffer;
}

// create slug
export function generateSlug(text: string): string {
  return text
    .toString()
    .trim()
    .toLowerCase()

    .replace(/[\s\W-]+/g, '-')

    .replace(/^-+|-+$/g, '');
}

export const verificationEmailTemplate = (
  name: string,
  code: string,
): string => `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Email Verification</title>
  </head>
  <body style="font-family: Arial, sans-serif; background: #f9f9f9; padding: 20px;">
    <div style="max-width: 600px; background: white; padding: 30px; border-radius: 10px; margin: auto;">
      <h2 style="color: #2563eb;">Hello ${name},</h2>
      <p>Thank you for signing up. Please verify your email using the code below:</p>
      <h3 style="background: #2563eb; color: white; padding: 10px 20px; border-radius: 5px; display: inline-block;">
        ${code}
      </h3>
      <p>If you didn’t request this, you can safely ignore this email.</p>
    </div>
  </body>
  </html>
`;
