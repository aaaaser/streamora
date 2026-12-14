use std::fmt;

use serde::Serialize;

/// Consistent error type returned by Streamora backend services and Tauri commands.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum BackendError {
    Internal(String),
    Unavailable(String),
}

impl BackendError {
    pub fn internal(message: impl Into<String>) -> Self {
        Self::Internal(message.into())
    }

    pub fn unavailable(message: impl Into<String>) -> Self {
        Self::Unavailable(message.into())
    }

    pub fn code(&self) -> &'static str {
        match self {
            Self::Internal(_) => "INTERNAL_ERROR",
            Self::Unavailable(_) => "RUNTIME_UNAVAILABLE",
        }
    }

    pub fn message(&self) -> &str {
        match self {
            Self::Internal(msg) | Self::Unavailable(msg) => msg,
        }
    }
}

impl fmt::Display for BackendError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        write!(f, "{}: {}", self.code(), self.message())
    }
}

impl std::error::Error for BackendError {}

#[derive(Serialize)]
struct SerializedBackendError<'a> {
    code: &'static str,
    message: &'a str,
}

impl Serialize for BackendError {
    fn serialize<S>(&self, serializer: S) -> Result<S::Ok, S::Error>
    where
        S: serde::Serializer,
    {
        let payload = SerializedBackendError {
            code: self.code(),
            message: self.message(),
        };
        payload.serialize(serializer)
    }
}

pub type BackendResult<T> = Result<T, BackendError>;
