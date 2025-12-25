# SELSIPADS — UI/UX FINAL SPEC (UI-FIRST)

## TUJUAN
Dokumen ini adalah **acuan tunggal** untuk seluruh pengerjaan UI/UX Selsipads.
Semua agent AI WAJIB mengikuti dokumen ini.
Backend, API, dan Smart Contract **BELUM DIBANGUN** dan **TIDAK BOLEH diasumsikan**.

---

## PRINSIP UTAMA
1. UI adalah sumber kebenaran (UI-driven architecture)
2. Tidak ada asumsi API / backend / blockchain
3. Semua logic bersifat visual & state-based
4. UI harus bisa hidup dengan MOCK DATA 100%
5. Tidak boleh menambahkan fitur di luar spesifikasi

---

## GLOBAL UI STATE MACHINE (WAJIB)
Setiap modul UI WAJIB mengikuti state berikut:

idle  
draft  
configuring  
validating  
ready  
published  
active  
paused  
ended  
archived  

Tidak boleh:
- lompat state
- membuat state baru
- menafsirkan state sendiri

---

## GLOBAL UI LAYERS
UI membaca state dalam urutan ini:

1. System State  
   - booting
   - maintenance
   - degraded
   - operational

2. Session State  
   - guest
   - wallet_connected
   - authenticated
   - restricted
   - banned

3. Module State  
   - mengikuti lifecycle di atas

Jika salah satu layer membatasi → CTA HARUS NONAKTIF.

---

## PRESALE UI FLOW (FINAL)
idle  
→ draft  
→ configuring  
→ validating  
→ ready  
→ published  
→ upcoming  
→ live  
→ filled | ended  
→ claimable  
→ archived  

Catatan:
- `claimable` adalah sub-mode UI, bukan state baru
- Semua countdown & status berbasis mock time

---

## FAIRLAUNCH UI FLOW
idle  
→ draft  
→ configuring  
→ validating  
→ ready  
→ published  
→ live  
→ ended  
→ claimable  
→ archived  

---

## ACTION RULE (WAJIB)
UI Button hanya aktif jika:
- system_state = operational
- session_state = authenticated
- module_state mengizinkan action

Tidak boleh ada CTA aktif di state yang tidak sah.

---

## ERROR HANDLING
Error adalah overlay UI, bukan lifecycle state.
Error tidak mengubah state utama.

---

## OUTPUT YANG DIHARAPKAN DARI UI
- Fully clickable UI
- Mock data & mock response
- Static countdown (fake timer)
- Placeholder tx hash / address
- No real logic execution

---

## LARANGAN KERAS
❌ Jangan buat API call  
❌ Jangan buat backend assumption  
❌ Jangan buat smart contract logic  
❌ Jangan menambahkan fitur baru  
❌ Jangan mengubah state machine  

---

## DEFINISI SELESAI
UI dianggap selesai jika:
- Semua state bisa dipreview
- Semua CTA sesuai rule
- Semua flow bisa diklik tanpa error
