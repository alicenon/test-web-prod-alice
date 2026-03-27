// frontend/src/components/Hackademy/pages/AES.jsx
import React, { useState } from 'react';
import './pages.css';

const AES = () => {
  const [copied, setCopied] = useState('');

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <div className="tutorial-page">
      <header className="tutorial-header">
        <div className="breadcrumb">
          <a href="/hackademy">Hackademy</a> &gt; Crypto &gt; AES
        </div>
        <h1 className="tutorial-title">AES Encryption</h1>
        <p className="tutorial-subtitle">
          Cifrado simétrico con Advanced Encryption Standard en aplicaciones reales
        </p>
        <div className="tutorial-meta">
          <span>🕒 17 min lectura</span>
          <span>👤 @y3rm4n</span>
          <span>🏷️ Criptografía, Seguridad, Desarrollo</span>
        </div>
      </header>

      <main className="tutorial-content">
        
        <div className="note-box">
          <strong>🔐 AES Standard:</strong> Advanced Encryption Standard es el algoritmo de 
          cifrado simétrico más utilizado en el mundo. Es el estándar del gobierno de EE.UU. 
          y se usa en SSL/TLS, Wi-Fi (WPA2), disk encryption, y más.
        </div>

        <h2>¿Qué es AES?</h2>
        <p>
          AES (Advanced Encryption Standard) es un algoritmo de cifrado simétrico por bloques 
          que reemplazó a DES (Data Encryption Standard). Opera en bloques de 128 bits usando 
          claves de 128, 192 o 256 bits.
        </p>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Versión AES</th>
                <th>Tamaño Clave</th>
                <th>Rondas</th>
                <th>Seguridad</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>AES-128</strong></td>
                <td>128 bits (16 bytes)</td>
                <td>10 rondas</td>
                <td>Alta</td>
              </tr>
              <tr>
                <td><strong>AES-192</strong></td>
                <td>192 bits (24 bytes)</td>
                <td>12 rondas</td>
                <td>Muy Alta</td>
              </tr>
              <tr>
                <td><strong>AES-256</strong></td>
                <td>256 bits (32 bytes)</td>
                <td>14 rondas</td>
                <td>Extrema</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Modos de Operación AES</h2>

        <div className="tutorial-table">
          <table>
            <thead>
              <tr>
                <th>Modo</th>
                <th>Descripción</th>
                <th>¿Necesita IV?</th>
                <th>Recomendado</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>ECB</strong></td>
                <td>Electronic Codebook (NO SEGURO)</td>
                <td>No</td>
                <td>❌ Nunca usar</td>
              </tr>
              <tr>
                <td><strong>CBC</strong></td>
                <td>Cipher Block Chaining</td>
                <td>Sí</td>
                <td>⚠️ Con autenticación</td>
              </tr>
              <tr>
                <td><strong>CTR</strong></td>
                <td>Counter Mode</td>
                <td>Sí (Nonce)</td>
                <td>✅ Bueno</td>
              </tr>
              <tr>
                <td><strong>GCM</strong></td>
                <td>Galois/Counter Mode (con autenticación)</td>
                <td>Sí</td>
                <td>✅ Recomendado</td>
              </tr>
              <tr>
                <td><strong>CCM</strong></td>
                <td>Counter with CBC-MAC</td>
                <td>Sí</td>
                <td>✅ Bueno</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Conceptos Clave</h2>

        <h3>1. IV (Initialization Vector)</h3>
        <p>
          Valor aleatorio único para cada cifrado que asegura que el mismo texto plano 
          produzca diferentes textos cifrados.
        </p>
        
        <div className="code-block">
          <div className="code-header">
            <span>Generar IV seguro</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('import os\niv = os.urandom(16)  # 16 bytes para AES', 'code1')}
            >
              {copied === 'code1' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Python
import os
iv = os.urandom(16)  # 16 bytes = 128 bits

# Node.js
const crypto = require('crypto');
const iv = crypto.randomBytes(16);

# PHP
$iv = random_bytes(16);

# Características IV seguro:
# 1. Aleatorio (no predecible)
# 2. Único para cada cifrado
# 3. No necesita ser secreto (puede ir con el ciphertext)
# 4. Longitud correcta (16 bytes para AES)`}
          </code></pre>
        </div>

        <h3>2. Padding (Relleno)</h3>
        <p>
          AES trabaja en bloques de 16 bytes. Si el mensaje no es múltiplo de 16, 
          se añade padding.
        </p>
        
        <div className="code-block">
          <div className="code-header">
            <span>Tipos de padding</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('PKCS#7: añade bytes con valor = número de bytes añadidos', 'code2')}
            >
              {copied === 'code2' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Padding común: PKCS#7
# Ejemplo: mensaje de 10 bytes necesita 6 bytes de padding
# Los 6 bytes tendrán valor 0x06

Mensaje: [H][E][L][L][O][ ][W][O][R][L][D]
(11 bytes, necesitamos 5 bytes padding)
Padding: [0x05][0x05][0x05][0x05][0x05]

# Otros paddings:
# - Zero padding: rellena con 0x00
# - ANSI X.923: últimos byte = longitud
# - ISO 10126: aleatorio + último byte = longitud

# En la práctica, usar lo que provee tu librería
# (generalmente PKCS#7/PKCS#5)`}
          </code></pre>
        </div>

        <h2>AES en Python</h2>

        <h3>1. Instalación PyCryptodome</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Instalar librería de criptografía</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('pip install pycryptodome', 'code3')}
            >
              {copied === 'code3' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# PyCryptodome (fork activo de PyCrypto)
pip install pycryptodome

# O cryptography (otra buena opción)
pip install cryptography

# Verificar instalación
python3 -c "from Crypto.Cipher import AES; print('AES disponible')"`}
          </code></pre>
        </div>

        <h3>2. AES-CBC Básico</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Cifrado/Descifrado AES-CBC</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('from Crypto.Cipher import AES\nfrom Crypto.Util.Padding import pad, unpad\nimport os\n\nkey = os.urandom(32)  # AES-256\niv = os.urandom(16)', 'code4')}
            >
              {copied === 'code4' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`from Crypto.Cipher import AES
from Crypto.Util.Padding import pad, unpad
import os

# Generar clave e IV (Initialization Vector)
key = os.urandom(32)  # 32 bytes = 256 bits (AES-256)
iv = os.urandom(16)   # 16 bytes para CBC

# Mensaje a cifrar
message = b"Secret message for encryption"
print(f"Original: {message}")

# CIFRAR
cipher = AES.new(key, AES.MODE_CBC, iv)
padded_message = pad(message, AES.block_size)
ciphertext = cipher.encrypt(padded_message)
print(f"Ciphertext (hex): {ciphertext.hex()}")
print(f"IV (hex): {iv.hex()}")

# DESCIFRAR
cipher = AES.new(key, AES.MODE_CBC, iv)
decrypted_padded = cipher.decrypt(ciphertext)
decrypted_message = unpad(decrypted_padded, AES.block_size)
print(f"Decrypted: {decrypted_message}")

# Verificar
assert message == decrypted_message
print("✓ Cifrado/descifrado exitoso")`}
          </code></pre>
        </div>

        <h3>3. AES-GCM (Recomendado)</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>AES-GCM con autenticación</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('cipher = AES.new(key, AES.MODE_GCM, nonce=nonce)\nciphertext, tag = cipher.encrypt_and_digest(plaintext)', 'code5')}
            >
              {copied === 'code5' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`from Crypto.Cipher import AES
import os

# AES-GCM (Galois/Counter Mode)
# Incluye autenticación integrada

key = os.urandom(32)  # AES-256
nonce = os.urandom(12)  # GCM recomienda 12 bytes para nonce
plaintext = b"Confidential data"

# CIFRAR con GCM
cipher = AES.new(key, AES.MODE_GCM, nonce=nonce)
ciphertext, tag = cipher.encrypt_and_digest(plaintext)

print(f"Plaintext: {plaintext}")
print(f"Ciphertext: {ciphertext.hex()}")
print(f"Tag (autenticación): {tag.hex()}")
print(f"Nonce: {nonce.hex()}")

# Para transmitir/store: ciphertext + tag + nonce

# DESCIFRAR y VERIFICAR
try:
    cipher = AES.new(key, AES.MODE_GCM, nonce=nonce)
    decrypted = cipher.decrypt_and_verify(ciphertext, tag)
    print(f"Decrypted: {decrypted}")
    print("✓ Autenticación exitosa")
except ValueError as e:
    print(f"✗ Error de autenticación: {e}")
    # Ciphertext modificado o tag incorrecto

# Ventajas de GCM:
# 1. Autenticación integrada (detecta modificaciones)
# 2. Paralelizable (más rápido)
# 3. No necesita padding
# 4. Estándar para TLS 1.2/1.3`}
          </code></pre>
        </div>

        <h2>AES en Node.js</h2>

        <h3>1. Crypto Module (built-in)</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Node.js Crypto Module</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('const crypto = require(\'crypto\');\nconst key = crypto.randomBytes(32);\nconst iv = crypto.randomBytes(16);', 'code6')}
            >
              {copied === 'code6' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`const crypto = require('crypto');

// AES-256-CBC
const algorithm = 'aes-256-cbc';
const key = crypto.randomBytes(32);  // 256 bits
const iv = crypto.randomBytes(16);   // 128 bits

const plaintext = 'Secret message';

// CIFRAR
function encrypt(text) {
    const cipher = crypto.createCipheriv(algorithm, key, iv);
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return encrypted;
}

// DESCIFRAR
function decrypt(encrypted) {
    const decipher = crypto.createDecipheriv(algorithm, key, iv);
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
}

// Uso
const ciphertext = encrypt(plaintext);
console.log('Ciphertext:', ciphertext);

const decrypted = decrypt(ciphertext);
console.log('Decrypted:', decrypted);

// AES-GCM en Node.js
function encryptGCM(text) {
    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    const tag = cipher.getAuthTag();
    return { encrypted, tag: tag.toString('hex') };
}

function decryptGCM(encrypted, tag) {
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
    decipher.setAuthTag(Buffer.from(tag, 'hex'));
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
}`}
          </code></pre>
        </div>

        <h2>AES en PHP</h2>
        
        <div className="code-block">
          <div className="code-header">
            <span>PHP OpenSSL Functions</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('$cipher = "aes-256-cbc";\n$key = openssl_random_pseudo_bytes(32);\n$iv = openssl_random_pseudo_bytes(16);', 'code7')}
            >
              {copied === 'code7' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`<?php
// AES-256-CBC en PHP

$method = 'aes-256-cbc';
$key = openssl_random_pseudo_bytes(32);  // 256 bits
$iv = openssl_random_pseudo_bytes(16);   // 128 bits
$plaintext = 'Secret message';

// CIFRAR
$ciphertext = openssl_encrypt(
    $plaintext,
    $method,
    $key,
    OPENSSL_RAW_DATA,
    $iv
);

// Codificar para almacenar/transmitir
$ciphertext_hex = bin2hex($ciphertext);
$iv_hex = bin2hex($iv);

echo "Ciphertext: " . $ciphertext_hex . "\\n";
echo "IV: " . $iv_hex . "\\n";

// DESCIFRAR
$decrypted = openssl_decrypt(
    hex2bin($ciphertext_hex),
    $method,
    $key,
    OPENSSL_RAW_DATA,
    hex2bin($iv_hex)
);

echo "Decrypted: " . $decrypted . "\\n";

// AES-GCM en PHP (7.1+)
if (version_compare(PHP_VERSION, '7.1.0') >= 0) {
    $method_gcm = 'aes-256-gcm';
    $tag = '';
    
    $ciphertext_gcm = openssl_encrypt(
        $plaintext,
        $method_gcm,
        $key,
        OPENSSL_RAW_DATA,
        $iv,
        $tag
    );
    
    $decrypted_gcm = openssl_decrypt(
        $ciphertext_gcm,
        $method_gcm,
        $key,
        OPENSSL_RAW_DATA,
        $iv,
        $tag
    );
    
    echo "GCM Decrypted: " . $decrypted_gcm . "\\n";
}

// Almacenar clave segura
// Nunca hardcodear en el código
// Usar variables de entorno o key management
$key_b64 = base64_encode($key);
// .env: AES_KEY="base64_encoded_key_here"
?>`}
          </code></pre>
        </div>

        <h2>AES en Bash/OpenSSL CLI</h2>
        
        <div className="code-block">
          <div className="code-header">
            <span>Comandos OpenSSL para AES</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('openssl enc -aes-256-cbc -salt -in secret.txt -out secret.enc', 'code8')}
            >
              {copied === 'code8' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Generar clave AES (256 bits = 32 bytes)
openssl rand -hex 32 > aes.key
# Resultado: 64 caracteres hex (32 bytes)

# CIFRAR archivo con AES-256-CBC
openssl enc -aes-256-cbc -salt \
  -in plaintext.txt \
  -out ciphertext.enc \
  -pass file:aes.key

# Opciones:
# -salt: añade salt (más seguro)
# -pbkdf2: usa key derivation function (recomendado)
# -iter 100000: iterations para PBKDF2

# CIFRAR con password (deriva clave)
openssl enc -aes-256-cbc -salt -pbkdf2 -iter 100000 \
  -in secret.txt \
  -out secret.enc
# Pide password por terminal

# DESCIFRAR archivo
openssl enc -d -aes-256-cbc -salt \
  -in ciphertext.enc \
  -out decrypted.txt \
  -pass file:aes.key

# Cifrar string directamente
echo "Hello World" | openssl enc -aes-256-cbc -salt -pbkdf2 -a
# -a: output base64 (para texto)

# Descifrar base64
echo "U2FsdGVkX1/..." | openssl enc -d -aes-256-cbc -salt -pbkdf2 -a

# Ver todos los algoritmos disponibles
openssl enc -list

# AES-GCM en OpenSSL 1.1.1+
openssl enc -aes-256-gcm -in file.txt -out file.enc`}
          </code></pre>
        </div>

        <h2>Errores Comunes y Seguridad</h2>

        <div className="warning-box">
          <strong>🚫 ERRORES COMUNES:</strong>
          <ul>
            <li><strong>Usar ECB mode:</strong> Patrones visibles, nunca usar para datos reales</li>
            <li><strong>IV reutilizado:</strong> Mismo IV con misma clave compromete seguridad</li>
            <li><strong>Claves hardcodeadas:</strong> Nunca poner claves en código fuente</li>
            <li><strong>Sin autenticación (CBC):</strong> Ataques de padding oracle</li>
            <li><strong>Tamaño clave incorrecto:</strong> Usar 128/192/256 bits exactos</li>
            <li><strong>IV predecible:</strong> Debe ser aleatorio/cryptográficamente seguro</li>
          </ul>
        </div>

        <h3>1. ¿Por qué NO usar ECB?</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>Demostración de patrón en ECB</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('from Crypto.Cipher import AES\nimport os\n\n# Mismo texto produce mismo cifrado en ECB\nkey = os.urandom(16)\ncipher = AES.new(key, AES.MODE_ECB)', 'code9')}
            >
              {copied === 'code9' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# Imagen famosa que muestra el problema de ECB
# https://upload.wikimedia.org/wikipedia/commons/5/56/Tux_ecb.jpg

# En código:
from Crypto.Cipher import AES
import os

key = os.urandom(16)  # AES-128
plaintext1 = b"AAAAAAAAAAAAAAAA"  # 16 As
plaintext2 = b"AAAAAAAAAAAAAAAA"  # Mismo texto

# ECB - Mismo input = mismo output
cipher_ecb = AES.new(key, AES.MODE_ECB)
ciphertext1 = cipher_ecb.encrypt(plaintext1)
ciphertext2 = cipher_ecb.encrypt(plaintext2)

print(f"ECB - Texto 1: {ciphertext1.hex()}")
print(f"ECB - Texto 2: {ciphertext2.hex()}")
print(f"¿Iguales? {ciphertext1 == ciphertext2}")  # True - ¡MAL!

# CBC - Mismo input = diferente output
iv1 = os.urandom(16)
iv2 = os.urandom(16)

cipher_cbc1 = AES.new(key, AES.MODE_CBC, iv1)
cipher_cbc2 = AES.new(key, AES.MODE_CBC, iv2)

ciphertext_cbc1 = cipher_cbc1.encrypt(plaintext1)
ciphertext_cbc2 = cipher_cbc2.encrypt(plaintext1)

print(f"\\nCBC con IV diferente:")
print(f"IV1: {iv1.hex()[:16]}... -> Cipher1: {ciphertext_cbc1.hex()[:16]}...")
print(f"IV2: {iv2.hex()[:16]}... -> Cipher2: {ciphertext_cbc2.hex()[:16]}...")
print(f"¿Iguales? {ciphertext_cbc1 == ciphertext_cbc2}")  # False - ¡BIEN!`}
          </code></pre>
        </div>

        <h3>2. Padding Oracle Attacks</h3>
        <p>
          En CBC sin autenticación, un atacante puede descifrar el texto modificando 
          el ciphertext y observando errores de padding.
        </p>
        
        <div className="code-block">
          <div className="code-header">
            <span>Protección contra Padding Oracle</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('# Siempre usar autenticación con CBC\n# HMAC o mejor: usar GCM/CCM que incluyen autenticación', 'code10')}
            >
              {copied === 'code10' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`# MAL: CBC sin autenticación
cipher = AES.new(key, AES.MODE_CBC, iv)
ciphertext = cipher.encrypt(pad(message, AES.block_size))
# Vulnerable a padding oracle attacks

# BIEN: CBC con HMAC (Encrypt-then-MAC)
from Crypto.Hash import HMAC, SHA256

# 1. Cifrar
cipher = AES.new(key_aes, AES.MODE_CBC, iv)
ciphertext = cipher.encrypt(pad(message, AES.block_size))

# 2. Calcular HMAC del ciphertext + IV
hmac = HMAC.new(key_hmac, digestmod=SHA256)
hmac.update(iv + ciphertext)
tag = hmac.digest()

# 3. Transmitir: iv + ciphertext + tag

# 4. Al recibir: verificar HMAC primero
hmac = HMAC.new(key_hmac, digestmod=SHA256)
hmac.update(received_iv + received_ciphertext)
try:
    hmac.verify(received_tag)
    # Solo entonces descifrar
    cipher = AES.new(key_aes, AES.MODE_CBC, received_iv)
    decrypted = unpad(cipher.decrypt(received_ciphertext), AES.block_size)
except ValueError:
    # Tag inválido - rechazar
    raise Exception("Autenticación fallida")

# MEJOR: Usar GCM/CCM (autenticación integrada)
cipher = AES.new(key, AES.MODE_GCM, nonce=nonce)
ciphertext, tag = cipher.encrypt_and_digest(message)
# Todo en una operación`}
          </code></pre>
        </div>

        <h2>Gestión de Claves</h2>

        <div className="tip-box">
          <strong>🔑 BUENAS PRÁCTICAS:</strong>
          <ul>
            <li><strong>Never hardcode keys:</strong> Usar variables de entorno</li>
            <li><strong>Key rotation:</strong> Cambiar claves periódicamente</li>
            <li><strong>Key derivation:</strong> PBKDF2, Argon2 para derivar de passwords</li>
            <li><strong>Secure storage:</strong> HSMs, Cloud KMS, HashiCorp Vault</li>
            <li><strong>Key separation:</strong> Diferentes claves para diferentes propósitos</li>
          </ul>
        </div>

        <h3>Derivar clave de password (PBKDF2)</h3>
        
        <div className="code-block">
          <div className="code-header">
            <span>PBKDF2 para derivar clave AES</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('from Crypto.Protocol.KDF import PBKDF2\nfrom Crypto.Hash import SHA512\n\nsalt = os.urandom(16)\nkey = PBKDF2(password, salt, dkLen=32, count=1000000, hmac_hash_module=SHA512)', 'code11')}
            >
              {copied === 'code11' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`from Crypto.Protocol.KDF import PBKDF2
from Crypto.Hash import SHA512
import os

# Nunca usar password directamente como clave
# Usar Key Derivation Function

password = b"MySecurePassword123!"
salt = os.urandom(16)  # Unique salt per user/encryption

# Derivar clave AES-256 (32 bytes) con PBKDF2
key = PBKDF2(
    password, 
    salt, 
    dkLen=32,           # 32 bytes = 256 bits
    count=1000000,      # Iteraciones (ajustar según necesidad)
    hmac_hash_module=SHA512
)

# También se puede usar Scrypt o Argon2 (más modernos)
from Crypto.Protocol.KDF import scrypt

key_scrypt = scrypt(
    password,
    salt,
    key_len=32,
    N=2**17,      # Factor de costo (memoria)
    r=8,          # Block size
    p=1           # Parallelism
)

# Para almacenar: guardar salt junto con datos cifrados
# El salt no es secreto, pero debe ser único

print(f"Password: {password}")
print(f"Salt: {salt.hex()}")
print(f"Derived key: {key.hex()[:32]}...")

# Verificación en login/descifrado:
# 1. Obtener salt almacenado
# 2. Derivar clave con password proporcionado
# 3. Usar clave derivada para descifrar
# 4. Si falla, password incorrecto`}
          </code></pre>
        </div>

        <h2>Ejemplo Completo: Sistema de Cifrado Seguro</h2>
        
        <div className="code-block">
          <div className="code-header">
            <span>Sistema completo AES-GCM con PBKDF2</span>
            <button 
              className="copy-button"
              onClick={() => handleCopy('class SecureAES:\n    def __init__(self, password):\n        self.salt = os.urandom(16)\n        self.key = PBKDF2(password, self.salt, dkLen=32, count=1000000)', 'code12')}
            >
              {copied === 'code12' ? '✅ Copiado!' : '📋 Copiar'}
            </button>
          </div>
          <pre><code>
{`from Crypto.Cipher import AES
from Crypto.Protocol.KDF import PBKDF2
from Crypto.Hash import SHA512
import os
import json
import base64

class SecureAES:
    """Sistema seguro de cifrado AES-GCM con derivación de clave"""
    
    def __init__(self, password):
        """
        Inicializar con password
        Genera salt y deriva clave
        """
        self.salt = os.urandom(16)
        self.key = PBKDF2(
            password.encode('utf-8'),
            self.salt,
            dkLen=32,      # AES-256
            count=1000000, # Iteraciones
            hmac_hash_module=SHA512
        )
    
    def encrypt(self, plaintext):
        """
        Cifrar texto con AES-GCM
        Retorna: dict con ciphertext, nonce, tag, salt (base64)
        """
        nonce = os.urandom(12)  # GCM recomienda 12 bytes
        
        cipher = AES.new(self.key, AES.MODE_GCM, nonce=nonce)
        ciphertext, tag = cipher.encrypt_and_digest(
            plaintext.encode('utf-8')
        )
        
        # Preparar para almacenar/transmitir
        return {
            'ciphertext': base64.b64encode(ciphertext).decode('utf-8'),
            'nonce': base64.b64encode(nonce).decode('utf-8'),
            'tag': base64.b64encode(tag).decode('utf-8'),
            'salt': base64.b64encode(self.salt).decode('utf-8'),
            'version': '1.0',
            'algorithm': 'AES-256-GCM-PBKDF2'
        }
    
    def decrypt(self, encrypted_data):
        """
        Descifrar datos
        encrypted_data: dict con ciphertext, nonce, tag, salt
        """
        # Decodificar base64
        ciphertext = base64.b64decode(encrypted_data['ciphertext'])
        nonce = base64.b64decode(encrypted_data['nonce'])
        tag = base64.b64decode(encrypted_data['tag'])
        
        # Si el salt es diferente, derivar clave nuevamente
        if 'salt' in encrypted_data:
            salt = base64.b64decode(encrypted_data['salt'])
            # Re-derivar clave (para cuando se carga de storage)
            key = PBKDF2(
                self.password.encode('utf-8'),
                salt,
                dkLen=32,
                count=1000000,
                hmac_hash_module=SHA512
            )
        else:
            key = self.key
        
        # Descifrar y verificar
        cipher = AES.new(key, AES.MODE_GCM, nonce=nonce)
        try:
            plaintext = cipher.decrypt_and_verify(ciphertext, tag)
            return plaintext.decode('utf-8')
        except ValueError as e:
            raise Exception(f"Decryption failed: {e}")
    
    @staticmethod
    def load_from_password(password, salt_b64):
        """
        Cargar instancia desde password y salt almacenado
        """
        instance = SecureAES(password)
        instance.salt = base64.b64decode(salt_b64)
        instance.key = PBKDF2(
            password.encode('utf-8'),
            instance.salt,
            dkLen=32,
            count=1000000,
            hmac_hash_module=SHA512
        )
        return instance

# USO
if __name__ == "__main__":
    # 1. Crear instancia con password
    password = "MySuperSecurePassword123!"
    aes_system = SecureAES(password)
    
    # 2. Cifrar mensaje
    message = "This is a secret message with sensitive data"
    encrypted = aes_system.encrypt(message)
    
    print("Encrypted data:")
    print(json.dumps(encrypted, indent=2))
    
    # 3. Guardar (ejemplo: en JSON file)
    with open('encrypted_data.json', 'w') as f:
        json.dump(encrypted, f, indent=2)
    
    # 4. Para descifrar más tarde
    # Cargar desde storage
    with open('encrypted_data.json', 'r') as f:
        loaded_data = json.load(f)
    
    # Recrear instancia con mismo password y salt almacenado
    aes_system2 = SecureAES.load_from_password(
        password, 
        loaded_data['salt']
    )
    
    # Descifrar
    decrypted = aes_system2.decrypt(loaded_data)
    print(f"\\nDecrypted: {decrypted}")
    
    # Verificar
    assert message == decrypted
    print("✓ Sistema funcionando correctamente")`}
          </code></pre>
        </div>

        <h2>Laboratorios de Práctica</h2>
        <ul>
          <li>Cryptohack: "AES" category challenges</li>
          <li>TryHackMe: "Cryptography" room</li>
          <li>OverTheWire: "Krypton" wargame</li>
          <li>PicoCTF: Crypto challenges</li>
          <li>Crear tu propio sistema de cifrado seguro</li>
        </ul>

        <div className="tip-box">
          <strong>✅ RESUMEN BUENAS PRÁCTICAS AES:</strong>
          <ul>
            <li>Usar <strong>AES-GCM</strong> o <strong>AES-CBC con HMAC</strong></li>
            <li><strong>NUNCA usar ECB</strong> para datos reales</li>
            <li>IV/Nonce debe ser <strong>aleatorio y único</strong> por cifrado</li>
            <li>Usar <strong>claves de 256 bits</strong> cuando sea posible</li>
            <li>Derivar claves con <strong>PBKDF2/Argon2</strong> de passwords</li>
            <li>Almacenar <strong>salt junto con datos</strong> cifrados</li>
            <li>Implementar <strong>rotación de claves</strong> periódica</li>
          </ul>
        </div>

      </main>

      <footer className="tutorial-navigation">
        <a href="/hackademy/privilege-escalation" className="nav-button prev">
          ← Privilege Escalation
        </a>
        <a href="/hackademy/burp-suite" className="nav-button next">
          Burp Suite Masterclass →
        </a>
      </footer>
    </div>
  );
};

export default AES;