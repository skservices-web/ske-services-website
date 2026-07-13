interface UserTemplateProps {
  name: string;
  inquiryId: string;
}

export const getUserEmailTemplate = ({
  name,
  inquiryId,
}: UserTemplateProps): string => {
  return `
<!DOCTYPE html>

<html>

<head>

<meta charset="UTF-8">

<title>SKE Services</title>

</head>

<body style="margin:0;padding:40px;background:#f4f6f8;font-family:Arial,sans-serif;">

<div style="max-width:650px;margin:auto;background:#ffffff;border-radius:10px;padding:40px;">

<h1 style="color:#0f172a;">

SKE SERVICES

</h1>

<hr>

<h2>Hello ${name},</h2>

<p>

Thank you for contacting

<b>SKE Services.</b>

</p>

<p>

We have successfully received your inquiry.

</p>

<h3>

Inquiry ID

</h3>

<div style="padding:15px;background:#eff6ff;border-radius:8px;">

<b>${inquiryId}</b>

</div>

<p>

Our team will contact you shortly.

</p>

<p>

Thank you.

</p>

<hr>

<p>

Regards,

<br>

<b>SKE Services Team</b>

</p>

</div>

</body>

</html>
`;
};