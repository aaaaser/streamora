pub mod commands;
pub mod errors;
pub mod models;
pub mod services;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            commands::system::get_app_info,
            commands::system::get_runtime_status,
        ])
        .run(tauri::generate_context!())
        .expect("error while running Streamora desktop application");
}
