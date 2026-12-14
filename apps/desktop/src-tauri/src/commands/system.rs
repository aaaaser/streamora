use crate::errors::BackendResult;
use crate::models::{AppInfo, RuntimeStatus};
use crate::services::app_service;

#[tauri::command]
pub fn get_app_info(app: tauri::AppHandle) -> BackendResult<AppInfo> {
    let product_name = app.config().product_name.as_deref();
    let version = app.package_info().version.to_string();

    app_service::build_app_info(product_name, &version)
}

#[tauri::command]
pub fn get_runtime_status(app: tauri::AppHandle) -> BackendResult<RuntimeStatus> {
    let product_name = app.config().product_name.as_deref();

    app_service::build_runtime_status(product_name)
}
