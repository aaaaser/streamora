use serde::Serialize;

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct RuntimeStatus {
    pub ok: bool,
    pub app_name: String,
    pub ready: bool,
    pub runtime: String,
}
