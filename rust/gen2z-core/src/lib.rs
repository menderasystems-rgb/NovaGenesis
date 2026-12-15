//! Núcleo Rust futuro de Gen2Z: semillas, grafos, planificación y rendimiento.
//! Gen2Z-0/1 usa Python como arnés rápido; los contratos JSON separan el lenguaje.

pub fn derive_seed(master: &str, context: &str) -> u64 {
    // FNV-1a de juguete para fijar la interfaz; producción usará BLAKE3/HMAC.
    let mut hash: u64 = 0xcbf29ce484222325;
    for byte in master.bytes().chain(b"/".iter().copied()).chain(context.bytes()) {
        hash ^= byte as u64;
        hash = hash.wrapping_mul(0x100000001b3);
    }
    hash
}

pub fn fertility_score(energy: f64, matter: f64, stability: f64, chemistry: f64, information: f64, time: f64, uncertainty: f64) -> f64 {
    0.22 * energy + 0.22 * matter + 0.18 * stability + 0.20 * chemistry + 0.12 * information + 0.06 * time - 0.08 * uncertainty
}
