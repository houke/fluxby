use serde::Serialize;

#[derive(Serialize)]
pub struct TypeSafeResponse {
    status: u16,
    body: String,
}

/// A fixed-endpoint native request avoids webview CORS. Never accepts a URL
/// from JavaScript, follows redirects, or logs the caller's API key.
#[tauri::command]
pub async fn typesafe_request(
    api_key: String,
    payload: serde_json::Value,
) -> Result<TypeSafeResponse, String> {
    // Reuse the ring provider used by the updater. Installation is idempotent:
    // another plugin/request may already have installed the process default.
    let _ = rustls::crypto::ring::default_provider().install_default();
    let client = reqwest::Client::builder()
        .redirect(reqwest::redirect::Policy::none())
        .timeout(std::time::Duration::from_secs(15))
        .build()
        .map_err(|e| format!("TypeSafe client: {e}"))?;
    let response = client
        .post("https://api.typesafe.ai/v1/systemone")
        .bearer_auth(api_key)
        .json(&payload)
        .send()
        .await
        .map_err(|e| format!("TypeSafe network request: {e}"))?;
    let status = response.status().as_u16();
    let body = response
        .text()
        .await
        .map_err(|e| format!("TypeSafe response: {e}"))?;
    Ok(TypeSafeResponse { status, body })
}

#[cfg(test)]
mod typesafe_tests {
    #[test]
    #[ignore = "live network smoke test using a deliberately invalid key"]
    fn native_transport_reaches_typesafe() {
        let response = tauri::async_runtime::block_on(super::typesafe_request(
            "fluxby-invalid-smoke-test-key".into(),
            serde_json::json!({
                "model": "jev-latest",
                "state": {"purpose": "Fluxby native transport smoke test"},
                "questions": {"connection": {"type": "noul", "instructions": "Received?"}}
            }),
        ))
        .expect("native HTTPS request should return a provider response");
        assert!(
            matches!(response.status, 401 | 403),
            "expected authentication rejection, got {}",
            response.status
        );
    }
}
