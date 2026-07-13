interface AdminTemplateProps {
  inquiryId: string;

  name: string;

  email: string;

  phone: string;

  company?: string;

  message: string;
}

export const getAdminEmailTemplate = ({
  inquiryId,
  name,
  email,
  phone,
  company,
  message,
}: AdminTemplateProps): string => {
  return `
<!DOCTYPE html>

<html>

<body>

<h2>

🚨 New Contact Inquiry

</h2>

<hr>

<p>

<b>Inquiry ID :</b>

${inquiryId}

</p>

<p>

<b>Name :</b>

${name}

</p>

<p>

<b>Email :</b>

${email}

</p>

<p>

<b>Phone :</b>

${phone}

</p>

<p>

<b>Company :</b>

${company || "-"}

</p>

<p>

<b>Message :</b>

${message}

</p>

</body>

</html>
`;
};