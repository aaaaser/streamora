use crate::errors::{BackendError, BackendResult};
use crate::models::{AppInfo, RuntimeEnvironmentInfo, RuntimeStatus};

const DEFAULT_APP_NAME: &str = "Streamora";
const RUNTIME_NAME: &str = "tauri";

fn resolve_app_name(product_name: Option<&str>) -> String {
    match product_name {
        Some(name) if !name.trim().is_empty() => name.trim().to_string(),
        _ => DEFAULT_APP_NAME.to_string(),
    }
}

fn current_build_profile() -> &'static str {
    if cfg!(debug_assertions) {
        "debug"
    } else {
        "release"
    }
}

/// Builds application metadata from runtime package configuration and compile/host platform constants.
pub fn build_app_info(product_name: Option<&str>, package_version: &str) -> BackendResult<AppInfo> {
    let trimmed_version = package_version.trim();
    if trimmed_version.is_empty() {
        return Err(BackendError::internal(
            "Application version metadata is unavailable.",
        ));
    }

    Ok(AppInfo {
        name: resolve_app_name(product_name),
        package_name: env!("CARGO_PKG_NAME").to_string(),
        version: trimmed_version.to_string(),
        os: std::env::consts::OS.to_string(),
        arch: std::env::consts::ARCH.to_string(),
        os_family: std::env::consts::FAMILY.to_string(),
        environment: RuntimeEnvironmentInfo {
            runtime: RUNTIME_NAME.to_string(),
            tauri_version: tauri::VERSION.to_string(),
            build_profile: current_build_profile().to_string(),
        },
    })
}

/// Builds internal backend readiness status without making external streaming platform claims.
pub fn build_runtime_status(product_name: Option<&str>) -> BackendResult<RuntimeStatus> {
    Ok(RuntimeStatus {
        ok: true,
        app_name: resolve_app_name(product_name),
        ready: true,
        runtime: RUNTIME_NAME.to_string(),
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn builds_app_info_with_config_metadata() {
        let info = build_app_info(Some("Streamora"), env!("CARGO_PKG_VERSION"))
            .expect("app info should build");

        assert_eq!(info.name, "Streamora");
        assert_eq!(info.package_name, env!("CARGO_PKG_NAME"));
        assert_eq!(info.version, env!("CARGO_PKG_VERSION"));
        assert_eq!(info.os, std::env::consts::OS);
        assert_eq!(info.arch, std::env::consts::ARCH);
        assert_eq!(info.os_family, std::env::consts::FAMILY);
        assert_eq!(info.environment.runtime, "tauri");
        assert_eq!(info.environment.tauri_version, tauri::VERSION);
    }

    #[test]
    fn rejects_empty_version() {
        let result = build_app_info(Some("Streamora"), "   ");
        assert!(result.is_err());
    }

    #[test]
    fn builds_runtime_status() {
        let status = build_runtime_status(None).expect("runtime status should build");

        assert!(status.ok);
        assert!(status.ready);
        assert_eq!(status.app_name, "Streamora");
        assert_eq!(status.runtime, "tauri");
    }
}
