use serde::Serialize;

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct RuntimeEnvironmentInfo {
    pub runtime: String,
    pub tauri_version: String,
    pub build_profile: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct AppInfo {
    pub name: String,
    pub package_name: String,
    pub version: String,
    pub os: String,
    pub arch: String,
    pub os_family: String,
    pub environment: RuntimeEnvironmentInfo,
}
