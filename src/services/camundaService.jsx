// src/services/camundaService.js

const CAMUNDA_AUTH_URL = "https://login.cloud.camunda.io/oauth/token";
const PROCESS_INSTANCE_URL =
  "https://syd-1.zeebe.camunda.io:443/ccd13e6e-9365-4c0a-a69f-de46ff8ff4b0/v2/process-instances";

const CLIENT_DETAILS = {
  grant_type: "client_credentials",
  audience: "zeebe.camunda.io",
  client_id: "GcWK5wakmOIIzAraE9avJKboVCgNY9yq",
  client_secret:
    "fmhxf6DVgzDVfphJxqdr1vK0l7ArvqW4YlVBkcw7SGKstzK-uP2QLQr1GQqbKGRR",
};

// ✅ Get access token from Camunda
async function getCamundaAccessToken() {
  const response = await fetch(CAMUNDA_AUTH_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(CLIENT_DETAILS),
  });

  if (!response.ok) throw new Error("Failed to fetch token");
  const data = await response.json();
  return data.access_token;
}

// ✅ Start Camunda process instance
export async function startPhoneRequestProcess(formData) {
  const token = await getCamundaAccessToken();

  const requestBody = {
    processDefinitionId: "new-it-request-workflow",
    processDefinitionVersion: -1,
    variables: {
      requestType: "hardware",
      description: `Request for ${formData.phoneModel} at ${formData.workstation}. Justification: ${formData.justification}`,
      requestedBy: "User1",
    },
  };

  const response = await fetch(PROCESS_INSTANCE_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(requestBody),
  });

  if (!response.ok) {
    throw new Error(`Failed to start process: ${response.status}`);
  }

  return response.json();
}
