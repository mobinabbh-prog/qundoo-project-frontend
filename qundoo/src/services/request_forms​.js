import { apiRequest } from "./api";

export async function send_request_form(form_data) {
  const endpoint = "/api/RequestForms";

  const data = await apiRequest(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      Name: form_data.Name,
      text: form_data.text,
      subject: form_data.subject,
      phoneNumber: form_data.phoneNumber,
    }),
  });
  return data
}
